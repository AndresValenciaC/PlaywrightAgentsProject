// spec: specs/test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";

test.describe("Remove from Cart Functionality", () => {
  test.beforeEach(async ({ page }) => {
    // Login before each test
    await page.goto("https://www.saucedemo.com/");
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test("Remove Single Item from Inventory Page", async ({ page }) => {
    // Add 'Sauce Labs Backpack' to cart
    const addBtn = page.locator(
      '[data-test="add-to-cart-sauce-labs-backpack"]'
    );
    await addBtn.click();

    // Verify cart badge shows '1'
    let cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toHaveText("1");

    // Click 'Remove' button for the item
    const removeBtn = page.locator('[data-test="remove-sauce-labs-backpack"]');
    await removeBtn.click();

    // Verify button changes back to 'Add to cart'
    const addBtnAgain = page.locator(
      '[data-test="add-to-cart-sauce-labs-backpack"]'
    );
    await expect(addBtnAgain).toBeVisible();

    // Verify cart badge disappears or shows '0'
    cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).not.toBeVisible();
  });

  test("Remove Item from Cart Page", async ({ page }) => {
    // Add multiple items to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page
      .locator('[data-test="add-to-cart-sauce-labs-bike-light"]')
      .click();
    await page
      .locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]')
      .click();

    // Verify cart badge shows '3'
    let cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toHaveText("3");

    // Navigate to cart page
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await cartLink.click();

    // Click 'Remove' button for one item
    const removeBtn = page.locator('[data-test="remove-sauce-labs-backpack"]');
    await removeBtn.click();

    // Verify item is removed from cart list
    const backpackItem = page.locator("text=Sauce Labs Backpack");
    await expect(backpackItem).not.toBeVisible();

    // Verify cart badge updates
    cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toHaveText("2");

    // Go back to inventory
    const continueShoppingBtn = page.locator('[data-test="continue-shopping"]');
    await continueShoppingBtn.click();

    // Verify removed item shows 'Add to cart' button again
    const addBtn = page.locator(
      '[data-test="add-to-cart-sauce-labs-backpack"]'
    );
    await expect(addBtn).toBeVisible();
  });

  test("Remove All Items from Cart", async ({ page }) => {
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

    // Navigate to cart page
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await cartLink.click();

    // Click 'Remove' for each item
    let removeButtons = page.locator('[data-test^="remove-"]');
    let removeCount = await removeButtons.count();

    while (removeCount > 0) {
      removeButtons = page.locator('[data-test^="remove-"]');
      await removeButtons.first().click();
      removeCount = await removeButtons.count();
    }

    // Verify cart becomes empty
    const emptyCart = page.locator("text=Your Cart");
    await expect(emptyCart).toBeVisible();

    // Verify cart badge disappears
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).not.toBeVisible();
  });

  test("Remove Item and Verify Cart Count", async ({ page }) => {
    // Add 3 items to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page
      .locator('[data-test="add-to-cart-sauce-labs-bike-light"]')
      .click();
    await page
      .locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]')
      .click();

    // Verify cart badge shows '3'
    let cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toHaveText("3");

    // Remove 1 item from inventory page
    await page.locator('[data-test="remove-sauce-labs-backpack"]').click();

    // Verify cart badge shows '2'
    await expect(cartBadge).toHaveText("2");

    // Add the item back
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Verify cart badge shows '3' again
    await expect(cartBadge).toHaveText("3");
  });
});
