CREATE TABLE IF NOT EXISTS members (
 digest TEXT PRIMARY KEY, tenant TEXT NOT NULL, role TEXT CHECK(role IN ('admin','viewer')) NOT NULL
);
CREATE TABLE IF NOT EXISTS transactions (
 id INTEGER PRIMARY KEY, tenant TEXT NOT NULL, payload TEXT NOT NULL CHECK(json_valid(payload)),
 created TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS by_workspace ON transactions(tenant,id DESC);
CREATE TABLE IF NOT EXISTS history (tenant TEXT, member TEXT, question TEXT, answer TEXT, created TEXT DEFAULT CURRENT_TIMESTAMP);
