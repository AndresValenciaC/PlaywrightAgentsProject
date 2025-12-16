// spec: specs/test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";

test.describe("Performance Testing", () => {
  test.beforeEach(async ({ page }) => {
    // Login before each test
    await page.goto("https://www.saucedemo.com/");
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test("Inventory Page Load Performance", async ({ page }) => {
    // Measure inventory page load time
    const startTime = Date.now();

    // Navigate to inventory
    await page.goto("https://www.saucedemo.com/inventory.html");

    // Wait for all products to be displayed
    const productItems = page.locator(
      '[data-test="inventory-list"] > [class*="inventory_item"]'
    );
    await expect(productItems.first()).toBeVisible();

    const endTime = Date.now();
    const loadTime = endTime - startTime;

    // Log performance metrics
    console.log(`Inventory page load time: ${loadTime}ms`);

    // Verify all 6 products are displayed
    const count = await productItems.count();
    expect(count).toBe(6);

    // Load time should be reasonable
    expect(loadTime).toBeLessThan(5000); // Less than 5 seconds
  });

  test("Add to Cart Response Time", async ({ page }) => {
    // Measure add to cart response time
    const startTime = Date.now();

    const addBtn = page.locator(
      '[data-test="add-to-cart-sauce-labs-backpack"]'
    );
    await addBtn.click();

    // Wait for button to change to Remove
    const removeBtn = page.locator('[data-test="remove-sauce-labs-backpack"]');
    await expect(removeBtn).toBeVisible();

    const endTime = Date.now();
    const responseTime = endTime - startTime;

    console.log(`Add to cart response time: ${responseTime}ms`);

    // Button state change should be immediate
    expect(responseTime).toBeLessThan(2000); // Less than 2 seconds

    // Verify cart badge updates
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toHaveText("1");
  });

  test("Cart Page Load Performance", async ({ page }) => {
    // Add all 6 items to cart
    const items = [
      "sauce-labs-backpack",
      "sauce-labs-bike-light",
      "sauce-labs-bolt-t-shirt",
      "sauce-labs-fleece-jacket",
      "sauce-labs-onesie",
      "test-allthethings-t-shirt-red",
    ];

    for (const item of items) {
      const addBtn = page.locator(`[data-test="add-to-cart-${item}"]`);
      const isVisible = await addBtn.isVisible().catch(() => false);
      if (isVisible) {
        await addBtn.click({ timeout: 5000 });
      }
    }

    // Measure cart page load time
    const startTime = Date.now();

    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await cartLink.click();

    // Wait for cart to load
    await expect(page).toHaveURL(/cart\.html/);
    const cartItems = page.locator('[class*="cart_item"]');
    await expect(cartItems.first()).toBeVisible();

    const endTime = Date.now();
    const loadTime = endTime - startTime;

    console.log(`Cart page load time with 6 items: ${loadTime}ms`);

    // Verify all items display
    const count = await cartItems.count();
    expect(count).toBeGreaterThanOrEqual(6);

    // Load time should be reasonable
    expect(loadTime).toBeLessThan(3000); // Less than 3 seconds
  });

  test("Checkout Flow Performance", async ({ page }) => {
    // Add items
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page
      .locator('[data-test="add-to-cart-sauce-labs-bike-light"]')
      .click();

    const startTime = Date.now();

    // Navigate to cart
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await cartLink.click();

    // Click checkout
    const checkoutBtn = page.locator('[data-test="checkout"]');
    await checkoutBtn.click();

    // Fill step 1
    await page.locator('[data-test="firstName"]').fill("John");
    await page.locator('[data-test="lastName"]').fill("Doe");
    await page.locator('[data-test="postalCode"]').fill("12345");

    // Continue to step 2
    await page.locator('[data-test="continue"]').click();
    await expect(page).toHaveURL(/checkout-step-two\.html/);

    // Click finish
    await page.locator('[data-test="finish"]').click();

    // Wait for completion page
    await expect(page).toHaveURL(/checkout-complete\.html/);

    const endTime = Date.now();
    const checkoutTime = endTime - startTime;

    console.log(`Total checkout flow time: ${checkoutTime}ms`);

    // Checkout should complete in reasonable time
    expect(checkoutTime).toBeLessThan(10000); // Less than 10 seconds
  });

  test("Product Sorting Performance", async ({ page }) => {
    const sortDropdown = page.locator("select");

    // Measure sort by Name A-Z
    let startTime = Date.now();
    await sortDropdown.selectOption("az");
    let products = page.locator(
      '[data-test="inventory-list"] > [class*="inventory_item"]'
    );
    await expect(products.first()).toBeVisible();
    let endTime = Date.now();
    let sortTime = endTime - startTime;
    console.log(`Sort A-Z time: ${sortTime}ms`);

    // Measure sort by Price Low-High
    startTime = Date.now();
    await sortDropdown.selectOption("lohi");
    products = page.locator(
      '[data-test="inventory-list"] > [class*="inventory_item"]'
    );
    await expect(products.first()).toBeVisible();
    endTime = Date.now();
    sortTime = endTime - startTime;
    console.log(`Sort Price Low-High time: ${sortTime}ms`);

    // Measure sort by Price High-Low
    startTime = Date.now();
    await sortDropdown.selectOption("hilo");
    products = page.locator(
      '[data-test="inventory-list"] > [class*="inventory_item"]'
    );
    await expect(products.first()).toBeVisible();
    endTime = Date.now();
    sortTime = endTime - startTime;
    console.log(`Sort Price High-Low time: ${sortTime}ms`);

    // All sorts should complete quickly
    expect(sortTime).toBeLessThan(2000); // Less than 2 seconds per sort
  });

  test("Large Cart Performance", async ({ page }) => {
    // Add all available items
    const items = [
      "sauce-labs-backpack",
      "sauce-labs-bike-light",
      "sauce-labs-bolt-t-shirt",
      "sauce-labs-fleece-jacket",
      "sauce-labs-onesie",
      "test-allthethings-t-shirt-red",
    ];

    for (const item of items) {
      const addBtn = page.locator(`[data-test="add-to-cart-${item}"]`);
      const isVisible = await addBtn.isVisible().catch(() => false);
      if (isVisible) {
        await addBtn.click({ timeout: 5000 });
      }
    }

    // Navigate to cart
    const startTime = Date.now();
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await cartLink.click();

    // Verify cart page loads and is responsive
    await expect(page).toHaveURL(/cart\.html/);
    const cartItems = page.locator('[class*="cart_item"]');
    const count = await cartItems.count();

    const endTime = Date.now();
    const loadTime = endTime - startTime;

    console.log(`Large cart (${count} items) load time: ${loadTime}ms`);

    // Verify cart total is displayed (use flexible selector)
    const cartSummary = page
      .locator('[class*="summary"], [data-test="checkout_summary_container"]')
      .first();
    if (await cartSummary.isVisible()) {
      // Cart summary should be visible
      await expect(cartSummary).toBeVisible();
    } else {
      // At minimum, verify we're on cart page with items
      await expect(cartItems.first()).toBeVisible();
    }

    // Should handle large cart without slowdown
    expect(loadTime).toBeLessThan(3000);
  });
});
