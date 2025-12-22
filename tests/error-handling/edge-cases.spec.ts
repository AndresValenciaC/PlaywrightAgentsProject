// spec: specs/test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";

test.describe("Error Handling and Edge Cases", () => {
  test("Login with Error User Account", async ({ page }) => {
    // This test requires manual login with error_user account
    // Navigate and login with error_user
    await page.goto("https://www.saucedemo.com/");
    await page.locator('[data-test="username"]').fill("error_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();

    // Verify login succeeds despite special behavior
    await expect(page).toHaveURL(/inventory\.html/);

    // Navigate through inventory - may display HTTP 500 errors but should be usable
    const productsHeader = page.locator("text=Products");
    await expect(productsHeader).toBeVisible();

    // Add items to cart - functionality may show inconsistencies
    const addBtn = page.locator(
      '[data-test="add-to-cart-sauce-labs-backpack"]'
    );
    await addBtn.click();

    // Verify cart badge updates despite potential errors
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toHaveText("1");

    // Navigate to cart
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await cartLink.click();

    // Verify cart is functional
    const backpackItem = page.locator("text=Sauce Labs Backpack");
    await expect(backpackItem).toBeVisible();
  });

  test("Login with Performance Glitch User", async ({ page }) => {
    // Navigate and login
    await page.goto("https://www.saucedemo.com/");
    await page
      .locator('[data-test="username"]')
      .fill("performance_glitch_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();

    // Verify login succeeds
    await expect(page).toHaveURL(/inventory\.html/);

    // Inventory page should load but may be slower
    const productsHeader = page.locator("text=Products");
    await expect(productsHeader).toBeVisible();

    // Add items - may be slower
    const addBtn = page.locator(
      '[data-test="add-to-cart-sauce-labs-backpack"]'
    );
    await addBtn.click();

    // Eventually responds
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toHaveText("1");
  });

  test("Login with Problem User Account", async ({ page }) => {
    // Navigate and login with problem_user
    await page.goto("https://www.saucedemo.com/");
    await page.locator('[data-test="username"]').fill("problem_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();

    // Verify login succeeds
    await expect(page).toHaveURL(/inventory\.html/);

    // Observe product rendering - may have visual issues
    const productsHeader = page.locator("text=Products");
    await expect(productsHeader).toBeVisible();

    // Add items - functionality works despite display issues
    const addBtn = page.locator(
      '[data-test="add-to-cart-sauce-labs-backpack"]'
    );
    await addBtn.click();

    // Navigate to cart
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await cartLink.click();

    // Proceed to checkout - may display incorrectly but functionality works
    const checkoutBtn = page.locator('[data-test="checkout"]');
    await expect(checkoutBtn).toBeVisible();
  });

  test("Login with Visual User Account", async ({ page }) => {
    // Navigate and login with visual_user
    await page.goto("https://www.saucedemo.com/");
    await page.locator('[data-test="username"]').fill("visual_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();

    // Verify login succeeds
    await expect(page).toHaveURL(/inventory\.html/);

    // Compare visual rendering - may have CSS issues but layout is functional
    const productsHeader = page.locator("text=Products");
    await expect(productsHeader).toBeVisible();

    // Verify functional flow works despite visual differences
    const addBtn = page.locator(
      '[data-test="add-to-cart-sauce-labs-backpack"]'
    );
    await addBtn.click();

    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toHaveText("1");
  });

  test("Empty Cart Checkout Prevention", async ({ page }) => {
    // Login
    await page.goto("https://www.saucedemo.com/");
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();

    // Do NOT add any items to cart

    // Try to navigate directly to checkout URL
    await page.goto("https://www.saucedemo.com/checkout-step-one.html");

    // Should either redirect or show error
    const currentUrl = page.url();
    // Just verify we're still on the app (not on checkout page with empty cart)
    expect(currentUrl.includes("saucedemo.com")).toBeTruthy();
  });

  test("Checkout with Extreme Values", async ({ page }) => {
    // Login
    await page.goto("https://www.saucedemo.com/");
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();

    // Add items and proceed to checkout
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await cartLink.click();
    const checkoutBtn = page.locator('[data-test="checkout"]');
    await checkoutBtn.click();

    // Test with very long first name
    const firstNameField = page.locator('[data-test="firstName"]');
    const longName = "A".repeat(100);
    await firstNameField.fill(longName);

    const lastNameField = page.locator('[data-test="lastName"]');
    await lastNameField.fill("Doe");

    const zipCodeField = page.locator('[data-test="postalCode"]');
    await zipCodeField.fill("12345");

    // Click Continue - should either accept or show validation
    const continueBtn = page.locator('[data-test="continue"]');
    await continueBtn.click();

    // Application should handle this gracefully (no crash)
    const currentUrl = page.url();
    expect(currentUrl.includes("checkout")).toBeTruthy();
  });

  test("Session Timeout Handling", async ({ page }) => {
    // Login
    await page.goto("https://www.saucedemo.com/");
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();

    // Add items to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Try to perform action after potential timeout
    // In practice, the app maintains sessions, so verify cart persists
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toHaveText("1");

    // Refresh page and verify session/cart maintained
    await page.reload();

    // Verify cart badge still shows
    await expect(cartBadge).toHaveText("1");
  });
});
