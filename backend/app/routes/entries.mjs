import * as controller from "../controllers/entries.mjs";
export const routes = {
  "POST /api/v1/entries": [controller.create, true],
  "PATCH /api/v1/entries": [controller.change, true],
};
