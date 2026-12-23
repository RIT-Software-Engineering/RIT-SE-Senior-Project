-- Read only. Check every CONVERT row against the intended individual actions.
-- student_logs counts forms with a Students object, before any identity checks.
-- All individual actions are shown to make unanticipated names visible.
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
SELECT action_id, semester, action_title, total_logs, student_logs, decision
FROM decisions_by_action
ORDER BY decision='IGNORE', decision, semester, action_id;
