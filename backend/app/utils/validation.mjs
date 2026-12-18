import { check } from "../core/security.mjs";
export function oneOf(v, allowed) {
  check(allowed.includes(v), 400, "Invalid selection");
  return v;
}
export function id(v) {
  check(Number.isSafeInteger(v) && v > 0, 400, "Invalid record id");
  return v;
}
export function money(v) {
  check(
    typeof v === "string" && /^\d{1,8}(\.\d{1,2})?$/.test(v),
    400,
    "Enter a positive USD amount with up to two decimals",
  );
  const [units, fraction = ""] = v.split(".");
  const n = Number(units) * 100 + Number(fraction.padEnd(2, "0"));
  check(n > 0);
  return n;
}
