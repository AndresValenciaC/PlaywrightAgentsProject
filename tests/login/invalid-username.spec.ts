// spec: specs/test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Login Functionality', () => {
  test('Invalid Login with Non-existent Username', async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com/
    await page.goto('https://www.saucedemo.com/');

    // 2. Enter 'nonexistent_user' in the username field
    const usernameField = page.locator('[data-test="username"]');
    await usernameField.fill('nonexistent_user');

    // 3. Enter 'secret_sauce' in the password field
    const passwordField = page.locator('[data-test="password"]');
    await passwordField.fill('secret_sauce');

    // 4. Click the Login button
    const loginButton = page.locator('[data-test="login-button"]');
    await loginButton.click();

    // 5. Observe the error message displayed

    // Expected Results verification
    // - Login fails and user remains on login page
    // - Error message indicates invalid username or authentication failure
    const errorMessage = page.locator('.error-message-container');
    await expect(errorMessage).toContainText('Username and password do not match');

    // - URL remains on login page
    expect(page.url()).toEqual('https://www.saucedemo.com/');

    // Verify we're still on login page with login button visible
    await expect(loginButton).toBeVisible();
  });
});
