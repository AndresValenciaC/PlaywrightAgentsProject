// spec: specs/test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";

test.describe("Login Functionality", () => {
  test("Valid Login with Standard User", async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com/
    await page.goto("https://www.saucedemo.com/");

    // 2. Verify login page is displayed with username and password input fields
    const usernameField = page.locator('[data-test="username"]');
    const passwordField = page.locator('[data-test="password"]');
    const loginButton = page.locator('[data-test="login-button"]');

    await expect(usernameField).toBeVisible();
    await expect(passwordField).toBeVisible();
    await expect(loginButton).toBeVisible();

    // 3. Enter 'standard_user' in the username field
    await usernameField.fill("standard_user");

    // 4. Enter 'secret_sauce' in the password field
    await passwordField.fill("secret_sauce");

    // 5. Click the Login button
    await loginButton.click();

    // 6. Wait for the inventory page to load
    await expect(page).toHaveURL(/inventory\.html/);
    await page.waitForLoadState("networkidle");

    // Expected Results verification
    // - User is successfully authenticated
    // - Inventory page is displayed with product list
    const productsHeader = page.locator("text=Products");
    await expect(productsHeader).toBeVisible();

    // - URL changes to https://www.saucedemo.com/inventory.html
    expect(page.url()).toContain("inventory.html");

    // - Navigation header shows Swag Labs logo and menu
    const swagLabsLogo = page.locator("text=Swag Labs");
    const menuButton = page.locator('[id="react-burger-menu-btn"]');

    await expect(swagLabsLogo).toBeVisible();
    await expect(menuButton).toBeVisible();

    // Verify products are visible
    const firstProduct = page.locator('[data-test="item-4-img-link"]');
    await expect(firstProduct).toBeVisible();
  });
});
