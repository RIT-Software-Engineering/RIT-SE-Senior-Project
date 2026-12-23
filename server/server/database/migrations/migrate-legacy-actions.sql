-- SQLite 3.38+ with JSON support. Run as a script on a backed-up database.
-- Stop on SQL errors and roll back any open transaction. Run verify-legacy-actions.sql afterward.
-- Pause submissions during deployment. Confirm historical roster matches before use.
-- Check preview-legacy-actions.sql first. Both steps run in the same transaction.
BEGIN IMMEDIATE;

CREATE TABLE IF NOT EXISTS audit_log (
    audit_log_id    INTEGER PRIMARY KEY AUTOINCREMENT,
    audit_datetime  DATETIME DEFAULT CURRENT_TIMESTAMP,
    system_id       TEXT,
    mock_id         TEXT,
    action_type     TEXT NOT NULL,
    entity_type     TEXT NOT NULL,
    entity_id       TEXT,
    message         TEXT NOT NULL,
    details_json    TEXT,
    FOREIGN KEY (system_id) REFERENCES users(system_id)
);

CREATE TABLE IF NOT EXISTS error_log (
    error_log_id       INTEGER PRIMARY KEY AUTOINCREMENT, -- internal id for this row
    error_datetime     DATETIME DEFAULT CURRENT_TIMESTAMP,
    status_code        INTEGER, -- error code
    user_role          TEXT,    -- role of the user that caused the error (if any)
    url                TEXT,    -- URL that caused the error
    stack_trace        TEXT    -- stack trace (if any)
);

-- Restrict retargeting to individual templates with a matching title and supporting data.
WITH forms AS (
    SELECT l.action_template,
           CASE WHEN json_valid(l.form_data) THEN l.form_data END AS doc
    FROM action_log l JOIN actions a ON a.action_id=l.action_template
    WHERE a.action_target='individual'
), stats AS (
    SELECT action_template, count(*) AS total_logs,
           count(*) FILTER (WHERE json_type(doc,'$.Students')='object') AS student_logs
    FROM forms GROUP BY action_template
), candidates AS (
    SELECT a.action_id, a.semester, a.action_title,
           coalesce(s.total_logs,0) AS total_logs, coalesce(s.student_logs,0) AS student_logs,
           lower(replace(replace(replace(replace(replace(replace(
               coalesce(a.action_title,''),' ',''),'-',''),'_',''),char(9),''),'–',''),'—','')) AS title,
           lower(coalesce(a.page_html,'')) AS html
    FROM actions a LEFT JOIN stats s ON s.action_template=a.action_id
    WHERE a.action_target='individual'
), decisions_by_action AS (
    SELECT action_id, semester, action_title, total_logs, student_logs,
        CASE
          WHEN title LIKE '%peereval%' AND total_logs>0 AND total_logs=student_logs
            THEN 'CONVERT'
          WHEN title LIKE '%peereval%' AND total_logs=0 AND
               (html LIKE '%questionpeerfeedback%' OR html LIKE '%questionmoodrating%'
                OR (html LIKE '%questiontable%' AND html LIKE '%includestudents%'))
            THEN 'CONVERT'
          WHEN title LIKE '%peereval%' THEN 'REVIEW - title only or unexpected logs'
          WHEN student_logs>0 OR html LIKE '%questionpeerfeedback%'
            OR html LIKE '%questionmoodrating%' OR html LIKE '%includestudents%'
            OR title LIKE '%peer%review%' OR title LIKE '%peer%assessment%'
            THEN 'REVIEW - possible alternate title'
          ELSE 'IGNORE'
        END AS decision
    FROM candidates
)
UPDATE actions SET action_target='peer_evaluation'
WHERE action_target='individual' AND action_id IN (
    SELECT action_id FROM decisions_by_action WHERE decision='CONVERT'
);
SELECT changes() AS retargeted_individual_actions;

-- Match only within the submitting project. Check the action semester separately.
-- An exact name can also be another student's truncated name. Count both.
WITH roster AS (
    SELECT project, semester_group, system_id, fname || ' ' || lname AS full_name
    FROM users WHERE type = 'student' AND project IS NOT NULL AND system_id <> ''
), aliases AS (
    SELECT *, full_name AS old_key FROM roster
    UNION ALL
    SELECT *, substr(full_name, 1, instr(full_name, '-') - 1)
    FROM roster WHERE instr(full_name, '-') > 1
), lookup AS (
    SELECT project, old_key, count(*) AS matches, min(system_id) AS id,
           min(full_name) AS full_name, min(semester_group) AS semester
    FROM aliases GROUP BY project, old_key
), logs AS (
    SELECT l.action_log_id AS log_id, l.project, a.semester,
           CASE WHEN json_valid(l.form_data) THEN l.form_data ELSE '{}' END AS doc
    FROM action_log l JOIN actions a ON a.action_id = l.action_template
    WHERE a.action_target = 'peer_evaluation'
), entries AS (
    SELECT l.log_id, l.project, l.semester, j.key AS old_key,
           j.value AS payload, m.id, m.full_name,
           CASE
             WHEN json_type(l.doc, '$.StudentKey') IS NOT NULL
               OR json_type(l.doc, '$.StudentNames') IS NOT NULL THEN 'unexpected metadata'
             WHEN json_type(l.doc, '$.Students') IS NOT 'object'
               OR (SELECT count(*) FROM json_each(l.doc) WHERE key = 'Students') <> 1
               THEN 'missing, invalid or duplicate Students'
             WHEN j.key IS NULL THEN 'empty'
             WHEN trim(j.key) = '' THEN 'blank key'
             WHEN j.type <> 'object' THEN 'unexpected entry'
             WHEN m.matches IS NULL THEN 'no roster match'
             WHEN m.matches <> 1 THEN 'ambiguous name'
             WHEN m.semester IS NOT l.semester THEN 'semester mismatch'
           END AS issue
    FROM logs l LEFT JOIN json_each(l.doc, '$.Students') j ON true
    LEFT JOIN lookup m ON m.project = l.project AND m.old_key = j.key
    WHERE json_extract(l.doc, '$.StudentKey') IS NOT 'system_id'
), decisions AS (
    SELECT log_id, CASE
        WHEN count(*) = 1 AND min(issue) = 'empty' THEN 'EMPTY'
        WHEN count(issue) > 0 THEN 'REVIEW'
        WHEN count(*) <> count(DISTINCT id) THEN 'REVIEW - duplicate ID'
        ELSE 'CONVERT' END AS decision
    FROM entries GROUP BY log_id
), converted AS (
    SELECT log_id, json_group_object(e.id, json(e.payload)) AS students,
           json_group_object(e.id, e.full_name) AS names
    FROM entries e JOIN decisions d USING (log_id)
    WHERE d.decision = 'CONVERT'
    GROUP BY log_id
    UNION ALL
    SELECT log_id, '{}', '{}' FROM decisions WHERE decision = 'EMPTY'
)
UPDATE action_log AS l
SET form_data = json_set(l.form_data,
    '$.Students', json(c.students),
    '$.StudentNames', json(c.names),
    '$.StudentKey', 'system_id')
FROM converted c WHERE c.log_id = l.action_log_id;

COMMIT;

SELECT changes() AS converted_peer_evaluation_logs;
