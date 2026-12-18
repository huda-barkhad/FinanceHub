export function summarize(rows, today = new Date().toISOString().slice(0, 10)) {
  const sum = (kind) =>
    rows
      .filter((r) => r.status === "Posted" && r.kind === kind)
      .reduce((n, r) => n + r.cents, 0);
  const income = sum("Income"),
    expenses = sum("Expense");
  return {
    income,
    expenses,
    balance: income - expenses,
    remaining: sum("Budget") - expenses,
  };
}
