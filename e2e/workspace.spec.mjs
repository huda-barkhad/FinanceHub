import { test, expect } from "@playwright/test";
import { execFileSync } from "node:child_process";
test("create an account, save an entry and update its status", async ({
  page,
}) => {
  const key = execFileSync(
    process.execPath,
    ["scripts/provision.mjs", "test-" + Date.now(), "admin"],
    { cwd: "backend" },
  )
    .toString()
    .trim();
  await page.goto("http://localhost:3000");
  await page.getByLabel("Workspace key").fill(key);
  await page.getByRole("button", { name: "Continue" }).click();
  async function fill(label, values) {
    const submit = page.getByRole("button", { name: label });
    const form = page.locator("form").filter({ has: submit });
    for (const [field, value] of Object.entries(values)) {
      const control = form.locator("[name=" + field + "]");
      if (["type", "kind", "priority"].includes(field))
        await control.selectOption(value);
      else await control.fill(value);
    }
    await submit.click();
  }
  await fill("Create account", {
    title: "Studio",
    type: "Personal",
  });
  const row = {
    title: "Office supplies",
    kind: "Expense",
    amount: "24.50",
    category: "Office",
  };
  await fill("Add entry", row);
  const status = page.getByLabel("Status for " + row.title);
  await status.selectOption("Voided");
  await expect(status).toHaveValue("Voided");
  await expect(page.locator("article.row small")).toContainText("· Voided");
  await page.getByLabel("Filter entries").fill("zzzz-missing");
  await expect(status).toHaveCount(0);
});
