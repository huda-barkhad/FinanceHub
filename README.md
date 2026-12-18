# FinanceAI

**Track income and expenses, check your budget and review receipt drafts.**

![Backend](https://github.com/Hudabark20/FinanceAI/actions/workflows/backend-ci.yml/badge.svg) ![Frontend](https://github.com/Hudabark20/FinanceAI/actions/workflows/frontend-ci.yml/badge.svg)

Next.js · Node.js 24+ · SQLite · OpenRouter · GitHub Actions

## Try it in a minute

Record an expense of $24.50 and an income of $100.00. The balance becomes $75.50. Add a budget to see how much is left.

The ledger calculates income, expenses, net balance and remaining budget in integer cents. An optional receipt scan fills a draft for human review.

## Run locally

Install Node.js 24+ and npm. From the repository root, start the API in one terminal.

```sh
cd backend
npm run provision -- demo admin
npm start
```

Copy the generated key privately. Start the UI in a second terminal from the repository root.

```sh
cd frontend
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000), enter your key and choose **Continue**. To test read-only access, run `npm run provision -- demo viewer` in backend. A different workspace name creates an isolated dataset.

## Optional AI

Copy [backend/.env.example](backend/.env.example) to `backend/.env`. Set `OPENROUTER_API_KEY` and `AI_DEFAULT_MODEL` to a JSON-capable model and select an image-capable AI_VISION_MODEL for draft extraction. Restart the API. Keep secrets out of the browser and version control. The core workflow works without a model.

Which expense categories are largest? Try this question after adding matching records. The model receives selected workspace data. Use synthetic data for testing.

## Verification

```sh
npm test --prefix backend
npm test --prefix frontend
npm run build --prefix frontend
npm install --no-save @playwright/test@1.66.1
npx playwright install chromium
npx playwright test
```

Stop local servers before E2E and use a disposable DB_FILE. The test creates a demo record. CI tests both services and packages artifacts on pushes and pull requests.

## MVP boundaries

Only USD is supported. Budgets are cumulative allocations. Receipt drafts require review. No bank connections or invoice settlement. This is a single-server MVP with operator-provisioned access. Production use requires key lifecycle management, rate limits, backups and a data retention policy.

[System spec](docs/system-spec.md) · [Architecture](docs/architecture.md) · [Database](docs/database.md) · [REST API](docs/api.md) · [License](LICENSE)
