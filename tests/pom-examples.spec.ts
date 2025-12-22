/**
 * Example Test File Using Page Object Model
 * This file demonstrates best practices for using the POM in tests
 */

import { test, expect } from "@playwright/test";
import { LoginPage, InventoryPage, CartPage, CheckoutPage } from "../pages";

test.describe("Sauce Demo - Complete Purchase Flow (Using POM)", () => {
  // Already logged in via storageState - inheritance from setup project

  test("POM Example 1: Add Items and Verify Cart", async ({ page }) => {
    // Navigate to inventory page (already authenticated)
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await page.goto("/inventory.html");

    // Add items to cart
    await inventoryPage.addBackpackToCart();
    await inventoryPage.addBikeLightToCart();

    // Verify badge shows correct count
    const badgeCount = await inventoryPage.getCartBadgeCount();
    expect(badgeCount).toBe("2");

    // Navigate to cart
    await inventoryPage.goToCart();
    await cartPage.verifyCartPageLoaded();

    // Assert
    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(2);

    await cartPage.verifyCartItemPresent("Sauce Labs Backpack");
    await cartPage.verifyCartItemPresent("Sauce Labs Bike Light");
  });

  test("POM Example 2: Sort Products", async ({ page }) => {
    // Navigate to inventory (already authenticated via storageState)
    const inventoryPage = new InventoryPage(page);
    await page.goto("/inventory.html");

    // Act
    await inventoryPage.sortProductsAtoZ();
    await page.waitForTimeout(500); // Allow sort animation

    // Assert - In a real test, you'd verify the order of products
    const productCount = await inventoryPage.getProductCount();
    expect(productCount).toBe(6);
  });

  test("POM Example 3: Complete Checkout Flow", async ({ page }) => {
    // Navigate to inventory (already authenticated via storageState)
    const inventoryPage = new InventoryPage(page);
    await page.goto("/inventory.html");

    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Act - Add items
    await inventoryPage.addBackpackToCart();
    await inventoryPage.addBikeLightToCart();

    // Navigate to cart
    await inventoryPage.goToCart();
    await cartPage.verifyCartPageLoaded();

    // Start checkout
    await cartPage.clickCheckout();

    // Act - Complete checkout
    await checkoutPage.completeCheckout("John", "Doe", "12345");

    // Assert
    await checkoutPage.verifyCheckoutComplete();
    const message = await checkoutPage.getCompletionMessage();
    expect(message).toContain("Thank you");
  });

  test("POM Example 4: Remove Items from Cart", async ({ page }) => {
    // Navigate to inventory (already authenticated via storageState)
    const inventoryPage = new InventoryPage(page);
    await page.goto("/inventory.html");

    const cartPage = new CartPage(page);

    // Add multiple items
    await inventoryPage.addBackpackToCart();
    await inventoryPage.addBikeLightToCart();
    await inventoryPage.addBoltTShirtToCart();

    // Navigate to cart
    await inventoryPage.goToCart();

    // Act - Remove one item
    await cartPage.removeItemFromCart("sauce-labs-backpack");

    // Assert
    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(2);

    await cartPage.verifyCartItemNotPresent("Sauce Labs Backpack");
    await cartPage.verifyCartItemPresent("Sauce Labs Bike Light");
    await cartPage.verifyCartItemPresent("Sauce Labs Bolt T-Shirt");
  });

  test("POM Example 5: Checkout with Error Handling", async ({ page }) => {
    // Navigate to inventory (already authenticated via storageState)
    const inventoryPage = new InventoryPage(page);
    await page.goto("/inventory.html");

    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Add item and go to checkout
    await inventoryPage.addBackpackToCart();
    await inventoryPage.goToCart();
    await cartPage.clickCheckout();

    // Act - Try to continue without filling fields
    await checkoutPage.clickContinueButton();

    // Assert - Error message displayed
    await checkoutPage.verifyErrorMessageDisplayed();
    const errorMessage = await checkoutPage.getErrorMessage();
    expect(errorMessage).toContain("required");
  });

  test("POM Example 6: Menu Navigation", async ({ page }) => {
    // Arrange
    const inventoryPage = new InventoryPage(page);
    await page.goto("/inventory.html");

    // Act - Open menu
    await inventoryPage.openMenu();

    // Navigate to "About" link
    const aboutLink = page.locator('[id="about_sidebar_link"]');
    await inventoryPage.clickMenuOption(aboutLink);

    // Assert
    expect(page.url()).toContain("saucelabs.com");
  });
});

test.describe("Sauce Demo - Error Scenarios (Using POM)", () => {
  test("POM Example 7: Login with Invalid Credentials", async ({ page }) => {
    // Arrange
    const loginPage = new LoginPage(page);

    // Act
    await loginPage.navigateToLoginPage();
    await loginPage.login("invalid_user", "wrong_password");

    // Assert
    await loginPage.verifyErrorMessageDisplayed();
    const error = await loginPage.getErrorMessage();
    expect(error).toContain("Username and password do not match");
  });

  test("POM Example 8: Locked Out User", async ({ page }) => {
    // Arrange
    const loginPage = new LoginPage(page);

    // Act
    await loginPage.navigateToLoginPage();
    await loginPage.loginAsLockedOutUser();

    // Assert
    await loginPage.verifyErrorMessageDisplayed();
    const error = await loginPage.getErrorMessage();
    expect(error).toContain("locked out");
  });

  test("POM Example 9: Empty Cart Prevents Checkout", async ({ page }) => {
    // Arrange
    const loginPage = new LoginPage(page);
    const cartPage = new CartPage(page);

    // Act - Login and navigate to cart without adding items
    await loginPage.navigateToLoginPage();
    await loginPage.loginAsStandardUser();
    await cartPage.navigateToCartPage();

    // Assert
    await cartPage.verifyCartIsEmpty();
    // Checkout button may be disabled or navigation may be prevented
  });
});

/**
 * Key Takeaways:
 *
 * 1. Page objects encapsulate UI interactions
 * 2. Tests focus on behavior, not implementation details
 * 3. Easy to maintain - change UI locators in one place
 * 4. Readable - test code reads like user scenarios
 * 5. Reusable - page object methods used across multiple tests
 *
 * Using the POM pattern makes your test suite:
 * - More maintainable
 * - More readable
 * - More robust
 * - Easier to debug
 * - Easier to scale
 */
