import * as service from "../services/entries.mjs";
import { snapshot } from "../services/workspace.mjs";
export function create(user, input) {
  const createdId = service.create(user, input);
  return { ...snapshot(user), createdId };
}
export function change(user, input) {
  service.change(user, input);
  return snapshot(user);
}
