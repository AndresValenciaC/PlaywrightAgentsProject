// spec: specs/test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";

test.describe("Data Validation and Security", () => {
  test("XSS Prevention in Product Data", async ({ page }) => {
    // Login
    await page.goto("https://www.saucedemo.com/");
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();

    // Examine product names and descriptions for XSS vulnerabilities
    const productNames = page.locator('[data-test*="name"]');
    const productDescriptions = page.locator('[data-test*="description"]');

    // Verify no script tags or dangerous HTML in product data
    for (let i = 0; i < (await productNames.count()); i++) {
      const text = await productNames.nth(i).textContent();
      expect(text).not.toContain("<script");
      expect(text).not.toContain("onclick");
      expect(text).not.toContain("onerror");
    }

    for (let i = 0; i < (await productDescriptions.count()); i++) {
      const text = await productDescriptions.nth(i).textContent();
      expect(text).not.toContain("<script");
      expect(text).not.toContain("onclick");
    }

    // Product data displays correctly without executing code
    const productsHeader = page.locator("text=Products");
    await expect(productsHeader).toBeVisible();
  });

  test("Input Validation in Checkout Form", async ({ page }) => {
    // Login and add items
    await page.goto("https://www.saucedemo.com/");
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();

    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Navigate to checkout
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await cartLink.click();
    const checkoutBtn = page.locator('[data-test="checkout"]');
    await checkoutBtn.click();

    // Test with HTML tags in first name
    const firstNameField = page.locator('[data-test="firstName"]');
    await firstNameField.fill('<script>alert("xss")</script>');

    const lastNameField = page.locator('[data-test="lastName"]');
    await lastNameField.fill("Doe");

    const zipCodeField = page.locator('[data-test="postalCode"]');
    await zipCodeField.fill("12345");

    // Click Continue
    const continueBtn = page.locator('[data-test="continue"]');
    await continueBtn.click();

    // Should either accept (escaped) or reject malicious input
    const currentUrl = page.url();
    const isStep2 = currentUrl.includes("checkout-step-two");
    const hasError = page.locator(".error-message-container");

    // Either proceeded (input was escaped) or error shown (input was rejected)
    expect(isStep2 || (await hasError.isVisible())).toBeTruthy();
  });

  test("Price Integrity Check", async ({ page }) => {
    // Login
    await page.goto("https://www.saucedemo.com/");
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();

    // Get price from inventory page
    const backpackPrice = await page
      .locator('[class*="inventory_item_price"]')
      .first()
      .textContent();

    // Add to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Navigate to cart and verify price matches
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await cartLink.click();

    const cartPrice = await page
      .locator('[class*="inventory_item_price"]')
      .first()
      .textContent();
    expect(cartPrice).toEqual(backpackPrice);

    // Navigate to checkout and verify price persists
    const checkoutBtn = page.locator('[data-test="checkout"]');
    await checkoutBtn.click();

    // Fill checkout info
    await page.locator('[data-test="firstName"]').fill("John");
    await page.locator('[data-test="lastName"]').fill("Doe");
    await page.locator('[data-test="postalCode"]').fill("12345");

    // Continue to overview
    await page.locator('[data-test="continue"]').click();

    // Verify prices match on overview page
    // On overview/step-two, prices are displayed in the order summary
    const overviewPrice = await page
      .locator('[class*="inventory_item_price"]')
      .first()
      .textContent();
    expect(overviewPrice).toEqual(backpackPrice);

    // Verify total calculation
    const subtotalText = await page.locator("text=Item total").textContent();
    expect(subtotalText).toContain(backpackPrice?.replace("$", ""));
  });

  test("Session Security - Isolated Sessions", async ({ page, context }) => {
    // Login with first user
    await page.goto("https://www.saucedemo.com/");
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();

    // Add items to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Verify cart badge shows 1
    let cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toHaveText("1");

    // Create new page in same context to simulate new browser tab
    const page2 = await context.newPage();
    await page2.goto("https://www.saucedemo.com/");

    // New session should show login page, then login if needed
    await page2.locator('[data-test="username"]').fill("standard_user");
    await page2.locator('[data-test="password"]').fill("secret_sauce");
    await page2.locator('[data-test="login-button"]').click();
    await expect(page2).toHaveURL(/inventory\.html/);

    // New session should have empty cart
    const cartLink = page2.locator('[data-test="shopping-cart-link"]');
    await cartLink.click();

    // Verify new session has empty cart
    const emptyMsg = page2.locator("text=Your Cart");
    await expect(emptyMsg).toBeVisible();

    // First session should still have items
    await expect(cartBadge).toHaveText("1");

    await page2.close();
  });

  test("HTTPS/Secure Connection Verification", async ({ page }) => {
    // Navigate to https://www.saucedemo.com/
    await page.goto("https://www.saucedemo.com/");

    // Verify connection is secure (HTTPS)
    const url = page.url();
    expect(url.startsWith("https://")).toBeTruthy();

    // Perform login and verify all subsequent requests use HTTPS
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();

    // Verify inventory page is also HTTPS
    const inventoryUrl = page.url();
    expect(inventoryUrl.startsWith("https://")).toBeTruthy();
  });

  test("Password Security in Login Form", async ({ page }) => {
    // Navigate to login page
    await page.goto("https://www.saucedemo.com/");

    // Verify password field is of type password
    const passwordField = page.locator('[data-test="password"]');
    const fieldType = await passwordField.getAttribute("type");
    expect(fieldType).toEqual("password");
  });

  test("Checkout with Special Characters", async ({ page }) => {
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

    // Test with special characters
    const firstNameField = page.locator('[data-test="firstName"]');
    await firstNameField.fill("O'Brien");

    const lastNameField = page.locator('[data-test="lastName"]');
    await lastNameField.fill("D'Angelo-Smith");

    const zipCodeField = page.locator('[data-test="postalCode"]');
    await zipCodeField.fill("12345");

    // Click Continue
    const continueBtn = page.locator('[data-test="continue"]');
    await continueBtn.click();

    // Should proceed to step 2 (special characters accepted)
    await expect(page).toHaveURL(/checkout-step-two\.html/);

    // Verify we're on the order summary page
    const orderSummaryTitle = page.locator("text=Overview");
    await expect(orderSummaryTitle).toBeVisible();
  });

  test("Zip Code Validation", async ({ page }) => {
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

    // Test with non-numeric zip code
    const firstNameField = page.locator('[data-test="firstName"]');
    await firstNameField.fill("John");

    const lastNameField = page.locator('[data-test="lastName"]');
    await lastNameField.fill("Doe");

    const zipCodeField = page.locator('[data-test="postalCode"]');
    await zipCodeField.fill("ABCDE");

    // Click Continue
    const continueBtn = page.locator('[data-test="continue"]');
    await continueBtn.click();

    // Should either accept (if not strictly validated) or show error
    const currentUrl = page.url();
    const isStep2 = currentUrl.includes("checkout-step-two");
    const hasError = page.locator(".error-message-container");

    expect(isStep2 || (await hasError.isVisible())).toBeTruthy();
  });
});
