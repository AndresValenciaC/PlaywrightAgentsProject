// spec: specs/test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";

test.describe("Checkout Process", () => {
  test.beforeEach(async ({ page }) => {
    // Login before each test
    await page.goto("https://www.saucedemo.com/");
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test("Complete Checkout with Valid Information", async ({ page }) => {
    // Add 1-2 items to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page
      .locator('[data-test="add-to-cart-sauce-labs-bike-light"]')
      .click();

    // Navigate to cart
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await cartLink.click();

    // Click 'Checkout' button
    const checkoutBtn = page.locator('[data-test="checkout"]');
    await checkoutBtn.click();

    // Verify Checkout Step 1 page loads
    await expect(page).toHaveURL(/checkout-step-one\.html/);

    // Enter first name: 'John'
    const firstNameField = page.locator('[data-test="firstName"]');
    await firstNameField.fill("John");

    // Enter last name: 'Doe'
    const lastNameField = page.locator('[data-test="lastName"]');
    await lastNameField.fill("Doe");

    // Enter zip code: '12345'
    const zipCodeField = page.locator('[data-test="postalCode"]');
    await zipCodeField.fill("12345");

    // Click 'Continue' button
    const continueBtn = page.locator('[data-test="continue"]');
    await continueBtn.click();

    // Verify Checkout Step 2 page loads
    await expect(page).toHaveURL(/checkout-step-two\.html/);

    // Verify items are displayed
    const backpackItem = page.locator("text=Sauce Labs Backpack");
    await expect(backpackItem).toBeVisible();

    const bikeItem = page.locator("text=Sauce Labs Bike Light");
    await expect(bikeItem).toBeVisible();

    // Verify totals are displayed
    const totalLabel = page.locator('[data-test="total-label"]');
    await expect(totalLabel).toBeVisible();

    // Click 'Finish' button
    const finishBtn = page.locator('[data-test="finish"]');
    await finishBtn.click();

    // Verify order completion page
    await expect(page).toHaveURL(/checkout-complete\.html/);

    // Verify success message
    const thankYouMsg = page.locator("text=Thank you for your order");
    await expect(thankYouMsg).toBeVisible();

    // Verify cart badge is cleared
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).not.toBeVisible();
  });

  test("Checkout Step 1 - Missing First Name", async ({ page }) => {
    // Add item and proceed to checkout
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await cartLink.click();
    const checkoutBtn = page.locator('[data-test="checkout"]');
    await checkoutBtn.click();

    // Leave first name empty
    const lastNameField = page.locator('[data-test="lastName"]');
    await lastNameField.fill("Doe");

    const zipCodeField = page.locator('[data-test="postalCode"]');
    await zipCodeField.fill("12345");

    // Click 'Continue'
    const continueBtn = page.locator('[data-test="continue"]');
    await continueBtn.click();

    // Verify error message
    const errorMessage = page.locator("h3");
    await expect(errorMessage).toContainText("First Name");

    // Verify still on Checkout Step 1
    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });

  test("Checkout Step 1 - Missing Last Name", async ({ page }) => {
    // Add item and proceed to checkout
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await cartLink.click();
    const checkoutBtn = page.locator('[data-test="checkout"]');
    await checkoutBtn.click();

    // Enter first name but leave last name empty
    const firstNameField = page.locator('[data-test="firstName"]');
    await firstNameField.fill("John");

    const zipCodeField = page.locator('[data-test="postalCode"]');
    await zipCodeField.fill("12345");

    // Click 'Continue'
    const continueBtn = page.locator('[data-test="continue"]');
    await continueBtn.click();

    // Verify error message
    const errorMessage = page.locator("h3");
    await expect(errorMessage).toContainText("Last Name");

    // Verify still on Checkout Step 1
    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });

  test("Checkout Step 1 - Missing Zip Code", async ({ page }) => {
    // Add item and proceed to checkout
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await cartLink.click();
    const checkoutBtn = page.locator('[data-test="checkout"]');
    await checkoutBtn.click();

    // Enter first and last name but leave zip code empty
    const firstNameField = page.locator('[data-test="firstName"]');
    await firstNameField.fill("John");

    const lastNameField = page.locator('[data-test="lastName"]');
    await lastNameField.fill("Doe");

    // Click 'Continue'
    const continueBtn = page.locator('[data-test="continue"]');
    await continueBtn.click();

    // Verify error message
    const errorMessage = page.locator("h3");
    await expect(errorMessage).toContainText("Postal Code");

    // Verify still on Checkout Step 1
    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });

  test("Checkout Step 1 - All Fields Empty", async ({ page }) => {
    // Add item and proceed to checkout
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await cartLink.click();
    const checkoutBtn = page.locator('[data-test="checkout"]');
    await checkoutBtn.click();

    // Leave all fields empty and click Continue
    const continueBtn = page.locator('[data-test="continue"]');
    await continueBtn.click();

    // Verify error message
    const errorMessage = page.locator(".error-message-container");
    await expect(errorMessage).toBeVisible();

    // Verify still on Checkout Step 1
    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });

  test("Cancel Checkout from Step 1", async ({ page }) => {
    // Add items to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Navigate to cart and checkout
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await cartLink.click();
    const checkoutBtn = page.locator('[data-test="checkout"]');
    await checkoutBtn.click();

    // Click 'Cancel' button
    const cancelBtn = page.locator('[data-test="cancel"]');
    await cancelBtn.click();

    // Verify returned to cart page
    await expect(page).toHaveURL(/cart\.html/);

    // Verify items still in cart
    const backpackItem = page.locator("text=Sauce Labs Backpack");
    await expect(backpackItem).toBeVisible();

    // Verify cart badge shows item count
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toHaveText("1");
  });

  test("Cancel Checkout from Step 2", async ({ page }) => {
    // Add items and proceed through step 1
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await cartLink.click();
    const checkoutBtn = page.locator('[data-test="checkout"]');
    await checkoutBtn.click();

    // Fill in checkout info
    const firstNameField = page.locator('[data-test="firstName"]');
    await firstNameField.fill("John");
    const lastNameField = page.locator('[data-test="lastName"]');
    await lastNameField.fill("Doe");
    const zipCodeField = page.locator('[data-test="postalCode"]');
    await zipCodeField.fill("12345");

    // Continue to step 2
    const continueBtn = page.locator('[data-test="continue"]');
    await continueBtn.click();

    // Click 'Cancel' on step 2
    const cancelBtn = page.locator('[data-test="cancel"]');
    await cancelBtn.click();

    // Verify returned to cart or inventory page
    // Cancel from step 2 may redirect to inventory
    const currentUrl = page.url();
    expect(
      currentUrl.includes("cart.html") || currentUrl.includes("inventory.html")
    ).toBeTruthy();

    // Verify items still in cart if on cart page, or items available if on inventory
    const backpackItem = page.locator('[data-test="item-4-title-link"]');
    await expect(backpackItem).toBeVisible();
  });

  test("Verify Order Summary on Step 2", async ({ page }) => {
    // Add specific items: Backpack and Bike Light
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page
      .locator('[data-test="add-to-cart-sauce-labs-bike-light"]')
      .click();

    // Navigate to checkout
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await cartLink.click();
    const checkoutBtn = page.locator('[data-test="checkout"]');
    await checkoutBtn.click();

    // Fill checkout info and continue
    const firstNameField = page.locator('[data-test="firstName"]');
    await firstNameField.fill("John");
    const lastNameField = page.locator('[data-test="lastName"]');
    await lastNameField.fill("Doe");
    const zipCodeField = page.locator('[data-test="postalCode"]');
    await zipCodeField.fill("12345");

    const continueBtn = page.locator('[data-test="continue"]');
    await continueBtn.click();

    // Verify on step 2
    await expect(page).toHaveURL(/checkout-step-two\.html/);

    // Verify items are displayed with prices
    const backpackItem = page.locator("text=Sauce Labs Backpack");
    await expect(backpackItem).toBeVisible();

    const bikeItem = page.locator("text=Sauce Labs Bike Light");
    await expect(bikeItem).toBeVisible();

    // Verify totals
    const subtotal = page.locator("text=Item total");
    await expect(subtotal).toBeVisible();

    const tax = page.locator("text=Tax");
    await expect(tax).toBeVisible();

    const total = page.locator('[data-test="total-label"]');
    await expect(total).toBeVisible();

    // Verify payment and shipping info
    const payment = page.locator("text=Payment Information");
    await expect(payment).toBeVisible();

    const shipping = page.locator("text=Shipping Information");
    await expect(shipping).toBeVisible();
  });
});
