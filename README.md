# FinanceHub

**Personal & business finance SaaS**

Keep household and business ledgers separate and track cash flow against budgets.

![Backend](https://github.com/huda-barkhad/FinanceHub/actions/workflows/backend-ci.yml/badge.svg) ![Frontend](https://github.com/huda-barkhad/FinanceHub/actions/workflows/frontend-ci.yml/badge.svg)

## Explore FinanceHub

[Frontend](frontend/src/features/entries/) · [Backend](backend/app/) · [Controllers](backend/app/controllers/) · [Routes](backend/app/routes/) · [Models](backend/app/models/) · [Services](backend/app/services/) · [API reference](docs/api.md)

**Follow a request**

[routes/entries.mjs](backend/app/routes/entries.mjs) → [controllers/entries.mjs](backend/app/controllers/entries.mjs) → [services/entries.mjs](backend/app/services/entries.mjs) → [repositories/entries.mjs](backend/app/repositories/entries.mjs)

## What you can do

- Switch between personal and business accounts.
- Record income, expenses and budget allocations in integer cents.
- Review optional receipt drafts and void entries without erasing their history.

## Try it locally

Install Node.js 24+ with npm. In one terminal, run the following from the project root.

~~~sh
cd backend
npm run provision -- demo admin
npm run seed -- demo
npm start
~~~

Save the generated key privately. The optional seed imports three accounts and twelve entries once per workspace. In a second terminal, start the frontend from the project root.

~~~sh
cd frontend
npm ci
npm run dev
~~~

Open [localhost:3000](http://localhost:3000) and enter the key. Use a fresh workspace name instead of demo for an empty workspace. To add a viewer, run npm run provision -- demo viewer inside backend.

## Walkthrough

Create a Business account. Record $100 in income, a $40 budget and a $24.50 expense. The balance is $75.50 and the remaining budget is $15.50. Voiding the expense restores both totals.

## How it works

| Layer | Implementation |
|---|---|
| UI | Next.js App Router, React, feature components |
| API | Node.js REST, controllers, role checks, validation |
| Storage | SQLite, tenant-scoped repositories, migrations |
| Assistant | Optional OpenRouter integration with scoped citations |
| Tests | Node test runner, Playwright, GitHub Actions |

Copy [backend/.env.example](backend/.env.example) to backend/.env for optional AI. Set OPENROUTER_API_KEY and AI_DEFAULT_MODEL plus AI_VISION_MODEL for receipt images. The server sends selected records and questions to OpenRouter only on request. Keep keys private and use fictional data.

## Checks

~~~sh
npm test --prefix backend
npm test --prefix frontend
npm run build --prefix frontend
npm install --no-save @playwright/test@1.66.1
npx playwright install chromium
npx playwright test
~~~

Stop local servers before browser tests and use a disposable database. CI builds and tests both layers.

## Sample scope

Single-currency USD ledgers. Budget entries add to a cumulative allocation. No bank synchronization, tax filing or real payments. This learning project uses operator-issued workspace keys. Add rate limits, credential rotation and backups before production use.

**Demo timeline · April – June 2026.** The [sample records](backend/fixtures/entries.json) use fictional dates. Commits labeled Sample timeline have matching simulated author dates for the contribution calendar. Git retains the actual commit timestamps.

[Specification](docs/system-spec.md) · [Architecture](docs/architecture.md) · [Database](docs/database.md) · [API](docs/api.md) · [License](LICENSE)
