-- Read-only. Expect three PASS rows. REVIEW rows identify exceptions.
-- A roster or display name change can be legitimate. Check historical membership.
WITH expected(tbl, col, kind, required, dflt, pk) AS (
  VALUES
    ('audit_log', 'audit_log_id', 'INTEGER', 0, NULL, 1),
    ('audit_log', 'audit_datetime', 'DATETIME', 0, 'CURRENT_TIMESTAMP', 0),
    ('audit_log', 'system_id', 'TEXT', 0, NULL, 0),
    ('audit_log', 'mock_id', 'TEXT', 0, NULL, 0),
    ('audit_log', 'action_type', 'TEXT', 1, NULL, 0),
    ('audit_log', 'entity_type', 'TEXT', 1, NULL, 0),
    ('audit_log', 'entity_id', 'TEXT', 0, NULL, 0),
    ('audit_log', 'message', 'TEXT', 1, NULL, 0),
    ('audit_log', 'details_json', 'TEXT', 0, NULL, 0),
    ('error_log', 'error_log_id', 'INTEGER', 0, NULL, 1),
    ('error_log', 'error_datetime', 'DATETIME', 0, 'CURRENT_TIMESTAMP', 0),
    ('error_log', 'status_code', 'INTEGER', 0, NULL, 0),
    ('error_log', 'user_role', 'TEXT', 0, NULL, 0),
    ('error_log', 'url', 'TEXT', 0, NULL, 0),
    ('error_log', 'stack_trace', 'TEXT', 0, NULL, 0)
), actual AS (
    SELECT 'audit_log', name, upper(type), "notnull", dflt_value, pk FROM pragma_table_info('audit_log')
    UNION ALL
    SELECT 'error_log', name, upper(type), "notnull", dflt_value, pk FROM pragma_table_info('error_log')
), missing AS (
    SELECT * FROM expected EXCEPT SELECT * FROM actual
), table_checks AS (
    SELECT t.tbl, CASE
      WHEN NOT EXISTS (SELECT 1 FROM sqlite_schema WHERE type='table' AND name=t.tbl)
        THEN 'Missing table'
      WHEN EXISTS (SELECT 1 FROM missing m WHERE m.tbl=t.tbl)
        THEN 'Missing or incompatible columns: ' ||
             (SELECT group_concat(col, ', ') FROM missing m WHERE m.tbl=t.tbl)
      WHEN NOT EXISTS (SELECT 1 FROM sqlite_schema WHERE name=t.tbl AND upper(sql) LIKE '%AUTOINCREMENT%')
        THEN 'Missing AUTOINCREMENT'
      WHEN t.tbl='audit_log' AND NOT EXISTS (
        SELECT 1 FROM pragma_foreign_key_list('audit_log')
        WHERE "from"='system_id' AND "table"='users' AND "to"='system_id'
      ) THEN 'Missing system_id foreign key to users'
    END AS issue
    FROM (SELECT DISTINCT tbl FROM expected) t
), logs AS (
    SELECT l.action_log_id, l.project, a.semester,
           CASE WHEN json_valid(l.form_data) THEN l.form_data END AS doc
    FROM action_log l JOIN actions a ON a.action_id = l.action_template
    WHERE a.action_target = 'peer_evaluation'
), checks AS (
    SELECT action_log_id, project, semester,
      CASE
        WHEN doc IS NULL THEN 'Missing or malformed JSON'
        WHEN json_extract(doc, '$.StudentKey') IS NOT 'system_id'
         AND json_type(doc, '$.Students') IS NOT 'object' THEN 'Legacy form missing a Students object'
        WHEN json_extract(doc, '$.StudentKey') IS NOT 'system_id' THEN 'Legacy form - check the project roster and duplicate or truncated names'
        WHEN json_type(doc, '$.Students') IS NOT 'object'
          OR json_type(doc, '$.StudentNames') IS NOT 'object'
          OR (SELECT count(*) FROM json_each(doc) WHERE key IN ('Students','StudentKey','StudentNames')) <> 3
          THEN 'Invalid or duplicate identity fields'
        WHEN EXISTS (SELECT 1 FROM json_each(doc,'$.Students') GROUP BY key HAVING count(*) > 1)
          OR EXISTS (SELECT 1 FROM json_each(doc,'$.StudentNames') GROUP BY key HAVING count(*) > 1)
          THEN 'Duplicate ID'
        WHEN EXISTS (
          SELECT 1 FROM json_each(doc,'$.Students') s
          LEFT JOIN json_each(doc,'$.StudentNames') n ON n.key = s.key
          WHERE s.type <> 'object' OR n.type IS NOT 'text' OR trim(n.value) = ''
        ) OR EXISTS (
          SELECT key FROM json_each(doc,'$.StudentNames')
          EXCEPT SELECT key FROM json_each(doc,'$.Students')
        ) THEN 'Invalid entry or mismatched labels'
        WHEN EXISTS (
          SELECT 1 FROM json_each(doc,'$.Students') s
          LEFT JOIN users u ON u.system_id = s.key
          WHERE u.type IS NOT 'student' OR u.project IS NOT logs.project
             OR u.semester_group IS NOT logs.semester
        ) THEN 'Check ID against historical project roster'
        WHEN EXISTS (
          SELECT 1 FROM json_each(doc,'$.StudentNames') n JOIN users u ON u.system_id = n.key
          WHERE n.value IS NOT (u.fname || ' ' || u.lname)
        ) THEN 'Display name differs from current roster - check name history'
      END AS issue
    FROM logs
), report AS (
    SELECT 1 AS sort_order, tbl AS item, CASE WHEN issue IS NULL THEN 'PASS' ELSE 'REVIEW' END AS status,
           NULL AS action_log_id, NULL AS project, NULL AS semester,
           coalesce(issue, 'Required schema present') AS details
    FROM table_checks
    UNION ALL
    SELECT 2, 'peer_evaluation', CASE WHEN count(issue)=0 THEN 'PASS' ELSE 'REVIEW' END,
           NULL, NULL, NULL, printf('%d logs checked, %d need review', count(*), count(issue))
    FROM checks
    UNION ALL
    SELECT 3, 'action_log', 'REVIEW', action_log_id, project, semester, issue
    FROM checks WHERE issue IS NOT NULL
)
SELECT item, status, action_log_id, project, semester, details
FROM report ORDER BY sort_order, item, semester, project, action_log_id;
