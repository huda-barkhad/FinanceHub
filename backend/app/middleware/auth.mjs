import { authenticate, authorize } from "../core/security.mjs";
export function principal(req, admin) {
  const user = authenticate(req.headers.authorization);
  if (admin) authorize(user);
  return user;
}
