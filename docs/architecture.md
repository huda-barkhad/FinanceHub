# FinanceHub architecture

Next.js App Router → REST routes → authentication and JSON middleware → controllers → services → repositories → SQLite.

The account controller creates the parent. The entry service verifies membership before writing. Models validate the domain fields and analytics derives USD balances in integer cents from posted entries.

The optional assistant uses one bounded call to OpenRouter with up to 20 recent entries from the selected account. Only IDs included in the supplied evidence are accepted as citations. Validate the answer before use. Questions and answers are stored locally.
