# FinanceHub

**Personal and business finance SaaS · JavaScript code samples**

![Client tests](https://github.com/huda-barkhad/FinanceHub/actions/workflows/frontend-ci.yml/badge.svg) ![Backend tests](https://github.com/huda-barkhad/FinanceHub/actions/workflows/backend-ci.yml/badge.svg)

Keep personal and business accounts separate. The sample records money received, expenses and budget allocations. Each balance is computed from posted entries in integer cents, so it can be checked without a bank account or an AI provider.

This repository contains a headless JavaScript client and a Node.js REST API. The examples run from the command line. There are no web pages, CSS files or visual components.

[Client source](frontend/src/) · [Examples](frontend/examples/) · [Backend](backend/app/) · [Controllers](backend/app/controllers/) · [Routes](backend/app/routes/) · [OpenAPI](backend/openapi.json)

## Run the sample

Use Node.js 24 or later. Run the following from the repository root. The sample uses only built-in modules and fictional data. It does not require an install step, account, API key or server.

~~~sh
npm run sample --prefix frontend
~~~

The [offline script](frontend/examples/offline.mjs) reads twelve records across three accounts. It validates the data, groups records by parent ID and prints a JSON array. Here is the first object from that output.

~~~json
{
  "account": "Household",
  "incomeCents": 145000,
  "expenseCents": 0,
  "balanceCents": 145000,
  "remainingCents": 70000,
  "expenseCentsByCategory": {}
}
~~~

The report uses cents throughout. Divide values by 100 for USD. An expense total can exceed a budget, producing a negative remaining amount without changing the income total.

## Business rules

1. Each account is Personal or Business. Income, Expense and Budget entries are kept in the same ledger.
2. The client sends a decimal string. The service stores cents. Voiding an entry removes it from the totals while keeping a record.
3. The report groups posted expenses by category. Budgets affect remaining allocation and never increase the cash balance.

> Example: $100 in income, a $40 budget and a $24.50 expense leave $75.50 in cash and $15.50 in the budget. Voiding the expense restores $100 and $40.

Allowed entry states are **Posted**, **Voided**. The sample accepts any listed destination. The server validates each change and checks the caller’s workspace.

## Follow a complete example

A bookkeeper creates a ledger, records a transaction and voids it after checking the amount. The record remains available for later inspection.

The [client-to-API test](tests/client-api.test.mjs) runs this sequence against an in-memory database. It opens a temporary port and closes it when the test ends.

~~~sh
node --test tests/client-api.test.mjs
~~~

To issue real writes against a local test workspace, start the backend as described below. Set WORKSPACE_KEY in your process environment and save this snippet as a local .mjs file in the repository root. Every execution creates new records.

~~~js
import { connect } from "./frontend/src/index.mjs";

const api = connect({ key: process.env.WORKSPACE_KEY });
const parent = await api.createAccount({
  "title": "Household",
  "type": "Personal"
});
const record = await api.addEntry({
  parentId: parent.createdId,
  ...{
    "title": "Client deposit",
    "kind": "Income",
    "amount": "1450",
    "category": "Services"
  }
});
const result = await api.changeStatus({
  id: record.createdId,
  status: "Voided"
});
console.log(result.groups.find(g => g.id === parent.createdId).metrics);
~~~

## Where to read the code

| Question | Start here |
| --- | --- |
| How is an account validated? | [Client validator](frontend/src/features/accounts/validate.mjs) and [API model](backend/app/models/account.mjs) |
| How are entries selected? | [Selectors](frontend/src/features/entries/selectors.mjs) |
| Where is the ledger report calculated? | [Client report](frontend/src/features/entries/ledger.mjs) and [server metrics](backend/app/services/analytics.mjs) |
| What happens after an API call? | [Client service](frontend/src/services/entries.mjs) and [workspace store](frontend/src/stores/workspace.mjs) |
| How are database reads scoped? | [Repository](backend/app/repositories/entries.mjs) and [schema](backend/migrations/001.sql) |

### Request path

[Entry service](frontend/src/services/entries.mjs) → [router](backend/app/routes/index.mjs) → [controller](backend/app/controllers/entries.mjs) → [business service](backend/app/services/entries.mjs) → [SQLite repository](backend/app/repositories/entries.mjs)

The API derives the workspace from the bearer key. A request body cannot select another workspace. Successful writes return a new snapshot. A failed write leaves the previous client snapshot untouched.

## Run the API locally

From the repository root, use a terminal to provision a disposable administrator key, seed the workspace and start the server.

~~~sh
cd backend
npm run provision -- demo admin
npm run seed -- demo
npm start
~~~

Keep the generated key private. The seed runs once per workspace and can be skipped to start empty. The default database is financehub.sqlite in the backend working directory. The server binds to 127.0.0.1 on port 4000.

In another terminal at the repository root, supply the key as WORKSPACE_KEY and run the read-only example.

~~~sh
npm run live --prefix frontend
~~~

| Role | Permissions |
| --- | --- |
| Admin | Create accounts, add entries and change entry status. |
| Viewer | Read workspace data and reports without changing records. |

Create a second key with npm run provision -- demo viewer from the backend directory. Use it to verify that a write returns HTTP 403.

## REST endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET | /health | Check the server without credentials. |
| GET | /api/v1/workspace | Read the current workspace and calculated metrics. |
| POST | /api/v1/accounts | Create an account and return its ID. |
| POST | /api/v1/entries | Add an entry using parentId. |
| PATCH | /api/v1/entries | Change a status using id and status. |
| POST | /api/v1/ask | Ask a question about one account. |
| POST | /api/v1/vision | Extract a receipt draft for review. |

### Optional assistant

The ordinary report, state transitions and tests require no model. For an assistant request, copy [backend/.env.example](backend/.env.example) to backend/.env and configure OPENROUTER_API_KEY and AI_DEFAULT_MODEL. Set AI_VISION_MODEL for receipt drafts. Check the amount and category before posting an expense. The backend sends selected workspace records and a question to OpenRouter. It validates returned reference IDs and stores the exchange locally. Use fictional records and never commit credentials.

## Verify the project

~~~sh
npm test --prefix frontend
npm test --prefix backend
node --test tests/client-api.test.mjs
~~~

The client suite covers validation, reporting, denied requests and snapshot isolation. The API suite checks role boundaries, malformed inputs and workspace isolation. The integration test uses a real local HTTP server. [Client CI](.github/workflows/frontend-ci.yml) and [backend CI](.github/workflows/backend-ci.yml) run on pushes and pull requests.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Missing workspace key | Run the offline sample, or provide WORKSPACE_KEY to the live script. |
| Connection refused | Start the API and check API_URL and PORT. |
| HTTP 401 or 403 | Verify the key belongs to this database and has the required role. |
| HTTP 404 on a record | Check the ID against the current workspace snapshot. |
| Empty report | Seed the same workspace that issued the key, or add entries manually. |

## Scope and sample data

Single-currency USD ledgers. Budget entries add to a cumulative allocation. No bank synchronization, tax filing or real payments. The sample uses operator-issued keys. Production use would require key rotation, rate limiting, backups and a retention policy.

**Demo timeline · April – June 2026.** The [sample records](backend/fixtures/entries.json) use fictional dates. Commits labeled Sample timeline have matching simulated author dates for the contribution calendar. Git retains the actual commit timestamps.

[Specification](docs/system-spec.md) · [Architecture](docs/architecture.md) · [Database](docs/database.md) · [API](docs/api.md) · [License](LICENSE)
