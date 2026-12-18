export function summarize(rows) {
  let income = 0,
    expenses = 0,
    budget = 0;
  const categories = new Map();
  for (const row of rows) {
    if (row.status !== "Posted") continue;
    if (row.kind === "Income") income += row.cents;
    if (row.kind === "Budget") budget += row.cents;
    if (row.kind === "Expense") {
      expenses += row.cents;
      categories.set(
        row.category,
        (categories.get(row.category) || 0) + row.cents,
      );
    }
  }
  return {
    incomeCents: income,
    expenseCents: expenses,
    balanceCents: income - expenses,
    remainingCents: budget - expenses,
    expenseCentsByCategory: Object.fromEntries(categories),
  };
}
