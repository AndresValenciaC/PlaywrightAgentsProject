/**
 * Page Object Model Exports
 * Central location for importing all page objects and locators
 */

// Base
export { BasePage } from "./BasePage";

// Page Objects
export { LoginPage } from "./LoginPage";
export { InventoryPage } from "./InventoryPage";
export { CartPage } from "./CartPage";
export { CheckoutPage } from "./CheckoutPage";

// Locators
export { loginPageLocators } from "./locators/LoginLocators";
export { inventoryPageLocators } from "./locators/InventoryLocators";
export { cartPageLocators } from "./locators/CartLocators";
export { checkoutPageLocators } from "./locators/CheckoutLocators";
export { commonLocators } from "./locators/CommonLocators";
