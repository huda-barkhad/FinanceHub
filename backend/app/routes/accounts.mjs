import * as controller from "../controllers/accounts.mjs";
export const routes = { "POST /api/v1/accounts": [controller.create, true] };
