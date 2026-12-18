import test from "node:test";
import assert from "node:assert/strict";
process.env.DB_FILE = ":memory:";
const { server } = await import("../app/server.mjs");
const { provision, authenticate } = await import("../app/core/security.mjs");
const { verify, ask } = await import("../app/ai/services/assistant.mjs");
const { execute } = await import("../app/ai/tools/registry.mjs");
const service = await import("../app/modules/transactions/service.mjs");
const key = provision("alpha", "admin"),
  viewer = provision("alpha", "viewer"),
  other = provision("beta", "admin");
const user = authenticate("Bearer " + key);
const input = {
  title: "Office supplies",
  kind: "Expense",
  amount: "24.50",
  category: "Office",
};
test("rejects unknown tools and ungrounded responses", () => {
  assert.throws(() => execute(user, "dump", {}));
  assert.throws(() =>
    execute(user, "get_financial_report", { tenant: "beta" }),
  );
  assert.throws(() => verify(null, []));
  assert.throws(() =>
    verify({ answer: "fake", refs: ["other"] }, [{ ref: "1" }]),
  );
});
test("validate business rules", () => {
  assert.throws(() => service.validate({}));
  assert.equal(service.money("0.29"), 29);
  assert.throws(() => service.money("-1"));
});
test("workspace HTTP lifecycle", async (t) => {
  const api = server();
  await new Promise((resolve) => api.listen(0, "127.0.0.1", resolve));
  t.after(() => api.close());
  const request = (token, method = "GET", data) =>
    fetch("http://127.0.0.1:" + api.address().port + "/api/v1/transactions", {
      method,
      headers: { authorization: "Bearer " + token },
      body: JSON.stringify(data),
    });
  assert.equal((await request("bad")).status, 401);
  assert.equal((await request(viewer, "POST", input)).status, 403);
  const saved = await (await request(key, "POST", input)).json();
  assert.equal(saved.rows[0].title, input.title);
  assert.equal((await (await request(other)).json()).rows.length, 0);
  assert.equal((await (await request(viewer)).json()).rows.length, 1);
  assert.equal(saved.metrics.balance, -2450);
  const answer = await ask(user, { question: "summary" }, async () => ({
    answer: "Example",
    refs: ["1"],
  }));
  assert.equal(answer.sources.length, 1);
});
