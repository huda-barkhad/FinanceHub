import test from "node:test";
import assert from "node:assert/strict";
import { connect } from "../frontend/src/index.mjs";
process.env.DB_FILE = ":memory:";
const { server } = await import("../backend/app/server.mjs");
const { provision } = await import("../backend/app/core/security.mjs");
test("run a FinanceHub workflow against an isolated API", async (t) => {
  const http = server();
  await new Promise((resolve) => http.listen(0, "127.0.0.1", resolve));
  t.after(() => http.close());
  const client = connect({
    baseUrl: "http://127.0.0.1:" + http.address().port,
    key: provision("test", "admin"),
  });
  const group = await client.createAccount({
    title: "Household",
    type: "Personal",
  });
  const result = await client.addEntry({
    ...{
      title: "Client deposit",
      kind: "Income",
      amount: "1450",
      category: "Services",
    },
    parentId: group.createdId,
  });
  const changed = await client.changeStatus({
    id: result.createdId,
    status: "Voided",
  });
  assert.equal(changed.rows[0].status, "Voided");
  assert.equal((await client.refresh()).rows.length, 1);
});
