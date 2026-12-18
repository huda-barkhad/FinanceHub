# FinanceHub backend

Record income and expenses, then check the remaining budget.

[Entry point](app/main.mjs) · [HTTP server](app/server.mjs) · [OpenAPI](openapi.json) · [Tests](tests/)

| Backend folder | Purpose |
|---|---|
| [routes](app/routes/) | Maps HTTP requests to handlers and sets access requirements. |
| [controllers](app/controllers/) | Connects requests to the accounts and entries services. |
| [services](app/services/) | Applies workspace rules and calculates dashboard metrics. |
| [models](app/models/) | Validates accounts and entries before saving. |
| [repositories](app/repositories/) | Reads and writes workspace records in SQLite. |
| [middleware](app/middleware/) | Checks keys, parses request bodies and handles errors. |
| [database](app/database/) | Opens SQLite and runs the initial schema. |
| [config](app/config/) | Loads the port, database path and web origin. |
| [core](app/core/) | Provisions keys and enforces roles. |
| [ai](app/ai/) | Connects authorized records to OpenRouter. |
| [utils](app/utils/) | Validates shared fields and identifiers. |

## Run locally

Node.js 24+ and built-in SQLite. Run from this directory.

~~~sh
npm run provision -- demo admin
npm run seed -- demo
npm start
~~~

Keep the first command’s key private. Provision another key with npm run provision -- demo viewer. Only administrators may modify workspace records.

Run npm test for domain, API and isolation tests. See the [API contract](../docs/api.md) and [storage notes](../docs/database.md).
