import { check } from "../core/security.mjs";
export async function body(req) {
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    check(size <= 3000000, 413, "Request too large");
    chunks.push(chunk);
  }
  if (!size) return {};
  let value;
  try {
    value = JSON.parse(Buffer.concat(chunks).toString());
  } catch {
    check(false, 400, "Invalid JSON");
  }
  check(value && typeof value === "object" && !Array.isArray(value));
  return value;
}
