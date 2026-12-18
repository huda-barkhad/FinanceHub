import { randomBytes, createHash } from "node:crypto";
import { db } from "../database/connection.mjs";
export function check(ok, status = 400, message = "Invalid input") {
  if (!ok) throw Object.assign(new Error(message), { status });
}
const hash = (key) => createHash("sha256").update(key).digest("hex");
export function provision(tenant, role) {
  check(
    /^[a-z0-9-]{1,48}$/.test(tenant || "") &&
      ["viewer", "admin"].includes(role),
  );
  const key = randomBytes(32).toString("hex");
  db.prepare("INSERT INTO members VALUES(?,?,?)").run(hash(key), tenant, role);
  return key;
}
export function authenticate(header = "") {
  const key = /^Bearer ([a-f0-9]{64})$/.exec(header)?.[1];
  const member =
    key && db.prepare("SELECT * FROM members WHERE digest=?").get(hash(key));
  check(member, 401, "Enter a valid workspace key");
  return member;
}
export const authorize = (user) =>
  check(user.role === "admin", 403, "Admin access required");
export function text(s, max = 120) {
  check(typeof s === "string" && s.trim().length && s.length <= max);
  return s.trim();
}
