-- Execute from the repository root using sqlite3's .read command.
-- ID-generating parent records must be inserted before their children.
.read test_data/semester_dummy.sql
.read test_data/sponsor_dummy.sql
.read test_data/project_dummy.sql
.read test_data/user_dummy.sql
.read test_data/project_coaches_dummy.sql
.read test_data/actions_dummy.sql
.read test_data/action_log_dummy.sql
.read test_data/time_log_dummy.sql
.read test_data/archive_dummy.sql
.read test_data/sponsor_notes_dummy.sql
.read test_data/page_html_dummy.sql
