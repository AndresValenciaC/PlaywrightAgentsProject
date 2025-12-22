import { test, expect } from "@playwright/test";

/**
 * Authentication Tests
 * These tests verify that the authentication mechanism works correctly
 * and that authenticated state is properly reused across tests
 */

test.describe("Authentication & Session Management", () => {
  /**
   * Test: Verify authenticated session is persisted and reused
   * This test starts with an authenticated session (from auth.setup.ts)
   * and verifies that the user is already logged in without manual login
   */
  test("should load with authenticated session (standard_user)", async ({
    page,
  }) => {
    // Navigate directly to inventory page with authenticated session
    await page.goto("/inventory.html");

    // Verify we can access protected content without logging in
    const inventoryContainer = page.locator(".inventory_container");
    await expect(inventoryContainer).toBeVisible();

    const products = page.locator("[data-test=inventory-item]");
    const productCount = await products.count();
    expect(productCount).toBeGreaterThan(0);
  });

  /**
   * Test: Verify session persists across page navigation
   */
  test("should maintain authentication across navigation", async ({ page }) => {
    await page.goto("/inventory.html");

    // Add item to cart by clicking first "Add to cart" button
    const addToCartButtons = page.locator("[data-test^=add-to-cart]");
    await addToCartButtons.first().click();

    // Wait for item to be added
    await page.waitForTimeout(500);

    // Navigate to cart
    await page.goto("/cart.html");

    const cartContainer = page.locator(".cart_list");
    await expect(cartContainer).toBeVisible();

    // Verify item is still in cart (session maintained)
    const cartItems = page.locator('[class*="cart_item"]');
    const cartItemCount = await cartItems.count();
    expect(cartItemCount).toBeGreaterThan(0);
  });

  /**
   * Test: Verify authenticated session has proper cookies
   */
  test("should have session cookies from authenticated state", async ({
    page,
    context,
  }) => {
    await page.goto("/inventory.html");

    // Get cookies from the authenticated context
    const cookies = await context.cookies();

    // Session should have cookies
    expect(cookies.length).toBeGreaterThan(0);
  });

  /**
   * Test: Verify we can perform authenticated actions
   */
  test("should allow authenticated actions (add to cart)", async ({ page }) => {
    await page.goto("/inventory.html");

    // Perform authenticated action
    const addToCartButtons = page.locator("[data-test^=add-to-cart]");
    await addToCartButtons.first().click();

    // Verify action was successful
    const cartBadge = page.locator(".shopping_cart_badge");
    await expect(cartBadge).toBeVisible();
    const badgeText = await cartBadge.textContent();
    expect(badgeText).toBe("1");
  });

  /**
   * Test: Verify multiple authenticated actions work
   */
  test("should support multiple authenticated actions", async ({ page }) => {
    await page.goto("/inventory.html");

    // Add multiple items to cart
    const addToCartButtons = page.locator("[data-test^=add-to-cart]");
    const buttonCount = await addToCartButtons.count();

    for (let i = 0; i < Math.min(3, buttonCount); i++) {
      await addToCartButtons.nth(i).click();
    }

    // Wait for items to be added
    await page.waitForTimeout(500);

    // Navigate to cart and verify all items are there
    await page.goto("/cart.html");
    const cartItems = page.locator('[class*="cart_item"]');
    const cartItemCount = await cartItems.count();

    // Verify we added 3 items (count should be at least 3, may have more from previous tests)
    expect(cartItemCount).toBeGreaterThanOrEqual(3);
  });

  /**
   * Test: Verify we can logout and clear authentication
   */
  test("should be able to logout (clear session)", async ({ page }) => {
    await page.goto("/inventory.html");

    // Open menu and logout
    const menuButton = page.locator("#react-burger-menu-btn");
    await menuButton.click();

    const logoutButton = page.locator("#logout_sidebar_link");
    await logoutButton.click();

    // Should be redirected to login page
    await page.waitForURL("**/");

    // Verify we're on login page
    const loginButton = page.locator('[data-test="login-button"]');
    await expect(loginButton).toBeVisible();
  });

  /**
   * Test: Verify session persists through page refresh
   */
  test("should maintain session after page refresh", async ({ page }) => {
    await page.goto("/inventory.html");

    // Add item to cart
    const addToCartButtons = page.locator("[data-test^=add-to-cart]");
    await addToCartButtons.first().click();

    // Refresh page
    await page.reload();

    // Verify we're still authenticated and item is still in cart
    const cartBadge = page.locator(".shopping_cart_badge");
    await expect(cartBadge).toBeVisible();
  });

  /**
   * Test: Verify authenticated user can complete checkout
   */
  test("should allow authenticated user to navigate to checkout", async ({
    page,
  }) => {
    await page.goto("/inventory.html");

    // Add item
    const addToCartButtons = page.locator("[data-test^=add-to-cart]");
    await addToCartButtons.first().click();

    // Go to cart
    await page.goto("/cart.html");

    // Click checkout
    const checkoutButton = page.locator('[data-test="checkout"]');
    await checkoutButton.click();

    // Verify we're on checkout page
    await page.waitForURL("**/checkout-step-one.html");

    const firstNameInput = page.locator('[data-test="firstName"]');
    await expect(firstNameInput).toBeVisible();
  });
});

/**
 * Test: Verify storage state file exists and contains session data
 */
test("should have created authenticated storage state files", async ({
  browser,
}) => {
  // This test verifies that the auth.setup.ts created the storage state files
  const context = await browser.newContext({
    storageState: "playwright/.auth/standard_user.json",
  });

  const page = await context.newPage();
  await page.goto("https://www.saucedemo.com/inventory.html");

  // Should be logged in automatically
  const inventoryContainer = page.locator(".inventory_container");
  await expect(inventoryContainer).toBeVisible();

  await context.close();
});
