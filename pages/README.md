# Page Object Model (POM) Documentation

## Overview

This directory contains a complete Page Object Model implementation for the Sauce Demo Playwright test suite. The POM pattern provides a centralized, maintainable way to manage page elements and interactions, making tests more readable and maintainable.

## Directory Structure

```
pages/
├── BasePage.ts                 # Base class with common methods
├── LoginPage.ts                # Login page object
├── InventoryPage.ts            # Products/inventory page object
├── CartPage.ts                 # Shopping cart page object
├── CheckoutPage.ts             # Checkout process page object
├── index.ts                    # Central export file
└── locators/
    ├── LoginLocators.ts        # Login page locators
    ├── InventoryLocators.ts    # Inventory page locators
    ├── CartLocators.ts         # Cart page locators
    ├── CheckoutLocators.ts     # Checkout page locators
    └── CommonLocators.ts       # Shared/common locators
```

## File Descriptions

### BasePage.ts

The base class that all page objects inherit from. Provides common functionality:

**Key Methods:**

- Navigation: `goto()`, `navigateTo(path)`, `waitForURL(pattern)`
- Element Interactions: `click()`, `fill()`, `getText()`, `hover()`
- Waiting: `waitForElementVisible()`, `waitForElementHidden()`, `waitForNetworkIdle()`
- Verification: `verifyElementVisible()`, `verifyElementText()`, `verifyElementContainsText()`
- Utilities: `takeScreenshot()`, `getAttribute()`, `getElementCount()`

**Example Usage:**

```typescript
await basePage.goto();
await basePage.waitForNetworkIdle();
await basePage.click(someLocator);
```

### LoginPage.ts

Handles all login-related interactions and verifications.

**Key Methods:**

- `navigateToLoginPage()` - Navigate to login page
- `verifyLoginPageLoaded()` - Verify login page elements are visible
- `login(username, password)` - Perform login
- `loginAsStandardUser()` - Quick standard user login
- `loginAsLockedOutUser()` - Quick locked out user login
- `getErrorMessage()` - Get error message text
- `verifyErrorMessageDisplayed()` - Verify error is shown
- `clearAllFields()` - Clear all form fields

**Example Usage:**

```typescript
import { LoginPage } from "./pages";

const loginPage = new LoginPage(page);
await loginPage.navigateToLoginPage();
await loginPage.verifyLoginPageLoaded();
await loginPage.loginAsStandardUser();
```

### InventoryPage.ts

Manages inventory/products page interactions.

**Key Methods:**

- `navigateToInventoryPage()` - Navigate to products page
- `verifyInventoryPageLoaded()` - Verify page loaded
- `getProductCount()` - Get number of products
- `addProductToCart(productName)` - Add product by name
- `addBackpackToCart()` - Add specific product
- `addAllProductsToCart()` - Add all products
- `removeProductFromCart(productName)` - Remove product
- `getCartBadgeCount()` - Get cart badge number
- `sortProductsBy(option)` - Sort products (az, za, lohi, hilo)
- `clickProductDetails(index)` - View product details
- `openMenu()` - Open side menu

**Example Usage:**

```typescript
import { InventoryPage } from "./pages";

const inventoryPage = new InventoryPage(page);
await inventoryPage.navigateToInventoryPage();
await inventoryPage.addBackpackToCart();
await inventoryPage.sortProductsAtoZ();
const count = await inventoryPage.getProductCount();
```

### CartPage.ts

Handles shopping cart interactions.

**Key Methods:**

- `navigateToCartPage()` - Navigate to cart
- `verifyCartPageLoaded()` - Verify cart page
- `getCartItemCount()` - Get number of items in cart
- `getCartItemByName(name)` - Get specific cart item
- `verifyCartItemPresent(name)` - Verify item in cart
- `removeItemFromCart(productName)` - Remove item
- `removeAllItemsFromCart()` - Clear cart
- `clickContinueShopping()` - Continue shopping
- `clickCheckout()` - Go to checkout
- `getSubtotal()` / `getTax()` / `getTotal()` - Get prices
- `verifyCartIsEmpty()` - Verify empty cart

**Example Usage:**

```typescript
import { CartPage } from "./pages";

const cartPage = new CartPage(page);
await cartPage.navigateToCartPage();
const itemCount = await cartPage.getCartItemCount();
await cartPage.verifyCartItemPresent("Sauce Labs Backpack");
await cartPage.clickCheckout();
```

### CheckoutPage.ts

Manages the entire checkout process (Step 1, Step 2, Complete).

**Step 1 Methods:**

- `navigateToCheckoutStep1()` - Go to step 1
- `verifyCheckoutStep1Loaded()` - Verify step 1 page
- `fillCheckoutInformation(firstName, lastName, postalCode)` - Fill all fields
- `enterFirstName()` / `enterLastName()` / `enterPostalCode()` - Fill individual fields
- `clickContinueButton()` - Go to step 2
- `clickCancelButtonStep1()` - Cancel checkout
- `getErrorMessage()` - Get error text
- `verifyErrorMessageDisplayed()` - Verify error shown

**Step 2 Methods:**

- `navigateToCheckoutStep2()` - Go to step 2
- `verifyCheckoutStep2Loaded()` - Verify step 2 page
- `getOrderSummaryItemCount()` - Get items in summary
- `getSubtotal()` / `getTax()` / `getTotal()` - Get prices
- `clickFinishButton()` - Complete checkout
- `clickCancelButtonStep2()` - Cancel at step 2

**Complete Methods:**

- `navigateToCheckoutComplete()` - Go to complete page
- `verifyCheckoutComplete()` - Verify completion
- `getCompletionMessage()` - Get success message
- `clickBackHomeButton()` - Return to inventory

**Complete Flow:**

- `completeCheckout(firstName, lastName, postalCode)` - Complete entire checkout

**Example Usage:**

```typescript
import { CheckoutPage } from "./pages";

const checkoutPage = new CheckoutPage(page);
await checkoutPage.completeCheckout("John", "Doe", "12345");
await checkoutPage.verifyCheckoutComplete();
```

### Locators Folder

Contains organized locator constants for each page:

- **LoginLocators.ts** - Username, password, login button, error containers
- **InventoryLocators.ts** - Products, sort dropdown, add/remove buttons, cart
- **CartLocators.ts** - Cart items, checkout, pricing, summary
- **CheckoutLocators.ts** - Form fields, buttons, error messages, summary
- **CommonLocators.ts** - Header, menu, cart link, footer (shared across pages)

**Example Usage:**

```typescript
import { inventoryPageLocators } from "./pages/locators/InventoryLocators";

const addButton = page.locator(inventoryPageLocators.addToCartBackpack);
```

## Best Practices

### 1. Use Page Objects in Tests

Instead of:

```typescript
// ❌ Bad - Direct locator usage
await page.locator('[data-test="username"]').fill("standard_user");
await page.locator('[data-test="password"]').fill("secret_sauce");
await page.locator('[data-test="login-button"]').click();
```

Use:

```typescript
// ✅ Good - Page object
import { LoginPage } from "./pages";

const loginPage = new LoginPage(page);
await loginPage.loginAsStandardUser();
```

### 2. Centralize Locators

All locators are defined in the `locators/` folder, making updates easy:

```typescript
// If Sauce Demo changes the username field selector,
// update it in one place: LoginLocators.ts
export const loginPageLocators = {
  usernameField: '[data-test="username"]', // Update here
  // ...
};
```

### 3. Chain Methods for Readability

```typescript
// ✅ Clean and readable
const inventoryPage = new InventoryPage(page);
await inventoryPage
  .navigateToInventoryPage()
  .addBackpackToCart()
  .addBikeLightToCart()
  .goToCart();
```

### 4. Use Specific Methods Over Generic Ones

```typescript
// ❌ Generic - Less maintainable
await inventoryPage.click(
  inventoryPage.page.locator('[data-test="add-to-cart-sauce-labs-backpack"]')
);

// ✅ Specific - More maintainable
await inventoryPage.addBackpackToCart();
```

### 5. Combine with Fixtures

```typescript
import { test, expect } from "@playwright/test";
import { LoginPage, InventoryPage, CartPage, CheckoutPage } from "./pages";

test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLoginPage();
  await loginPage.loginAsStandardUser();
});
```

## Example: Complete Test Using POM

```typescript
import { test, expect } from "@playwright/test";
import { LoginPage, InventoryPage, CartPage, CheckoutPage } from "./pages";

test.describe("Complete Purchase Flow", () => {
  test("User can complete a purchase", async ({ page }) => {
    // Login
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.loginAsStandardUser();

    // Shop
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.verifyInventoryPageLoaded();
    await inventoryPage.addBackpackToCart();
    await inventoryPage.addBikeLightToCart();

    // Cart
    const cartPage = new CartPage(page);
    await inventoryPage.goToCart();
    await cartPage.verifyCartPageLoaded();
    expect(await cartPage.getCartItemCount()).toBeGreaterThan(0);

    // Checkout
    const checkoutPage = new CheckoutPage(page);
    await cartPage.clickCheckout();
    await checkoutPage.completeCheckout("John", "Doe", "12345");
    await checkoutPage.verifyCheckoutComplete();
  });
});
```

## Extending the POM

To add new page objects:

1. **Create a new locators file** in `pages/locators/`:

   ```typescript
   export const myPageLocators = {
     // Add locators here
   };
   ```

2. **Create a new page class**:

   ```typescript
   import { BasePage } from "./BasePage";
   import { myPageLocators } from "./locators/MyPageLocators";

   export class MyPage extends BasePage {
     readonly myElement: Locator;

     constructor(page: Page) {
       super(page);
       this.myElement = this.page.locator(myPageLocators.myElement);
     }

     async myMethod(): Promise<void> {
       // Implementation
     }
   }
   ```

3. **Export from index.ts**:
   ```typescript
   export { MyPage } from "./MyPage";
   export { myPageLocators } from "./locators/MyPageLocators";
   ```

## Playwright Locator Strategies

The POM uses Playwright's recommended locator strategies:

- **data-test attributes**: `[data-test="username"]` - Preferred for test automation
- **Role-based**: `getByRole('button', { name: 'Login' })`
- **Text matching**: `text=Products` or `getByText('Products')`
- **Class selectors**: `[class*="inventory_item"]` - For less critical elements
- **CSS selectors**: Specific child selectors to avoid false matches

## Maintenance Notes

- Update locators in `locators/` folder when Sauce Demo UI changes
- Add new methods to page objects as new features are tested
- Keep methods focused and single-purpose
- Use descriptive method names that reflect user actions
- Add JSDoc comments for complex methods
- Use TypeScript types for better IDE support
