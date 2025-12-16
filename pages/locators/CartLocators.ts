/**
 * Cart Page Locators
 * Contains all locators for the shopping cart page
 */
export const cartPageLocators = {
  // Main containers
  cartContainer: ".cart_container",
  cartContents: ".cart_contents",
  cartList: ".cart_list",

  // Page elements
  cartTitle: "text=Your Cart",
  continueShoppingButton: '[data-test="continue-shopping"]',
  checkoutButton: '[data-test="checkout"]',

  // Cart items
  cartItem: '[class*="cart_item"]',
  cartItemLabel: '[data-test="cart-item-label"]',
  cartItemName: '[class*="inventory_item_name"]',
  cartItemDescription: '[class*="inventory_item_desc"]',
  cartItemPrice: '[class*="inventory_item_price"]',
  cartItemQuantity: '[class*="cart_quantity"]',

  // Remove from cart
  removeFromCartButtons: '[data-test^="remove-"]',

  // Cart summary
  cartSummary: '[class*="summary"]',
  cartSummaryContainer: '[data-test="checkout_summary_container"]',
  subtotalLabel: ".subtotal_label",
  taxLabel: ".tax_label",
  totalLabel: ".total_label",

  // Navigation
  backButton: 'button:has-text("Back")',
  cartBadge: '[data-test="shopping-cart-badge"]',
};
