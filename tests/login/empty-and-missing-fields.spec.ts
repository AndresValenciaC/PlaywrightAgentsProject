// spec: specs/test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";

test.describe("Login Functionality", () => {
  test("Login with Locked Out User", async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com/
    await page.goto("https://www.saucedemo.com/");

    // 2. Enter 'locked_out_user' in the username field
    const usernameField = page.locator('[data-test="username"]');
    await usernameField.fill("locked_out_user");

    // 3. Enter 'secret_sauce' in the password field
    const passwordField = page.locator('[data-test="password"]');
    await passwordField.fill("secret_sauce");

    // 4. Click the Login button
    const loginButton = page.locator('[data-test="login-button"]');
    await loginButton.click();

    // 5. Observe the error message displayed

    // Expected Results verification
    // - Login fails
    // - User receives a specific error message indicating account is locked
    const errorMessage = page.locator(".error-message-container");
    await expect(errorMessage).toContainText("locked out");

    // - User remains on login page
    await expect(loginButton).toBeVisible();

    // - URL does not change
    expect(page.url()).toEqual("https://www.saucedemo.com/");
  });

  test("Login with Empty Credentials", async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com/
    await page.goto("https://www.saucedemo.com/");

    // 2. Leave both username and password fields empty
    // Fields are already empty by default

    // 3. Click the Login button
    const loginButton = page.locator('[data-test="login-button"]');
    await loginButton.click();

    // Expected Results verification
    // - Login fails
    // - Error message is displayed indicating required fields are missing
    const errorMessage = page.locator("h3");
    await expect(errorMessage).toBeVisible();

    // - User remains on login page
    await expect(loginButton).toBeVisible();
  });

  test("Login with Only Username", async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com/
    await page.goto("https://www.saucedemo.com/");

    // 2. Enter 'standard_user' in the username field
    const usernameField = page.locator('[data-test="username"]');
    await usernameField.fill("standard_user");

    // 3. Leave password field empty (default state)
    const passwordField = page.locator('[data-test="password"]');
    await expect(passwordField).toHaveValue("");

    // 4. Click the Login button
    const loginButton = page.locator('[data-test="login-button"]');
    await loginButton.click();

    // Expected Results verification
    // - Login fails
    // - Error message indicates password is required
    const errorMessage = page.locator("h3");
    await expect(errorMessage).toContainText("Password");

    // - User remains on login page
    await expect(loginButton).toBeVisible();
  });

  test("Login with Only Password", async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com/
    await page.goto("https://www.saucedemo.com/");

    // 2. Leave username field empty (default state)
    const usernameField = page.locator('[data-test="username"]');
    await expect(usernameField).toHaveValue("");

    // 3. Enter 'secret_sauce' in the password field
    const passwordField = page.locator('[data-test="password"]');
    await passwordField.fill("secret_sauce");

    // 4. Click the Login button
    const loginButton = page.locator('[data-test="login-button"]');
    await loginButton.click();

    // Expected Results verification
    // - Login fails
    // - Error message indicates username is required
    const errorMessage = page.locator("h3");
    await expect(errorMessage).toContainText("Username");

    // - User remains on login page
    await expect(loginButton).toBeVisible();
  });
});
