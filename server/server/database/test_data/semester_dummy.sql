-- Rolling semester windows evaluated at database redeployment.
-- Current: today - 6 months through today + 6 months (inclusive).
-- Previous and future: adjacent 12-month windows with no overlapping days.
INSERT INTO semester_group (name, dept, start_date, end_date)
VALUES
  ('Previous Semester', 'SE', DATE('now', '-18 months'), DATE('now', '-6 months', '-1 day')),
  ('Current Semester',  'SE', DATE('now', '-6 months'),  DATE('now', '+6 months')),
  ('Future Semester',   'SE', DATE('now', '+6 months', '+1 day'), DATE('now', '+18 months'));
