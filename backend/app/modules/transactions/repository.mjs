import { db } from "../../database/connection.mjs";
const decode = (r) => ({
  ...JSON.parse(r.payload),
  id: r.id,
  created: r.created,
});
export const list = (tenant) =>
  db
    .prepare("SELECT * FROM transactions WHERE tenant=? ORDER BY id DESC")
    .all(tenant)
    .map(decode);
export function insert(tenant, data) {
  const { lastInsertRowid: id } = db
    .prepare("INSERT INTO transactions(tenant,payload) VALUES(?,?)")
    .run(tenant, JSON.stringify(data));

  return id;
}
