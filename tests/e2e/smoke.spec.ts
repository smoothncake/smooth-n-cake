import { expect, test } from "@playwright/test";

test("home page loads with site title", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Smooth 'n Cake/);
});
