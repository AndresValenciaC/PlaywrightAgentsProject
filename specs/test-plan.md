# Sauce Demo E-Commerce Application Test Plan

## Application Overview

The Sauce Demo application is a sample e-commerce platform built to practice test automation. It includes features for user authentication, product browsing, shopping cart management, checkout process, and account management. The application provides multiple user profiles with different behaviors (standard user, locked-out user, problem user, performance glitch user, error user, visual user) for comprehensive testing. All test scenarios assume a fresh state with no pre-existing cart items or session data. Every thing has to be well documented and have the best practices for playwright.

## Test Scenarios

### 1. Login Functionality

**Seed:** `tests/seed.spec.ts`

#### 1.1. Valid Login with Standard User

**File:** `tests/login/valid-login.spec.ts`

**Steps:**

1. Navigate to https://www.saucedemo.com/
2. Verify login page is displayed with username and password input fields
3. Enter 'standard_user' in the username field
4. Enter 'secret_sauce' in the password field
5. Click the Login button
6. Wait for the inventory page to load

**Expected Results:**

- User is successfully authenticated
- Inventory page is displayed with product list
- URL changes to https://www.saucedemo.com/inventory.html
- Navigation header shows Swag Labs logo and menu

#### 1.2. Invalid Login with Wrong Password

**File:** `tests/login/invalid-password.spec.ts`

**Steps:**

1. Navigate to https://www.saucedemo.com/
2. Enter 'standard_user' in the username field
3. Enter 'wrong_password' in the password field
4. Click the Login button
5. Observe the error message displayed

**Expected Results:**

- Login fails and user remains on login page
- Error message is displayed indicating authentication failure
- Password field is cleared
- URL remains https://www.saucedemo.com/

#### 1.3. Invalid Login with Non-existent Username

**File:** `tests/login/invalid-username.spec.ts`

**Steps:**

1. Navigate to https://www.saucedemo.com/
2. Enter 'nonexistent_user' in the username field
3. Enter 'secret_sauce' in the password field
4. Click the Login button
5. Observe the error message displayed

**Expected Results:**

- Login fails and user remains on login page
- Error message indicates invalid username or authentication failure
- Password field is cleared
- URL remains on login page

#### 1.4. Login with Locked Out User

**File:** `tests/login/locked-out-user.spec.ts`

**Steps:**

1. Navigate to https://www.saucedemo.com/
2. Enter 'locked_out_user' in the username field
3. Enter 'secret_sauce' in the password field
4. Click the Login button
5. Observe the error message displayed

**Expected Results:**

- Login fails
- User receives a specific error message indicating account is locked
- User remains on login page
- URL does not change

#### 1.5. Login with Empty Credentials

**File:** `tests/login/empty-credentials.spec.ts`

**Steps:**

1. Navigate to https://www.saucedemo.com/
2. Leave both username and password fields empty
3. Click the Login button

**Expected Results:**

- Login fails
- Error message is displayed indicating required fields are missing
- User remains on login page

#### 1.6. Login with Only Username

**File:** `tests/login/missing-password.spec.ts`

**Steps:**

1. Navigate to https://www.saucedemo.com/
2. Enter 'standard_user' in the username field
3. Leave password field empty
4. Click the Login button

**Expected Results:**

- Login fails
- Error message indicates password is required
- User remains on login page

#### 1.7. Login with Only Password

**File:** `tests/login/missing-username.spec.ts`

**Steps:**

1. Navigate to https://www.saucedemo.com/
2. Leave username field empty
3. Enter 'secret_sauce' in the password field
4. Click the Login button

**Expected Results:**

- Login fails
- Error message indicates username is required
- User remains on login page

#### 1.8. Login with Different User Types

**File:** `tests/login/different-user-types.spec.ts`

**Steps:**

1. Navigate to https://www.saucedemo.com/
2. Test login with 'problem_user' and 'secret_sauce'
3. Verify successful login to inventory page
4. Logout and test with 'performance_glitch_user' and 'secret_sauce'
5. Verify successful login
6. Logout and test with 'error_user' and 'secret_sauce'
7. Verify successful login
8. Logout and test with 'visual_user' and 'secret_sauce'
9. Verify successful login

**Expected Results:**

- All user types successfully authenticate with correct password
- All users can access inventory page
- URL changes to inventory.html for each login
- Each user can logout successfully

#### 1.9. Case Sensitivity of Login Credentials

**File:** `tests/login/case-sensitivity.spec.ts`

**Steps:**

1. Navigate to https://www.saucedemo.com/
2. Enter 'STANDARD_USER' (uppercase) in username field
3. Enter 'secret_sauce' in password field
4. Click Login button
5. Navigate back to login page
6. Enter 'standard_user' in username field
7. Enter 'SECRET_SAUCE' (uppercase) in password field
8. Click Login button

**Expected Results:**

- Uppercase username should fail login
- Uppercase password should fail login
- System should be case-sensitive for credentials

#### 1.10. SQL Injection Attempt in Login

**File:** `tests/login/sql-injection-attempt.spec.ts`

**Steps:**

1. Navigate to https://www.saucedemo.com/
2. Enter "' OR '1'='1" in username field
3. Enter "' OR '1'='1" in password field
4. Click Login button
5. Observe response

**Expected Results:**

- Login fails safely without executing any injected SQL
- Error message is displayed normally
- Application remains secure and stable
- No sensitive data is exposed

#### 1.11. Login with Whitespace in Credentials

**File:** `tests/login/whitespace-credentials.spec.ts`

**Steps:**

1. Navigate to https://www.saucedemo.com/
2. Enter ' standard_user ' (with leading/trailing spaces) in username
3. Enter 'secret_sauce' in password
4. Click Login button
5. Navigate back and test with username 'standard_user'
6. Enter ' secret_sauce ' (with leading/trailing spaces) in password
7. Click Login button

**Expected Results:**

- Login with whitespace in username should fail
- Login with whitespace in password should fail
- Application should not auto-trim whitespace

### 2. Product Browsing and Filtering

**Seed:** `tests/seed.spec.ts`

#### 2.1. View All Products on Inventory Page

**File:** `tests/products/view-all-products.spec.ts`

**Steps:**

1. Login with valid credentials (standard_user / secret_sauce)
2. Verify inventory page loads successfully
3. Verify all 6 products are displayed
4. Check each product has image, name, description, and price
5. Verify all products are interactive

**Expected Results:**

- All 6 products are visible on the page
- Each product displays correctly with image and description
- Each product has an 'Add to cart' button

#### 2.2. Sort Products by Name A to Z

**File:** `tests/products/sort-name-a-to-z.spec.ts`

**Steps:**

1. Login with valid credentials
2. Verify sort dropdown is visible with 'Name (A to Z)' as default
3. Verify products are displayed in alphabetical order A to Z
4. Note the order of products

**Expected Results:**

- Default sort is 'Name (A to Z)'
- Products are display in correct order
- Sort option is clearly labeled

#### 2.3. Sort Products by Name Z to A

**File:** `tests/products/sort-name-z-to-a.spec.ts`

**Steps:**

1. Login with valid credentials
2. Click on the sort dropdown
3. Select 'Name (Z to A)' option
4. Wait for products to reorder
5. Verify products are in reverse alphabetical order

**Expected Results:**

- Sort option changes to 'Name (Z to A)'
- Products are displayed in reverse alphabetical order

#### 2.4. Sort Products by Price Low to High

**File:** `tests/products/sort-price-low-to-high.spec.ts`

**Steps:**

1. Login with valid credentials
2. Click on the sort dropdown
3. Select 'Price (low to high)' option
4. Wait for products to reorder
5. Verify products are sorted by price in ascending order

**Expected Results:**

- Products are sorted by price from lowest to highest

#### 2.5. Sort Products by Price High to Low

**File:** `tests/products/sort-price-high-to-low.spec.ts`

**Steps:**

1. Login with valid credentials
2. Click on the sort dropdown
3. Select 'Price (high to low)' option
4. Wait for products to reorder
5. Verify products are sorted by price in descending order

**Expected Results:**

- Products are sorted by price from highest to lowest

#### 2.6. View Product Details

**File:** `tests/products/view-product-details.spec.ts`

**Steps:**

1. Login with valid credentials
2. Click on a product image or name to view details
3. Verify product details page loads
4. Verify product image, name, description, and price are displayed
5. Verify 'Add to cart' button is present
6. Verify 'Back to products' button is present

**Expected Results:**

- Product details page displays correctly
- Full product information is visible
- Navigation back to products is available
- Product can be added to cart from details page

#### 2.7. Navigate Back from Product Details

**File:** `tests/products/navigate-back-from-details.spec.ts`

**Steps:**

1. Login with valid credentials
2. Click on any product to view details
3. Click 'Back to products' button
4. Verify return to inventory page

**Expected Results:**

- User returns to inventory page successfully
- Product list is displayed again
- URL changes back to inventory.html
- Sort order is maintained

### 3. Add to Cart Functionality

**Seed:** `tests/seed.spec.ts`

#### 3.1. Add Single Item to Cart

**File:** `tests/cart/add-single-item.spec.ts`

**Steps:**

1. Login with valid credentials
2. Click 'Add to cart' button for Sauce Labs Backpack
3. Verify button changes to 'Remove'
4. Verify cart badge appears showing '1' item
5. Click on cart icon
6. Verify cart page displays the added item

**Expected Results:**

- Item is successfully added to cart
- Add to cart button changes to Remove button
- Cart badge appears in header showing item count
- Cart page displays the correct item with quantity 1

#### 3.2. Add Multiple Different Items to Cart

**File:** `tests/cart/add-multiple-items.spec.ts`

**Steps:**

1. Login with valid credentials
2. Add 'Sauce Labs Backpack' to cart
3. Add 'Sauce Labs Bike Light' to cart
4. Add 'Sauce Labs Bolt T-Shirt' to cart
5. Verify cart badge shows '3'
6. Navigate to cart page
7. Verify all 3 items are displayed in cart

**Expected Results:**

- All items are successfully added to cart
- Cart badge displays correct count of 3 items
- Cart page shows all 3 different items
- Each item shows quantity of 1

#### 3.3. Add All Available Items to Cart

**File:** `tests/cart/add-all-items.spec.ts`

**Steps:**

1. Login with valid credentials
2. Add all 6 available products to cart
3. Verify cart badge shows '6'
4. Navigate to cart
5. Verify all 6 items are in cart
6. Verify total items count matches

**Expected Results:**

- All 6 products can be added to cart
- Cart badge displays 6
- Cart page shows all 6 items
- No items are missing or duplicated

#### 3.4. Add Item from Product Details Page

**File:** `tests/cart/add-from-details.spec.ts`

**Steps:**

1. Login with valid credentials
2. Click on a product to view details
3. Click 'Add to cart' button on details page
4. Verify button changes to 'Remove'
5. Verify cart badge updates
6. Navigate back to products
7. Verify Add to cart button still shows as Remove

**Expected Results:**

- Item can be added from product details page
- Cart updates correctly
- Item state persists across navigation

#### 3.5. Add Item Multiple Times

**File:** `tests/cart/add-same-item-multiple-times.spec.ts`

**Steps:**

1. Login with valid credentials
2. Click 'Add to cart' for Sauce Labs Backpack once
3. Verify cart shows 1 item
4. Click 'Add to cart' again
5. Observe cart behavior
6. Navigate to cart
7. Verify if quantity increases or separate items are added

**Expected Results:**

- Application handles multiple add attempts for same item
- Cart behavior is consistent (either increases quantity or prevents duplicates)
- Cart badge reflects correct item count

#### 3.6. Verify Add to Cart Button State Changes

**File:** `tests/cart/button-state-changes.spec.ts`

**Steps:**

1. Login with valid credentials
2. Observe initial state of 'Add to cart' buttons for all products
3. Click 'Add to cart' for first product
4. Verify button changes to 'Remove'
5. Verify other products still show 'Add to cart'
6. Click 'Add to cart' for another product
7. Verify its button also changes to 'Remove'

**Expected Results:**

- Add to cart buttons change to Remove buttons when clicked
- Only added items show Remove button
- Unadded items continue showing Add to cart button
- Button state is persisted across page navigation

### 4. Remove from Cart Functionality

**Seed:** `tests/seed.spec.ts`

#### 4.1. Remove Single Item from Inventory Page

**File:** `tests/cart/remove-from-inventory.spec.ts`

**Steps:**

1. Login with valid credentials
2. Add 'Sauce Labs Backpack' to cart
3. Verify cart badge shows '1'
4. Click 'Remove' button for the item
5. Verify button changes back to 'Add to cart'
6. Verify cart badge disappears or shows '0'

**Expected Results:**

- Item is successfully removed from cart
- Remove button changes back to Add to cart button
- Cart badge is cleared or shows 0
- Item is no longer in cart

#### 4.2. Remove Item from Cart Page

**File:** `tests/cart/remove-from-cart-page.spec.ts`

**Steps:**

1. Login with valid credentials
2. Add multiple items to cart
3. Navigate to cart page
4. Click 'Remove' button for one item
5. Verify item is removed from cart list
6. Verify cart badge updates
7. Go back to inventory
8. Verify removed item shows 'Add to cart' button again

**Expected Results:**

- Item is successfully removed from cart page
- Cart list updates immediately
- Cart badge decreases by 1
- Inventory page reflects the removal

#### 4.3. Remove All Items from Cart

**File:** `tests/cart/remove-all-items.spec.ts`

**Steps:**

1. Login with valid credentials
2. Add all 6 products to cart
3. Navigate to cart page
4. Click 'Remove' for each item in cart
5. Verify cart becomes empty after removing all items
6. Verify cart badge disappears

**Expected Results:**

- All items can be removed from cart
- Cart page shows empty state when all items removed
- Cart badge is cleared
- User can see Continue Shopping button to return to products

#### 4.4. Remove Item and Verify Cart Count

**File:** `tests/cart/remove-and-verify-count.spec.ts`

**Steps:**

1. Login with valid credentials
2. Add 3 items to cart (note: Backpack, Bike Light, T-Shirt)
3. Verify cart badge shows '3'
4. Remove 1 item from inventory page
5. Verify cart badge shows '2'
6. Add the item back
7. Verify cart badge shows '3' again

**Expected Results:**

- Cart count decreases when item is removed
- Cart count increases when item is re-added
- Cart badge always reflects accurate count

### 5. Checkout Process

**Seed:** `tests/seed.spec.ts`

#### 5.1. Complete Checkout with Valid Information

**File:** `tests/checkout/complete-checkout-valid.spec.ts`

**Steps:**

1. Login with valid credentials
2. Add 1-2 items to cart
3. Navigate to cart
4. Click 'Checkout' button
5. Verify Checkout Step 1 (Your Information) page loads
6. Enter first name: 'John'
7. Enter last name: 'Doe'
8. Enter zip code: '12345'
9. Click 'Continue' button
10. Verify Checkout Step 2 (Overview) page loads
11. Verify items, prices, and totals are displayed
12. Verify payment and shipping information is shown
13. Click 'Finish' button
14. Verify order completion page shows success message

**Expected Results:**

- Checkout progresses through all 3 steps successfully
- Order confirmation page displays with thank you message
- URL changes to checkout-complete.html
- Cart badge is cleared after successful order
- All entered information persists through checkout steps

#### 5.2. Checkout Step 1 - Missing First Name

**File:** `tests/checkout/missing-first-name.spec.ts`

**Steps:**

1. Login with valid credentials
2. Add item to cart and proceed to checkout
3. Leave first name field empty
4. Enter last name: 'Doe'
5. Enter zip code: '12345'
6. Click 'Continue' button
7. Observe error or validation message

**Expected Results:**

- User cannot proceed to next step without first name
- Error message indicates first name is required
- User remains on Checkout Step 1 page

#### 5.3. Checkout Step 1 - Missing Last Name

**File:** `tests/checkout/missing-last-name.spec.ts`

**Steps:**

1. Login with valid credentials
2. Add item to cart and proceed to checkout
3. Enter first name: 'John'
4. Leave last name field empty
5. Enter zip code: '12345'
6. Click 'Continue' button
7. Observe error or validation message

**Expected Results:**

- User cannot proceed without last name
- Error message indicates last name is required
- User remains on Checkout Step 1

#### 5.4. Checkout Step 1 - Missing Zip Code

**File:** `tests/checkout/missing-zip-code.spec.ts`

**Steps:**

1. Login with valid credentials
2. Add item to cart and proceed to checkout
3. Enter first name: 'John'
4. Enter last name: 'Doe'
5. Leave zip code field empty
6. Click 'Continue' button
7. Observe error or validation message

**Expected Results:**

- User cannot proceed without zip code
- Error message indicates zip code is required
- User remains on Checkout Step 1

#### 5.5. Checkout Step 1 - All Fields Empty

**File:** `tests/checkout/all-fields-empty.spec.ts`

**Steps:**

1. Login with valid credentials
2. Add item to cart and proceed to checkout
3. Leave all fields (first name, last name, zip code) empty
4. Click 'Continue' button
5. Observe validation response

**Expected Results:**

- Checkout does not proceed
- Error message indicates which fields are required
- User remains on Checkout Step 1

#### 5.6. Cancel Checkout from Step 1

**File:** `tests/checkout/cancel-from-step-1.spec.ts`

**Steps:**

1. Login with valid credentials
2. Add items to cart
3. Navigate to cart and click Checkout
4. Verify on Checkout Step 1
5. Click 'Cancel' button
6. Observe navigation

**Expected Results:**

- User is returned to cart page
- Items remain in cart
- Cart badge still shows item count

#### 5.7. Cancel Checkout from Step 2

**File:** `tests/checkout/cancel-from-step-2.spec.ts`

**Steps:**

1. Login with valid credentials
2. Add items to cart
3. Proceed through Checkout Step 1 with valid info
4. Verify on Checkout Step 2 (Overview)
5. Click 'Cancel' button
6. Observe navigation

**Expected Results:**

- User is returned to cart page
- Items remain in cart with correct quantities
- Previously entered checkout information is not saved

#### 5.8. Verify Order Summary on Step 2

**File:** `tests/checkout/verify-order-summary.spec.ts`

**Steps:**

1. Login with valid credentials
2. Add items: Backpack ($29.99) and Bike Light ($9.99) to cart
3. Proceed through Checkout Step 1
4. Verify on Checkout Step 2
5. Verify item list shows both items with correct prices
6. Verify subtotal calculation: $39.98
7. Verify tax is calculated
8. Verify total includes tax

**Expected Results:**

- Order summary displays correct items and quantities
- Prices are accurate
- Subtotal calculation is correct
- Tax calculation is applied
- Final total is accurate
- Payment information is displayed (SauceCard #31337)
- Shipping information is displayed

#### 5.9. Checkout with Special Characters in Name

**File:** `tests/checkout/special-characters-name.spec.ts`

**Steps:**

1. Login with valid credentials
2. Add items to cart and proceed to checkout
3. Enter first name: 'Jo@#$n'
4. Enter last name: 'D-o_e'
5. Enter zip code: '12345'
6. Click 'Continue' button
7. Verify behavior

**Expected Results:**

- Application either accepts special characters or shows validation error
- Application handles input gracefully
- No security vulnerabilities are exposed

#### 5.10. Checkout with Numeric Zip Code Validation

**File:** `tests/checkout/zip-code-validation.spec.ts`

**Steps:**

1. Login with valid credentials
2. Add items to cart and proceed to checkout
3. Enter first name: 'John'
4. Enter last name: 'Doe'
5. Enter zip code: 'ABCDE' (non-numeric)
6. Click 'Continue' button
7. Verify if accepted or rejected

**Expected Results:**

- Application validates zip code format
- Non-numeric input is either rejected or accepted based on requirements
- Validation is consistent

### 6. Logout Functionality

**Seed:** `tests/seed.spec.ts`

#### 6.1. Logout from Inventory Page

**File:** `tests/account/logout-from-inventory.spec.ts`

**Steps:**

1. Login with valid credentials
2. Verify on inventory page
3. Click menu button (hamburger icon)
4. Click 'Logout' option
5. Observe navigation

**Expected Results:**

- User is logged out successfully
- URL changes to login page (https://www.saucedemo.com/)
- Session is cleared
- User cannot access inventory without logging in again

#### 6.2. Logout from Cart Page

**File:** `tests/account/logout-from-cart.spec.ts`

**Steps:**

1. Login with valid credentials
2. Add items to cart
3. Navigate to cart page
4. Click menu button
5. Click 'Logout'
6. Observe response

**Expected Results:**

- User is logged out from cart page
- URL changes to login page
- Cart is cleared (items not persisted after logout)
- User is returned to login page

#### 6.3. Logout from Checkout Page

**File:** `tests/account/logout-from-checkout.spec.ts`

**Steps:**

1. Login with valid credentials
2. Add items to cart
3. Proceed to checkout page
4. Click menu button
5. Click 'Logout'
6. Verify logout completes

**Expected Results:**

- User is logged out successfully from checkout
- Session is terminated
- User is returned to login page
- Cannot access checkout page without logging in again

#### 6.4. Logout and Login Again

**File:** `tests/account/logout-login-again.spec.ts`

**Steps:**

1. Login with valid credentials (standard_user)
2. Add items to cart
3. Click menu and logout
4. Verify on login page
5. Login again with same credentials
6. Verify access to inventory
7. Verify cart is empty (fresh session)

**Expected Results:**

- User can logout and login again successfully
- Second login provides fresh session
- Previous cart data is not retained after logout
- User can perform new actions in new session

#### 6.5. Logout with Different User

**File:** `tests/account/logout-different-user.spec.ts`

**Steps:**

1. Login with 'standard_user'
2. Logout
3. Login with 'problem_user'
4. Verify logged in as different user
5. Logout
6. Login with 'performance_glitch_user'
7. Verify logged in as different user

**Expected Results:**

- Each logout completely clears previous user session
- New user can login after another user logs out
- No session overlap or data mixing between users

#### 6.6. Menu - Reset App State

**File:** `tests/account/reset-app-state.spec.ts`

**Steps:**

1. Login with valid credentials
2. Add multiple items to cart
3. Click menu button
4. Click 'Reset App State' option
5. Observe cart and page state

**Expected Results:**

- Cart is emptied
- Cart badge disappears
- All items show 'Add to cart' button again
- User remains logged in
- User can continue shopping

#### 6.7. Menu - All Items Navigation

**File:** `tests/account/menu-all-items.spec.ts`

**Steps:**

1. Login with valid credentials
2. Navigate to any product details page
3. Click menu button
4. Click 'All Items' option
5. Verify navigation

**Expected Results:**

- User is taken to inventory page
- All products are displayed
- Previous view is cleared

#### 6.8. Menu - About Link

**File:** `tests/account/menu-about-link.spec.ts`

**Steps:**

1. Login with valid credentials
2. Click menu button
3. Click 'About' link
4. Verify link behavior

**Expected Results:**

- About link opens Sauce Labs website (external link)
- New tab or window opens for external link
- User session remains active if returning

### 7. Navigation Testing

**Seed:** `tests/seed.spec.ts`

#### 7.1. Direct URL Navigation to Inventory

**File:** `tests/navigation/direct-url-inventory.spec.ts`

**Steps:**

1. Navigate directly to https://www.saucedemo.com/inventory.html without logging in
2. Observe what happens

**Expected Results:**

- User is redirected to login page
- Cannot access inventory without authentication
- Security is maintained

#### 7.2. Direct URL Navigation to Cart

**File:** `tests/navigation/direct-url-cart.spec.ts`

**Steps:**

1. Navigate directly to https://www.saucedemo.com/cart.html without logging in
2. Observe response

**Expected Results:**

- User is redirected to login page
- Cart page is protected
- Authentication is required

#### 7.3. Direct URL Navigation to Checkout

**File:** `tests/navigation/direct-url-checkout.spec.ts`

**Steps:**

1. Navigate directly to https://www.saucedemo.com/checkout-step-one.html without logging in
2. Observe navigation

**Expected Results:**

- User is redirected to login page
- Checkout is protected
- Authentication required

#### 7.4. Back Button Navigation

**File:** `tests/navigation/back-button.spec.ts`

**Steps:**

1. Login with valid credentials
2. Navigate through multiple pages: Inventory -> Product Details -> Cart -> Checkout Step 1
3. Use browser back button
4. Verify each back navigation works correctly

**Expected Results:**

- Browser back button works correctly
- Navigation history is preserved
- User returns to previous page with correct state
- Cart items are maintained during back navigation

#### 7.5. Continue Shopping from Cart

**File:** `tests/navigation/continue-shopping.spec.ts`

**Steps:**

1. Login with valid credentials
2. Add items to cart
3. Navigate to cart
4. Click 'Continue Shopping' button
5. Verify return to inventory

**Expected Results:**

- User returns to inventory page
- Cart items are retained
- Cart badge still shows item count
- Can continue adding items

#### 7.6. Back to Products from Product Details

**File:** `tests/navigation/back-from-details.spec.ts`

**Steps:**

1. Login with valid credentials
2. Click on product details
3. Click 'Back to products' button
4. Verify return to inventory
5. Click on different product
6. Click 'Back to products' button again

**Expected Results:**

- User can navigate back from details page
- Cart items are maintained
- Can view different products
- Navigation is consistent

### 8. Error Handling and Edge Cases

**Seed:** `tests/seed.spec.ts`

#### 8.1. Login with Error User Account

**File:** `tests/error-handling/error-user-login.spec.ts`

**Steps:**

1. Navigate to login page
2. Login with 'error_user' and 'secret_sauce'
3. Verify login succeeds
4. Navigate through inventory page
5. Add items to cart
6. Note any unexpected behavior or errors

**Expected Results:**

- Error user account logs in successfully
- Application displays HTTP 500 errors for some API calls
- Despite errors, application remains usable
- Cart functionality may show inconsistencies
- User can complete basic flows with caveats

#### 8.2. Login with Performance Glitch User

**File:** `tests/error-handling/performance-user-login.spec.ts`

**Steps:**

1. Login with 'performance_glitch_user' and 'secret_sauce'
2. Verify login succeeds
3. Measure page load times on inventory page
4. Note any delays or performance issues
5. Add items to cart and measure response times

**Expected Results:**

- Performance glitch user logs in successfully
- Page loads are slower than standard user
- Inventory page takes longer to load
- Cart operations may be slower
- Application eventually responds but with delays

#### 8.3. Login with Problem User Account

**File:** `tests/error-handling/problem-user-login.spec.ts`

**Steps:**

1. Login with 'problem_user' and 'secret_sauce'
2. Verify login succeeds
3. Observe product rendering
4. Add items to cart
5. Proceed to checkout
6. Note any display or functional issues

**Expected Results:**

- Problem user account logs in successfully
- Products may display with visual issues
- Prices may show incorrectly
- Images may have issues
- Checkout may display incorrectly despite functionality

#### 8.4. Login with Visual User Account

**File:** `tests/error-handling/visual-user-login.spec.ts`

**Steps:**

1. Login with 'visual_user' and 'secret_sauce'
2. Verify login succeeds
3. Compare visual rendering to standard user
4. Note differences in appearance

**Expected Results:**

- Visual user logs in successfully
- Visual differences exist compared to standard user
- May have CSS issues or different layouts
- Functional flow remains correct despite visual issues

#### 8.5. Network Request Failure Handling

**File:** `tests/error-handling/network-failure.spec.ts`

**Steps:**

1. Login with valid credentials
2. Simulate network issues (throttle connection)
3. Add items to cart
4. Navigate between pages during network issues
5. Observe error handling

**Expected Results:**

- Application handles network failures gracefully
- Error messages are displayed when appropriate
- Application does not crash
- User can retry actions

#### 8.6. Checkout with Extreme Values

**File:** `tests/error-handling/extreme-checkout-values.spec.ts`

**Steps:**

1. Login with valid credentials
2. Add items to cart
3. Proceed to checkout
4. Test edge cases:
5. - Very long first name (100+ characters)
6. - Very long last name
7. - Maximum valid zip code
8. - Minimum valid zip code
9. Click Continue to test each case

**Expected Results:**

- Application validates or accepts long inputs appropriately
- No crashes or unexpected behavior
- Validation rules are consistent
- Database can handle edge case values

#### 8.7. Empty Cart Checkout Prevention

**File:** `tests/error-handling/empty-cart-checkout.spec.ts`

**Steps:**

1. Login with valid credentials
2. Do NOT add any items to cart
3. Try to navigate directly to checkout URL
4. Observe response

**Expected Results:**

- User cannot checkout with empty cart
- Either redirected to inventory or shown error message
- Checkout prevents invalid transactions

#### 8.8. Session Timeout Handling

**File:** `tests/error-handling/session-timeout.spec.ts`

**Steps:**

1. Login with valid credentials
2. Add items to cart
3. Wait for extended period (if applicable)
4. Try to perform action
5. Observe session handling

**Expected Results:**

- Application either maintains session or properly handles timeout
- If timeout occurs, user is redirected to login
- Cart data is handled appropriately after timeout

### 9. Performance Testing

**Seed:** `tests/seed.spec.ts`

#### 9.1. Inventory Page Load Performance

**File:** `tests/performance/inventory-load-time.spec.ts`

**Steps:**

1. Login with valid credentials
2. Measure time to fully load inventory page
3. Verify all 6 products are displayed
4. Measure page rendering time
5. Repeat test 5 times to get average

**Expected Results:**

- Inventory page loads within acceptable time (< 3 seconds target)
- All products render properly
- Consistent load times across multiple tests
- No visual jank or reflows during rendering

#### 9.2. Add to Cart Response Time

**File:** `tests/performance/add-to-cart-response.spec.ts`

**Steps:**

1. Login with valid credentials
2. Measure time from clicking 'Add to cart' to button state change
3. Add 6 items one by one
4. Measure response time for each addition
5. Record average response time

**Expected Results:**

- Add to cart responds within acceptable time (< 1 second target)
- Button state changes immediately
- Cart badge updates promptly
- No delay in UI updates

#### 9.3. Cart Page Load Performance

**File:** `tests/performance/cart-page-load.spec.ts`

**Steps:**

1. Login with valid credentials
2. Add 6 items to cart
3. Measure time to load cart page
4. Verify all items display
5. Measure rendering performance

**Expected Results:**

- Cart page loads within acceptable time
- All items display properly with quantities and prices
- Totals calculate correctly
- No performance issues with full cart

#### 9.4. Checkout Flow Performance

**File:** `tests/performance/checkout-performance.spec.ts`

**Steps:**

1. Login with valid credentials
2. Add items to cart
3. Measure time to complete entire checkout process
4. Record time for each step: Step 1, Step 2, Completion
5. Repeat 3 times for average

**Expected Results:**

- Checkout Step 1 loads and responds quickly
- Checkout Step 2 displays summary and totals correctly
- Completion page loads promptly
- Overall checkout time is reasonable

#### 9.5. Product Sorting Performance

**File:** `tests/performance/sorting-performance.spec.ts`

**Steps:**

1. Login with valid credentials
2. Measure time to sort by Name A-Z
3. Measure time to sort by Price Low-High
4. Measure time to sort by Price High-Low
5. Measure time to return to Name A-Z
6. Record each sort operation time

**Expected Results:**

- Sort operations complete within reasonable time
- Products reorder correctly
- No lag or delay in sorting
- Consistent performance across all sort options

#### 9.6. Filter/Search Performance (if applicable)

**File:** `tests/performance/search-performance.spec.ts`

**Steps:**

1. Login with valid credentials
2. Identify if search/filter functionality exists
3. If exists, test search for product terms
4. Measure search response time
5. Test multiple searches

**Expected Results:**

- Search responds within acceptable time
- Correct results are displayed
- No performance degradation

#### 9.7. Concurrent User Simulation

**File:** `tests/performance/concurrent-users.spec.ts`

**Steps:**

1. Simulate multiple users logging in simultaneously (if applicable)
2. Each user performs add to cart action
3. Each user proceeds to checkout
4. Monitor performance metrics

**Expected Results:**

- Application handles concurrent load
- No errors under concurrent access
- Response times remain acceptable
- Data consistency maintained

#### 9.8. Large Cart Performance

**File:** `tests/performance/large-cart.spec.ts`

**Steps:**

1. Login with valid credentials
2. Add all available items to cart
3. Measure cart page load time with full inventory
4. Test checkout with maximum items
5. Verify calculations are correct with max items

**Expected Results:**

- Cart handles maximum items without slowdown
- Calculations remain accurate
- UI remains responsive
- No loss of data with large cart

### 10. Data Validation and Security

**Seed:** `tests/seed.spec.ts`

#### 10.1. XSS Prevention in Product Data

**File:** `tests/security/xss-prevention.spec.ts`

**Steps:**

1. Login with valid credentials
2. Examine product names and descriptions
3. Check for any unescaped HTML or script tags
4. Verify data is properly encoded

**Expected Results:**

- Product data is properly sanitized
- No script injection vulnerabilities
- HTML is properly escaped in product descriptions
- Product data displays correctly without executing any code

#### 10.2. Input Validation in Checkout Form

**File:** `tests/security/checkout-input-validation.spec.ts`

**Steps:**

1. Login and add items to cart
2. Proceed to checkout
3. Test various invalid inputs:
4. - HTML tags in first name
5. - Script tags in last name
6. - SQL injection attempt in any field
7. Click Continue with each test case

**Expected Results:**

- All malicious inputs are sanitized
- No code execution occurs
- Application either rejects or properly escapes input
- No security vulnerabilities are exposed

#### 10.3. Price Integrity Check

**File:** `tests/security/price-integrity.spec.ts`

**Steps:**

1. Login with valid credentials
2. Add items to cart
3. Navigate to cart
4. Verify prices match inventory page
5. Proceed to checkout Step 2
6. Verify prices and totals match cart page
7. Complete checkout
8. Verify final price charged matches shown total

**Expected Results:**

- Prices are consistent across all pages
- Client-side price modification is not possible
- Tax calculation is consistent
- Total amount is correct at completion

#### 10.4. Session Security - Unauthorized Access

**File:** `tests/security/session-security.spec.ts`

**Steps:**

1. Login with standard_user
2. Note session/cookie information if visible
3. Add items to cart
4. Attempt to logout and re-login as different user in same browser
5. Verify no cart items from previous user are visible

**Expected Results:**

- Session is properly isolated per user
- Logout completely clears session
- No cross-user data leakage
- Each user has independent cart and session

#### 10.5. HTTPS/Secure Connection Verification

**File:** `tests/security/https-verification.spec.ts`

**Steps:**

1. Access https://www.saucedemo.com/
2. Verify connection is secure (HTTPS)
3. Perform login
4. Check that all resources load over HTTPS

**Expected Results:**

- Site uses HTTPS protocol
- No mixed content warnings
- SSL certificate is valid
- All sensitive data transmitted over HTTPS

#### 10.6. Password Security in Login Form

**File:** `tests/security/password-security.spec.ts`

**Steps:**

1. Navigate to login page
2. Verify password field masks input (shows dots/asterisks)
3. Verify password is not visible in source code
4. Check that password is not logged in console

**Expected Results:**

- Password input is masked/hidden
- Password is not exposed in network requests
- Password field has appropriate HTML attributes (type='password')
