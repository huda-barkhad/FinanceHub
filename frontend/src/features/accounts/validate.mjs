import { text, choice } from "../../validators/fields.mjs";
export function validateParent(input) {
  const title = text(input.title);
  return { title, type: choice(input.type, ["Business", "Personal"]) };
}
