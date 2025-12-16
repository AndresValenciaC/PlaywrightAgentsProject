# Page Object Model - Quick Reference Card

## 🚀 Quick Start

### Import

```typescript
import { LoginPage, InventoryPage, CartPage, CheckoutPage } from "../pages";
import { TEST_CREDENTIALS, PRODUCTS } from "../pages";
```

### Basic Flow

```typescript
// Login
const loginPage = new LoginPage(page);
await loginPage.loginAsStandardUser();

// Shop
const inventoryPage = new InventoryPage(page);
await inventoryPage.addBackpackToCart();

// Cart
const cartPage = new CartPage(page);
await cartPage.clickCheckout();

// Checkout
const checkoutPage = new CheckoutPage(page);
await checkoutPage.completeCheckout("John", "Doe", "12345");
```

---

## 📄 Page Objects

### LoginPage

```typescript
// Navigation
await loginPage.navigateToLoginPage();
await loginPage.verifyLoginPageLoaded();

// Login
await loginPage.login("username", "password");
await loginPage.loginAsStandardUser();
await loginPage.loginAsLockedOutUser();

// Errors
await loginPage.verifyErrorMessageDisplayed();
const error = await loginPage.getErrorMessage();
```

### InventoryPage

```typescript
// Navigation
await inventoryPage.navigateToInventoryPage();
await inventoryPage.verifyInventoryPageLoaded();

// Add to Cart
await inventoryPage.addProductToCart("product-name");
await inventoryPage.addBackpackToCart();
await inventoryPage.addAllProductsToCart();

// Remove from Cart
await inventoryPage.removeProductFromCart("product-name");

// Cart Info
const count = await inventoryPage.getCartBadgeCount();
await inventoryPage.goToCart();

// Sorting
await inventoryPage.sortProductsAtoZ();
await inventoryPage.sortProductsZtoA();
await inventoryPage.sortProductsLowToHigh();
await inventoryPage.sortProductsHighToLow();

// Details
await inventoryPage.clickProductDetails(0);
```

### CartPage

```typescript
// Navigation
await cartPage.navigateToCartPage();
await cartPage.verifyCartPageLoaded();

// Items
const count = await cartPage.getCartItemCount();
await cartPage.verifyCartItemPresent("Sauce Labs Backpack");
await cartPage.verifyCartItemNotPresent("Item Name");

// Remove
await cartPage.removeItemFromCart("product-name");
await cartPage.removeAllItemsFromCart();

// Checkout
await cartPage.clickCheckout();
await cartPage.clickContinueShopping();

// Pricing
const sub = await cartPage.getSubtotal();
const tax = await cartPage.getTax();
const total = await cartPage.getTotal();
```

### CheckoutPage

```typescript
// Step 1
await checkoutPage.navigateToCheckoutStep1();
await checkoutPage.verifyCheckoutStep1Loaded();
await checkoutPage.fillCheckoutInformation("John", "Doe", "12345");
await checkoutPage.clickContinueButton();
await checkoutPage.getErrorMessage();

// Step 2
await checkoutPage.navigateToCheckoutStep2();
await checkoutPage.verifyCheckoutStep2Loaded();
const total = await checkoutPage.getTotal();
await checkoutPage.clickFinishButton();

// Complete
await checkoutPage.navigateToCheckoutComplete();
await checkoutPage.verifyCheckoutComplete();
const message = await checkoutPage.getCompletionMessage();

// Full Flow
await checkoutPage.completeCheckout("John", "Doe", "12345");
```

---

## 📊 Test Data

### Credentials

```typescript
TEST_CREDENTIALS.standard; // standard_user
TEST_CREDENTIALS.lockedOut; // locked_out_user
TEST_CREDENTIALS.problem; // problem_user
TEST_CREDENTIALS.performanceGlitch;
TEST_CREDENTIALS.error;
TEST_CREDENTIALS.visual;
```

### Products

```typescript
PRODUCTS.backpack; // 'sauce-labs-backpack'
PRODUCTS.bikeLight; // 'sauce-labs-bike-light'
PRODUCTS.boltTShirt; // 'sauce-labs-bolt-t-shirt'
PRODUCTS.fleeceJacket; // 'sauce-labs-fleece-jacket'
PRODUCTS.onesie; // 'sauce-labs-onesie'
PRODUCTS.testAllThings; // 'test.allthethings()-t-shirt-(red)'

PRODUCT_NAMES.backpack; // 'Sauce Labs Backpack'
// ... etc
```

### Sorting

```typescript
SORT_OPTIONS.nameAZ; // 'az'
SORT_OPTIONS.nameZA; // 'za'
SORT_OPTIONS.priceLowHigh; // 'lohi'
SORT_OPTIONS.priceHighLow; // 'hilo'
```

### URLs

```typescript
URLS.base; // base URL
URLS.login; // login page
URLS.inventory; // products page
URLS.cart; // cart page
URLS.checkoutStep1; // checkout step 1
URLS.checkoutStep2; // checkout step 2
URLS.checkoutComplete; // order complete
```

---

## 🔧 BasePage Methods

```typescript
// Navigation
await page.goto();
await page.navigateTo("path");
await page.waitForURL(/pattern/);

// Interactions
await page.click(locator);
await page.fill(locator, "text");
const text = await page.getText(locator);
await page.hover(locator);

// Waiting
await page.waitForElementVisible(locator);
await page.waitForElementHidden(locator);
await page.waitForNetworkIdle();

// Verification
await page.verifyElementVisible(locator);
await page.verifyElementText(locator, "text");
await page.verifyElementContainsText(locator, "text");

// Utilities
const isVisible = await page.isElementVisible(locator);
const count = await page.getElementCount(locator);
const attr = await page.getAttribute(locator, "name");
```

---

## 📁 File Structure

```
pages/
├── BasePage.ts                 ← Base class
├── LoginPage.ts                ← Login interactions
├── InventoryPage.ts            ← Product page
├── CartPage.ts                 ← Shopping cart
├── CheckoutPage.ts             ← Checkout flow
├── testData.ts                 ← Test data/utilities
├── index.ts                    ← Central exports
└── locators/
    ├── LoginLocators.ts
    ├── InventoryLocators.ts
    ├── CartLocators.ts
    ├── CheckoutLocators.ts
    └── CommonLocators.ts
```

---

## 📝 Common Patterns

### Complete User Journey

```typescript
test("Complete purchase", async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  // Login
  await login.navigateToLoginPage();
  await login.loginAsStandardUser();

  // Shop
  await inventory.addBackpackToCart();
  await inventory.goToCart();

  // Checkout
  await checkout.completeCheckout("John", "Doe", "12345");
  await checkout.verifyCheckoutComplete();
});
```

### Error Testing

```typescript
test("Checkout validation", async ({ page }) => {
  const checkout = new CheckoutPage(page);

  await checkout.navigateToCheckoutStep1();
  await checkout.clickContinueButton();

  await checkout.verifyErrorMessageDisplayed();
  expect(await checkout.getErrorMessage()).toContain("required");
});
```

### Using Test Data

```typescript
test("Login attempts", async ({ page }) => {
  const login = new LoginPage(page);

  for (const [user, creds] of Object.entries(TEST_CREDENTIALS)) {
    await login.navigateToLoginPage();
    await login.login(creds.username, creds.password);
  }
});
```

---

## ✅ Do's and Don'ts

### ✅ DO

- Use page objects for all interactions
- Import from `../pages`
- Use `await` for async methods
- Name tests descriptively
- Group related tests with `test.describe()`

### ❌ DON'T

- Use `page.locator()` directly in tests
- Bypass page objects
- Forget to `await` promises
- Hardcode locators in test files
- Mix different page object patterns

---

## 🐛 Debugging Tips

### View Page State

```typescript
await page.screenshot({ path: "debug.png" });
```

### Check Element

```typescript
const element = page.locator('[data-test="element"]');
const isVisible = await element.isVisible();
console.log("Element visible:", isVisible);
```

### Get Element Text

```typescript
const text = await loginPage.getErrorMessage();
console.log("Error:", text);
```

---

## 📚 Resources

- **Main Documentation**: `pages/README.md`
- **Migration Guide**: `MIGRATION_GUIDE.md`
- **Examples**: `tests/pom-examples.spec.ts`
- **Summary**: `POM_IMPLEMENTATION_SUMMARY.md`

---

## 🎯 Key Takeaways

1. **Use page objects** - Don't use `page.locator()` directly
2. **One method per action** - Keep methods focused
3. **Centralize locators** - Update in one place
4. **Chain when appropriate** - Make code readable
5. **Use test data** - Avoid hardcoding values
6. **Verify expectations** - Use page object methods
7. **Keep it DRY** - Reuse methods across tests

---

**Version:** 1.0  
**Last Updated:** December 2024  
**Created for:** Sauce Demo Playwright Test Suite
