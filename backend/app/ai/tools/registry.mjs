import { check } from "../../core/security.mjs";
import { snapshot } from "../../services/workspace.mjs";
export const toolName = "read_account_entries";
export function execute(user, name, args) {
  check(
    name === toolName &&
      args &&
      typeof args === "object" &&
      !Array.isArray(args) &&
      !Object.keys(args).length,
    400,
    "Unsupported tool",
  );
  return (parentId) => {
    const { rows, groups } = snapshot(user);
    const group = groups.find((g) => g.id === parentId);
    check(group, 404, "Unknown account");
    return rows
      .filter((r) => r.parentId === group.id)
      .slice(-20)
      .map((row) => ({
        ...row,
        ref: String(row.id),
        account: group.title,
        metrics: group.metrics,
      }));
  };
}
