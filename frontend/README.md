# FinanceHub frontend

Record income and expenses, then check the remaining budget.

[Next.js page](src/app/page.jsx) · [Workspace](src/features/entries/Workspace.jsx) · [Record view](src/features/entries/Record.jsx) · [Form fields](src/features/entries/config.mjs) · [API client](src/lib/api.mjs)

Start the [backend](../backend/README.md) first. In this folder, run the following commands with Node.js 24 or later.

~~~sh
npm ci
npm run dev
~~~

Open [localhost:3000](http://localhost:3000) and enter the workspace key. Use [.env.example](.env.example) to configure a different API host.
