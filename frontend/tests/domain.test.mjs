import test from "node:test";
import assert from "node:assert/strict";
import fixtures from "../../backend/fixtures/entries.json" with { type: "json" };
import { fromFixtures, forParent, search, summarize } from "../src/index.mjs";
import { validateRecord } from "../src/features/entries/validate.mjs";
test("group and search the twelve sample entries", () => {
  const { groups, rows } = fromFixtures(fixtures);
  assert.equal(groups.length, 3);
  assert.equal(rows.length, 12);
  assert.ok(forParent(rows, 1).every((r) => r.parentId === 1));
  assert.equal(search(rows, rows[0].title.toUpperCase())[0].id, 1);
});
test("reject invalid entry data", () =>
  assert.throws(() =>
    validateRecord({ ...fixtures[0].record, parentId: 1, amount: "0.001" }),
  ));
test("verify ledger business rules", () => {
  const result = summarize([
    { kind: "Income", status: "Posted", cents: 10000 },
    { kind: "Budget", status: "Posted", cents: 4000 },
    { kind: "Expense", category: "Office", status: "Posted", cents: 2450 },
    { kind: "Expense", status: "Voided", cents: 9000 },
  ]);
  assert.equal(result.balanceCents, 7550);
  assert.equal(result.remainingCents, 1550);
  assert.equal(result.expenseCentsByCategory.Office, 2450);
});
