// spec: specs/test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";

test.describe("Login Functionality", () => {
  test("Login with Different User Types", async ({ page }) => {
    // Test all valid user types: problem_user, performance_glitch_user, error_user, visual_user

    const users = [
      { username: "problem_user", name: "Problem User" },
      { username: "performance_glitch_user", name: "Performance Glitch User" },
      { username: "error_user", name: "Error User" },
      { username: "visual_user", name: "Visual User" },
    ];

    for (const user of users) {
      // 1. Navigate to https://www.saucedemo.com/
      await page.goto("https://www.saucedemo.com/");

      // 2-3. Test login with specific user type
      const usernameField = page.locator('[data-test="username"]');
      await usernameField.fill(user.username);

      // 4. Enter 'secret_sauce' in password field
      const passwordField = page.locator('[data-test="password"]');
      await passwordField.fill("secret_sauce");

      // 5. Click login
      const loginButton = page.locator('[data-test="login-button"]');
      await loginButton.click();

      // 6. Verify successful login
      await expect(page).toHaveURL(/inventory\.html/);

      // Verify we can see products
      const productsHeader = page.locator("text=Products");
      await expect(productsHeader).toBeVisible();

      // 7. Logout and continue to next user
      const menuButton = page.locator('[id="react-burger-menu-btn"]');
      await menuButton.click();

      const logoutLink = page.locator('[id="logout_sidebar_link"]');
      await logoutLink.click();

      // Verify returned to login page
      await expect(usernameField).toBeVisible();
    }
  });

  test("Case Sensitivity of Login Credentials", async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com/
    await page.goto("https://www.saucedemo.com/");

    // 2. Test with uppercase username
    const usernameField = page.locator('[data-test="username"]');
    const passwordField = page.locator('[data-test="password"]');
    const loginButton = page.locator('[data-test="login-button"]');

    await usernameField.fill("STANDARD_USER");
    await passwordField.fill("secret_sauce");
    await loginButton.click();

    // Verify login fails
    const errorMessage = page.locator(".error-message-container");
    await expect(errorMessage).toBeVisible();

    // Navigate back and test with uppercase password
    await page.goto("https://www.saucedemo.com/");

    await usernameField.fill("standard_user");
    await passwordField.fill("SECRET_SAUCE");
    await loginButton.click();

    // Verify login fails again
    await expect(errorMessage).toBeVisible();

    // Verify correct case allows login
    await page.goto("https://www.saucedemo.com/");

    await usernameField.fill("standard_user");
    await passwordField.fill("secret_sauce");
    await loginButton.click();

    // Verify successful login
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test("SQL Injection Attempt in Login", async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com/
    await page.goto("https://www.saucedemo.com/");

    // 2-3. Attempt SQL injection
    const usernameField = page.locator('[data-test="username"]');
    await usernameField.fill("' OR '1'='1");

    const passwordField = page.locator('[data-test="password"]');
    await passwordField.fill("' OR '1'='1");

    // 4. Click login
    const loginButton = page.locator('[data-test="login-button"]');
    await loginButton.click();

    // 5. Verify application handled injection safely
    // - Login fails safely without executing injected SQL
    const errorMessage = page.locator("h3");
    await expect(errorMessage).toContainText("do not match");

    // - Application remains on login page
    await expect(loginButton).toBeVisible();

    // - URL remains on login page
    expect(page.url()).toEqual("https://www.saucedemo.com/");
  });

  test("Login with Whitespace in Credentials", async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com/
    await page.goto("https://www.saucedemo.com/");

    // 2-3. Enter username with leading/trailing spaces
    const usernameField = page.locator('[data-test="username"]');
    await usernameField.fill(" standard_user ");

    const passwordField = page.locator('[data-test="password"]');
    await passwordField.fill("secret_sauce");

    const loginButton = page.locator('[data-test="login-button"]');
    await loginButton.click();

    // Verify login fails (whitespace not auto-trimmed)
    const errorMessage = page.locator(".error-message-container");
    await expect(errorMessage).toBeVisible();

    // Test with whitespace in password
    await page.goto("https://www.saucedemo.com/");

    await usernameField.fill("standard_user");
    await passwordField.fill(" secret_sauce ");
    await loginButton.click();

    // Verify login fails again
    await expect(errorMessage).toBeVisible();
  });
});
