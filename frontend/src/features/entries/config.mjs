export default {
  name: "FinanceHub",
  heading: "Account ledger",
  blurb:
    "Keep household and business ledgers separate and track cash flow against budgets.",
  parent: "account",
  item: "entry",
  P: "accounts",
  I: "entries",
  groupFields: {
    title: "Studio",
    type: ["Personal", "Business"],
  },
  fields: {
    title: "Office supplies",
    kind: ["Expense", "Income", "Budget"],
    amount: "24.50",
    category: "Office",
  },
  states: ["Posted", "Voided"],
  question: "Which categories account for the most spending?",
};
