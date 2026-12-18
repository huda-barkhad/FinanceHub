import { settings } from "../config/settings.mjs";
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
export const db = new DatabaseSync(settings.database);
db.exec("PRAGMA busy_timeout=5000");
db.exec(
  readFileSync(new URL("../../migrations/001.sql", import.meta.url), "utf8"),
);
export function transaction(fn) {
  db.exec("BEGIN IMMEDIATE");
  try {
    const value = fn();
    db.exec("COMMIT");
    return value;
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}
