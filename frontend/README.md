# FinanceHub client samples

Plain JavaScript modules for working with accounts and entries. The folder contains source code, executable examples and tests. There is no browser entry point, rendering framework or build step.

## Start with a report

From this directory, run these commands with Node.js 24 or later.

~~~sh
npm run sample
npm test
~~~

[offline.mjs](examples/offline.mjs) reads fictional [entries](../backend/fixtures/entries.json) and returns a JSON report for each account. It does not need credentials, a database or a network connection.

## Read the source

~~~text
frontend/
├── examples/                  Offline report and read-only API script
├── src/
│   ├── config/                Versioned API resource names
│   ├── constants/             Accepted entry states
│   ├── features/
│   │   ├── accounts/        Account validation
│   │   └── entries/         Filters, input checks and ledger calculations
│   ├── services/              HTTP transport and domain operations
│   ├── stores/                In-memory workspace snapshots
│   ├── utils/                 Fixture conversion
│   ├── validators/            Shared input constraints
│   └── index.mjs              Public module exports
└── tests/                     Client and business-rule tests
~~~

| File | Responsibility |
| --- | --- |
| [Public exports](src/index.mjs) | Import the client, selectors, statuses and summary functions. |
| [Account checks](src/features/accounts/validate.mjs) | Validate the parent fields before a request. |
| [Entry checks](src/features/entries/validate.mjs) | Check input and allowed state changes. |
| [Selectors](src/features/entries/selectors.mjs) | Select one account by ID and search by text. |
| [Ledger calculation](src/features/entries/ledger.mjs) | Derive the report from the selected records. |
| [Service](src/services/entries.mjs) | Run REST operations and update local state after success. |
| [Store](src/stores/workspace.mjs) | Copy snapshots and unsubscribe listeners when no longer needed. |

## How the calculation works

- Each account is Personal or Business. Income, Expense and Budget entries are kept in the same ledger.
- The client sends a decimal string. The service stores cents. Voiding an entry removes it from the totals while keeping a record.
- The report groups posted expenses by category. Budgets affect remaining allocation and never increase the cash balance.
- Example: $100 in income, a $40 budget and a $24.50 expense leave $75.50 in cash and $15.50 in the budget. Voiding the expense restores $100 and $40.

## Read a running API

Start the [backend](../backend/README.md). Set WORKSPACE_KEY in the process environment and run npm run live. The script reads one workspace and prints reports. API_URL defaults to http://127.0.0.1:4000. Use HTTPS for remote endpoints. The client refuses redirects.

See the [main guide](../README.md) for a write example and the [integration test](../tests/client-api.test.mjs) for an isolated run.
