import { text, check } from "../core/security.mjs";
import { oneOf, money } from "../utils/validation.mjs";
export const states = ["Posted", "Voided"];
export function validate(input) {
  const title = text(input.title);
  return {
    title,
    kind: oneOf(input.kind, ["Expense", "Income", "Budget"]),
    category: text(input.category),
    cents: money(input.amount),
  };
}
