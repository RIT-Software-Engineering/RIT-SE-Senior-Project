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