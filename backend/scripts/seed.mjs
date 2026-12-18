import { readFileSync } from "node:fs";
import { db, transaction } from "../app/database/connection.mjs";
import { create as group } from "../app/services/accounts.mjs";
import { create } from "../app/services/entries.mjs";
import { setStatus } from "../app/repositories/entries.mjs";
import { states } from "../app/models/entry.mjs";
const tenant = process.argv[2] || "demo";
const admin = db
  .prepare(
    "SELECT * FROM members WHERE tenant=? AND role='admin' ORDER BY rowid LIMIT 1",
  )
  .get(tenant);
if (!admin) throw Error("Provision an admin key for this workspace first");
const fixtures = JSON.parse(
  readFileSync(new URL("../fixtures/entries.json", import.meta.url)),
);
transaction(() => {
  if (db.prepare("SELECT 1 FROM seed_log WHERE tenant=?").get(tenant)) return;
  const ids = new Map();
  for (const example of fixtures) {
    const title = example.group.title;
    if (!ids.has(title)) ids.set(title, group(admin, example.group));
    const id = create(admin, { ...example.record, parentId: ids.get(title) });
    if (!states.includes(example.status)) throw Error("Invalid demo state");
    setStatus(admin, id, example.status);
  }
  db.prepare("INSERT INTO seed_log VALUES(?)").run(tenant);
});
console.log("Demo workspace ready");
