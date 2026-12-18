import test from "node:test";
import assert from "node:assert/strict";
import { connect } from "../src/index.mjs";
import { createStore } from "../src/stores/workspace.mjs";
test("a caller cannot mutate stored data", () => {
  const store = createStore();
  let changes = 0;
  const unsubscribe = store.subscribe(() => changes++);
  const copy = store.replace({ groups: [], rows: [{ id: 1 }] });
  copy.rows.pop();
  assert.equal(store.snapshot().rows.length, 1);
  unsubscribe();
  store.replace({ groups: [], rows: [] });
  assert.equal(changes, 1);
});
test("preserve state when a write is denied", async () => {
  const api = connect({
    key: "test-only",
    transport: async (url, options) => {
      if (options.method === "GET")
        return Response.json({ groups: [], rows: [{ id: 1 }] });
      assert.equal(url.pathname, "/api/v1/entries");
      return Response.json({ error: "Denied" }, { status: 403 });
    },
  });
  await api.refresh();
  await assert.rejects(api.changeStatus({ id: 1, status: "Voided" }), {
    status: 403,
  });
  assert.equal(api.snapshot().rows.length, 1);
});
test("require credentials and a secure remote endpoint", () => {
  assert.throws(() => connect({ key: "" }));
  assert.throws(() =>
    connect({ key: "test-only", baseUrl: "http://example.com" }),
  );
});
