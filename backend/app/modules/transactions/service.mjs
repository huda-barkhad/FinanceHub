import { authorize, check, text } from "../../core/security.mjs";
import { transaction } from "../../database/connection.mjs";
import * as repo from "./repository.mjs";
export function money(value) {
  check(
    typeof value === "string" && /^\d{1,8}(\.\d{1,2})?$/.test(value),
    400,
    "Enter a positive USD amount with at most two decimals",
  );
  const [a, b = ""] = value.split(".");
  const cents = Number(a) * 100 + Number(b.padEnd(2, "0"));
  check(cents > 0);
  return cents;
}
export function validate(input) {
  const title = text(input.title);
  check(["Expense", "Income", "Budget"].includes(input.kind));
  return {
    title,
    kind: input.kind,
    category: text(input.category),
    cents: money(input.amount),
  };
}
export function add(user, input) {
  authorize(user);
  return transaction(() => repo.insert(user.tenant, validate(input)));
}

export function snapshot(user) {
  const rows = repo.list(user.tenant);
  const sum = (kind) =>
    rows.reduce((n, r) => n + (r.kind === kind ? r.cents : 0), 0);
  const income = sum("Income"),
    spent = sum("Expense"),
    budget = sum("Budget");
  const metrics = {
    income,
    spent,
    balance: income - spent,
    remaining: budget - spent,
  };
  return { rows, metrics, role: user.role, workspace: user.tenant };
}
