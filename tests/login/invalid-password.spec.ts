// spec: specs/test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Login Functionality', () => {
  test('Invalid Login with Wrong Password', async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com/
    await page.goto('https://www.saucedemo.com/');

    // 2. Enter 'standard_user' in the username field
    const usernameField = page.locator('[data-test="username"]');
    await usernameField.fill('standard_user');

    // 3. Enter 'wrong_password' in the password field
    const passwordField = page.locator('[data-test="password"]');
    await passwordField.fill('wrong_password');

    // 4. Click the Login button
    const loginButton = page.locator('[data-test="login-button"]');
    await loginButton.click();

    // 5. Observe the error message displayed

    // Expected Results verification
    // - Login fails and user remains on login page
    // - Error message is displayed indicating authentication failure
    const errorMessage = page.locator('.error-message-container');
    await expect(errorMessage).toContainText('Username and password do not match');

    // - URL remains https://www.saucedemo.com/
    expect(page.url()).toEqual('https://www.saucedemo.com/');

    // - Password field should still have focus and be clearable (verify interaction)
    await expect(passwordField).toHaveValue('wrong_password');
  });
});
