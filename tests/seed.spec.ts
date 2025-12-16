import { test as base } from "@playwright/test";

// Define custom fixtures if needed
export const test = base.extend({
  // Example: authenticated page
  authenticatedPage: async ({ page }, use) => {
    // Login logic here
    await page.goto("https://www.saucedemo.com/");
    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await page.locator("#login-button").click();
    await use(page);
  },
});

export { expect } from "@playwright/test";

// Basic seed test
test("seed", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  // This test demonstrates the basic setup
  // Agents will use this as reference
});
