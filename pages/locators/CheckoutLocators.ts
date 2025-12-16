/**
 * Checkout Page Locators
 * Contains all locators for checkout process pages (Step 1, Step 2, Complete)
 */
export const checkoutPageLocators = {
  // Checkout Step 1 - Information
  checkoutStep1Container: ".checkout_info_container",
  firstNameField: '[data-test="firstName"]',
  lastNameField: '[data-test="lastName"]',
  postalCodeField: '[data-test="postalCode"]',
  continueButton: '[data-test="continue"]',
  cancelButton: '[data-test="cancel"]',

  // Error messages
  errorContainer: "h3",
  errorMessageStep1: 'form h3[data-test="error"]',

  // Checkout Step 2 - Overview
  checkoutStep2Container: ".checkout_summary_container",
  summaryInfo: ".summary_info",
  summaryTotal: ".summary_total",
  finishButton: '[data-test="finish"]',
  cancelButtonStep2: '[data-test="cancel"]',

  // Summary labels
  subtotalLabel: ".subtotal_label",
  taxLabel: ".tax_label",
  totalLabel: ".total_label",

  // Order summary
  orderSummary: ".summary_info",
  cartItems: '[class*="cart_item"]',

  // Checkout Complete
  completeContainer: ".checkout_complete_container",
  completeTitle: ".complete-header",
  completeMessage: ".complete-text",
  ponyImage: ".pony_express",
  backHomeButton: '[data-test="back-to-products"]',

  // Payment info (if displayed)
  paymentInfo: ".summary_value",
};
