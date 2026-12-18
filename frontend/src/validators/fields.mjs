export function text(value, max = 120) {
  if (typeof value !== "string" || !value.trim() || value.length > max)
    throw new TypeError("Expected non-empty text up to " + max + " characters");
  return value.trim();
}
export function id(value) {
  if (!Number.isSafeInteger(value) || value < 1)
    throw new RangeError("Expected a positive ID");
  return value;
}
export function choice(value, options) {
  if (!options.includes(value))
    throw new RangeError("Choose one of " + options.join(", "));
  return value;
}

export function amount(value) {
  if (
    typeof value !== "string" ||
    !/^\d{1,8}(\.\d{1,2})?$/.test(value) ||
    Number(value) <= 0
  )
    throw new RangeError(
      "Expected a positive USD string with up to two decimals",
    );
  return value;
}
export function cents(value) {
  const [whole, fraction = ""] = amount(value).split(".");
  return Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
}
