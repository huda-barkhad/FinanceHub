import test from "node:test";
import assert from "node:assert/strict";
import { summarize } from "../app/services/analytics.mjs";
import { validate } from "../app/models/entry.mjs";
const sample = {
  title: "Office supplies",
  kind: "Expense",
  amount: "24.50",
  category: "Office",
};
test("reject malformed entry", () => {
  assert.throws(() => validate({ ...sample, amount: "-1" }));
});
test("compute account indicators", () => {
  const entry = validate(sample);
  assert.equal(entry.cents, 2450);
  assert.equal(summarize([{ ...entry, status: "Voided" }]).expenses, 0);
  assert.equal(summarize([{ ...entry, status: "Posted" }]).balance, -2450);
});
