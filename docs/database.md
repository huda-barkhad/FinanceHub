# Storage

The server applies [001.sql](../backend/migrations/001.sql) on startup. Members store only key digests. Each transactions row has a workspace, ordered ID, UTC timestamp and validated JSON payload. Money is stored as integer cents. Balances use income minus expenses.

History includes questions and answers. Plan retention before storing sensitive data. To revoke a member, remove the matching digest from members. The development configuration uses a single local SQLite file.
