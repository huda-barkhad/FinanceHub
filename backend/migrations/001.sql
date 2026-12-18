PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS members (digest TEXT PRIMARY KEY, tenant TEXT NOT NULL, role TEXT NOT NULL CHECK(role IN ('admin','viewer')));
CREATE TABLE IF NOT EXISTS history(tenant TEXT,member TEXT,question TEXT,answer TEXT,created TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS accounts (id INTEGER PRIMARY KEY, tenant TEXT NOT NULL, payload TEXT NOT NULL CHECK(json_valid(payload)), UNIQUE(tenant,id));
CREATE TABLE IF NOT EXISTS entries (id INTEGER PRIMARY KEY, tenant TEXT NOT NULL, account_id INTEGER NOT NULL, payload TEXT NOT NULL CHECK(json_valid(payload)), status TEXT NOT NULL, created TEXT DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY(tenant,account_id) REFERENCES accounts(tenant,id));
CREATE INDEX IF NOT EXISTS entry_lookup ON entries(tenant,account_id,id);
CREATE TABLE IF NOT EXISTS seed_log(tenant TEXT PRIMARY KEY);
