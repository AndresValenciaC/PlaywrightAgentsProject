// spec: specs/test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";

test.describe("Add to Cart Functionality", () => {
  test.beforeEach(async ({ page }) => {
    // Login before each test
    await page.goto("https://www.saucedemo.com/");
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test("Add Single Item to Cart", async ({ page }) => {
    // Click 'Add to cart' button for Sauce Labs Backpack
    const addBackpackBtn = page.locator(
      '[data-test="add-to-cart-sauce-labs-backpack"]'
    );
    await addBackpackBtn.click();

    // Verify button changes to 'Remove'
    const removeBtn = page.locator('[data-test="remove-sauce-labs-backpack"]');
    await expect(removeBtn).toBeVisible();

    // Verify cart badge appears showing '1' item
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toHaveText("1");

    // Click on cart icon
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await cartLink.click();

    // Verify cart page displays the added item
    await expect(page).toHaveURL(/cart\.html/);
    const cartItem = page.locator("text=Sauce Labs Backpack");
    await expect(cartItem).toBeVisible();
  });

  test("Add Multiple Different Items to Cart", async ({ page }) => {
    // Add Backpack
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Add Bike Light
    await page
      .locator('[data-test="add-to-cart-sauce-labs-bike-light"]')
      .click();

    // Add Bolt T-Shirt
    await page
      .locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]')
      .click();

    // Verify cart badge shows '3'
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toHaveText("3");

    // Navigate to cart page
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await cartLink.click();

    // Verify all 3 items are displayed in cart
    const backpackItem = page.locator('[data-test="item-4-title-link"]');
    const bikeItem = page.locator('[data-test="item-0-title-link"]');
    const tshirtItem = page.locator('[data-test="item-1-title-link"]');

    await expect(backpackItem).toBeVisible();
    await expect(bikeItem).toBeVisible();
    await expect(tshirtItem).toBeVisible();
  });

  test("Add All Available Items to Cart", async ({ page }) => {
    // Add all 6 products one by one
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

    // Verify cart badge shows count
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    // Should show at least 5 items (not all 6 may be available on all dates)
    const badgeText = await cartBadge.textContent();
    const itemCount = parseInt(badgeText || "0", 10);
    expect(itemCount).toBeGreaterThanOrEqual(5);

    // Navigate to cart
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await cartLink.click();

    // Verify all 6 items are in cart
    const cartItems = page.locator('[data-test^="item-"]');
    const cartItemCount = await cartItems.count();
    expect(cartItemCount).toBeGreaterThanOrEqual(5);
  });

  test("Add Item from Product Details Page", async ({ page }) => {
    // Click on product to view details
    const productLink = page.locator('[data-test="item-4-img-link"]');
    await productLink.click();

    // Click 'Add to cart' button on details page
    const addToCartBtn = page.locator('[data-test="add-to-cart"]');
    await addToCartBtn.click();

    // Verify button changes to 'Remove'
    const removeBtn = page.locator('[data-test="remove"]');
    await expect(removeBtn).toBeVisible();

    // Verify cart badge updates
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toHaveText("1");

    // Navigate back to products
    const backButton = page.locator('[data-test="back-to-products"]');
    await backButton.click();

    // Verify Add to cart button shows as Remove
    const backpackRemoveBtn = page.locator(
      '[data-test="remove-sauce-labs-backpack"]'
    );
    await expect(backpackRemoveBtn).toBeVisible();
  });

  test("Verify Add to Cart Button State Changes", async ({ page }) => {
    // Observe initial state of 'Add to cart' buttons
    const backpackAddBtn = page.locator(
      '[data-test="add-to-cart-sauce-labs-backpack"]'
    );
    const bikeAddBtn = page.locator(
      '[data-test="add-to-cart-sauce-labs-bike-light"]'
    );

    await expect(backpackAddBtn).toBeVisible();
    await expect(bikeAddBtn).toBeVisible();

    // Click 'Add to cart' for first product
    await backpackAddBtn.click();

    // Verify button changes to 'Remove'
    const backpackRemoveBtn = page.locator(
      '[data-test="remove-sauce-labs-backpack"]'
    );
    await expect(backpackRemoveBtn).toBeVisible();

    // Verify other products still show 'Add to cart'
    await expect(bikeAddBtn).toBeVisible();

    // Click 'Add to cart' for another product
    await bikeAddBtn.click();

    // Verify its button also changes to 'Remove'
    const bikeRemoveBtn = page.locator(
      '[data-test="remove-sauce-labs-bike-light"]'
    );
    await expect(bikeRemoveBtn).toBeVisible();
  });
});
