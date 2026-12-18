import { createClient } from "./http.mjs";
import { createStore } from "../stores/workspace.mjs";
import { endpoints } from "../config/endpoints.mjs";
import { validateParent } from "../features/accounts/validate.mjs";
import {
  validateRecord,
  validateUpdate,
} from "../features/entries/validate.mjs";
import { text, id } from "../validators/fields.mjs";
export function connect(options) {
  const request = createClient(options),
    store = createStore();
  const sync = async (...args) => store.replace(await request(...args));
  return {
    snapshot: store.snapshot,
    subscribe: store.subscribe,
    refresh: () => sync(endpoints.workspace),
    createAccount: (input) =>
      sync(endpoints.parent, "POST", validateParent(input)),
    addEntry: (input) => sync(endpoints.records, "POST", validateRecord(input)),
    changeStatus: (input) =>
      sync(endpoints.records, "PATCH", validateUpdate(input)),
    ask: (parentId, question) =>
      request(endpoints.assistant, "POST", {
        parentId: id(parentId),
        question: text(question, 600),
      }),
  };
}
