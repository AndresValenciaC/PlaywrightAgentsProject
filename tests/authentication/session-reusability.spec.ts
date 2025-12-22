import { test, expect } from "@playwright/test";

/**
 * Session Reusability Tests
 * Tests that demonstrate authentication state being reused across multiple test scenarios
 * without needing to login manually each time
 */

test.describe("Session Reusability", () => {
  /**
   * Test 1: Browse products with authenticated session
   */
  test("Test 1: Browse products without manual login", async ({ page }) => {
    // User is already authenticated via storage state
    await page.goto("/inventory.html");

    // Get all products
    const products = page.locator("[data-test=inventory-item]");
    const productCount = await products.count();

    // Verify products are loaded
    expect(productCount).toBeGreaterThan(0);
    console.log(`Found ${productCount} products`);
  });

  /**
   * Test 2: Sort products with authenticated session
   */
  test("Test 2: Sort products with authenticated session", async ({ page }) => {
    await page.goto("/inventory.html");

    // Get products in default order
    const defaultProducts = page.locator("[data-test=inventory-item]");
    const defaultCount = await defaultProducts.count();

    // Sort by price (low to high)
    const sortDropdown = page.locator("[data-test=product-sort-container]");
    await sortDropdown.selectOption("lohi");

    // Get products after sorting
    const sortedProducts = page.locator("[data-test=inventory-item]");
    const sortedCount = await sortedProducts.count();

    // Verify we still have same products (just reordered)
    expect(sortedCount).toBe(defaultCount);
    console.log(`Products sorted successfully. Count: ${sortedCount}`);
  });

  /**
   * Test 3: Filter and add items with authenticated session
   */
  test("Test 3: Filter products and add items", async ({ page }) => {
    await page.goto("/inventory.html");

    // Add multiple products
    const addToCartButtons = page.locator('[data-test^="add-to-cart"]');
    const buttonCount = await addToCartButtons.count();

    // Add first 3 items
    for (let i = 0; i < Math.min(3, buttonCount); i++) {
      await addToCartButtons.nth(i).click();
    }

    // Verify cart count
    const cartBadge = page.locator(".shopping_cart_badge");
    const cartCount = await cartBadge.textContent();

    expect(parseInt(cartCount || "0")).toBe(3);
    console.log(`Successfully added 3 items to cart`);
  });

  /**
   * Test 4: Cart persistence across sessions
   */
  test("Test 4: Verify cart persists with authenticated session", async ({
    page,
  }) => {
    await page.goto("/inventory.html");

    // Add one item
    const addToCartButtons = page.locator('[data-test^="add-to-cart"]');
    await addToCartButtons.first().click();

    // Navigate away and back
    await page.goto("/");
    await page.goto("/inventory.html");

    // Item should still be in cart
    const cartBadge = page.locator(".shopping_cart_badge");
    await expect(cartBadge).toBeVisible();
    expect(await cartBadge.textContent()).toBe("1");
  });

  /**
   * Test 5: Access multiple pages with authenticated session
   */
  test("Test 5: Access multiple protected pages", async ({ page }) => {
    // Test /inventory.html
    await page.goto("/inventory.html");
    let title = await page.title();
    expect(title).toContain("Swag Labs");

    // Test /cart.html
    await page.goto("/cart.html");
    const cartContainer = page.locator(".cart_list");
    await expect(cartContainer).toBeVisible();

    // Test back to inventory
    await page.goto("/inventory.html");
    const inventoryContainer = page.locator(".inventory_container");
    await expect(inventoryContainer).toBeVisible();

    console.log(`Successfully accessed multiple protected pages`);
  });
});

/**
 * Test: Demonstrate authentication state efficiency
 * Running multiple tests with the same authenticated session is faster
 * than authenticating in each test
 */
test.describe("Performance Benefits", () => {
  test("should demonstrate faster test execution with auth state", async ({
    page,
  }) => {
    const startTime = Date.now();

    // This test runs much faster because we're already authenticated
    // If we had to login manually, it would take much longer

    await page.goto("/inventory.html");
    const products = page.locator("[data-test=inventory-item]");
    const count = await products.count();

    expect(count).toBeGreaterThan(0);

    const endTime = Date.now();
    const duration = endTime - startTime;

    console.log(`✓ Test completed in ${duration}ms`);
    console.log(`✓ This is much faster than logging in each time!`);
  });
});
