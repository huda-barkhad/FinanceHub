import { text, id, choice, amount } from "../../validators/fields.mjs";
import { statuses } from "../../constants/statuses.mjs";
export function validateUpdate(input) {
  return { id: id(input.id), status: choice(input.status, statuses) };
}
export function validateRecord(input) {
  const title = text(input.title),
    parentId = id(input.parentId);
  return {
    parentId,
    title,
    kind: choice(input.kind, ["Income", "Expense", "Budget"]),
    category: text(input.category),
    amount: amount(input.amount),
  };
}
