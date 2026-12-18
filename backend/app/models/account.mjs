import { text, check } from "../core/security.mjs";
import { oneOf } from "../utils/validation.mjs";
export function validate(input) {
  const title = text(input.title);
  return { title, type: oneOf(input.type, ["Personal", "Business"]) };
}
