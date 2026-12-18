# FinanceHub backend

Node.js 24+ and built-in SQLite. Run from this directory.

~~~sh
npm run provision -- demo admin
npm run seed -- demo
npm start
~~~

Keep the first command’s key private. Provision another key with npm run provision -- demo viewer. Only administrators may modify workspace records.

Run npm test for domain, API and isolation tests. See the [API contract](../docs/api.md) and [storage notes](../docs/database.md).
