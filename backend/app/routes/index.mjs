import { principal } from "../middleware/auth.mjs";
import { body } from "../middleware/json.mjs";
import { check } from "../core/security.mjs";
import { routes as groupRoutes } from "./accounts.mjs";
import { routes as recordRoutes } from "./entries.mjs";
import { show } from "../controllers/workspace.mjs";
import * as ai from "../ai/services/assistant.mjs";
const routes = {
  ...groupRoutes,
  ...recordRoutes,
  "GET /api/v1/workspace": [show, false],
  "POST /api/v1/ask": [ai.ask, false],
  "POST /api/v1/vision": [ai.vision, true],
};
export async function route(req) {
  const endpoint = routes[req.method + " " + req.url];
  check(endpoint, 404, "Unknown route");
  const [controller, admin] = endpoint;
  const user = principal(req, admin);
  return controller(user, await body(req));
}
