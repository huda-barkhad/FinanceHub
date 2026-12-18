import { db } from "../database/connection.mjs";
export function list(tenant) {
  return db
    .prepare("SELECT id,payload FROM accounts WHERE tenant=? ORDER BY id")
    .all(tenant)
    .map((r) => ({ ...JSON.parse(r.payload), id: r.id }));
}
export function insert(tenant, data) {
  return db
    .prepare("INSERT INTO accounts(tenant,payload) VALUES(?,?)")
    .run(tenant, JSON.stringify(data)).lastInsertRowid;
}
