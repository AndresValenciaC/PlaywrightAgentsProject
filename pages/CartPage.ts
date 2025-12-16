import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";
import { cartPageLocators } from "./locators/CartLocators";

/**
 * Cart Page Object Model
 * Handles shopping cart page interactions and verifications
 */
export class CartPage extends BasePage {
  // Locators
  readonly cartContainer: Locator;
  readonly cartTitle: Locator;
  readonly continueShoppingButton: Locator;
  readonly checkoutButton: Locator;
  readonly cartList: Locator;

  constructor(page: Page) {
    super(page);
    this.cartContainer = this.page.locator(cartPageLocators.cartContainer);
    this.cartTitle = this.page.locator(cartPageLocators.cartTitle);
    this.continueShoppingButton = this.page.locator(
      cartPageLocators.continueShoppingButton
    );
    this.checkoutButton = this.page.locator(cartPageLocators.checkoutButton);
    this.cartList = this.page.locator(cartPageLocators.cartList);
  }

  /**
   * Navigate to cart page
   */
  async navigateToCartPage(): Promise<void> {
    await this.navigateTo("cart.html");
    await this.waitForNetworkIdle();
  }

  /**
   * Verify cart page is loaded
   */
  async verifyCartPageLoaded(): Promise<void> {
    await this.waitForURL(/cart\.html/);
    await this.verifyElementVisible(this.cartContainer);
  }

  /**
   * Get all cart items
   */
  getCartItems(): Locator {
    return this.page.locator(cartPageLocators.cartItem);
  }

  /**
   * Get cart item count
   */
  async getCartItemCount(): Promise<number> {
    const cartItems = this.getCartItems();
    return this.getElementCount(cartItems);
  }

  /**
   * Get cart item by name
   * @param productName - Product name
   */
  getCartItemByName(productName: string): Locator {
    return this.page.locator(`text=${productName}`);
  }

  /**
   * Verify cart item is present
   * @param productName - Product name
   */
  async verifyCartItemPresent(productName: string): Promise<void> {
    const cartItem = this.getCartItemByName(productName);
    await this.verifyElementVisible(cartItem);
  }

  /**
   * Verify cart item is not present
   * @param productName - Product name
   */
  async verifyCartItemNotPresent(productName: string): Promise<void> {
    const cartItem = this.getCartItemByName(productName);
    const isVisible = await this.isElementVisible(cartItem);
    if (isVisible) {
      throw new Error(
        `Product '${productName}' should not be in cart but is visible`
      );
    }
  }

  /**
   * Remove item from cart by product name
   * @param productName - Product name to match in remove button
   */
  async removeItemFromCart(productName: string): Promise<void> {
    const removeButton = this.page.locator(
      `[data-test="remove-${productName}"]`
    );
    await this.click(removeButton);
  }

  /**
   * Remove all items from cart
   */
  async removeAllItemsFromCart(): Promise<void> {
    const removeButtons = this.page.locator(
      cartPageLocators.removeFromCartButtons
    );
    let count = await this.getElementCount(removeButtons);

    while (count > 0) {
      const buttons = this.page.locator(cartPageLocators.removeFromCartButtons);
      const firstButton = buttons.first();
      if (await this.isElementVisible(firstButton)) {
        await this.click(firstButton);
      }
      count = await this.getElementCount(removeButtons);
    }
  }

  /**
   * Click continue shopping button
   */
  async clickContinueShopping(): Promise<void> {
    await this.click(this.continueShoppingButton);
  }

  /**
   * Click checkout button
   */
  async clickCheckout(): Promise<void> {
    await this.click(this.checkoutButton);
  }

  /**
   * Get subtotal amount
   */
  async getSubtotal(): Promise<string | null> {
    const subtotalLabel = this.page.locator(cartPageLocators.subtotalLabel);
    return this.getText(subtotalLabel);
  }

  /**
   * Get tax amount
   */
  async getTax(): Promise<string | null> {
    const taxLabel = this.page.locator(cartPageLocators.taxLabel);
    return this.getText(taxLabel);
  }

  /**
   * Get total amount
   */
  async getTotal(): Promise<string | null> {
    const totalLabel = this.page.locator(cartPageLocators.totalLabel);
    return this.getText(totalLabel);
  }

  /**
   * Verify cart is empty
   */
  async verifyCartIsEmpty(): Promise<void> {
    const itemCount = await this.getCartItemCount();
    if (itemCount !== 0) {
      throw new Error(`Cart should be empty but contains ${itemCount} items`);
    }
  }

  /**
   * Verify cart contains expected number of items
   * @param expectedCount - Expected item count
   */
  async verifyCartItemCount(expectedCount: number): Promise<void> {
    const actualCount = await this.getCartItemCount();
    if (actualCount !== expectedCount) {
      throw new Error(
        `Expected ${expectedCount} items in cart but found ${actualCount}`
      );
    }
  }

  /**
   * Verify checkout button is enabled
   */
  async verifyCheckoutButtonEnabled(): Promise<void> {
    const isEnabled = await this.checkoutButton.isEnabled();
    if (!isEnabled) {
      throw new Error("Checkout button should be enabled");
    }
  }
}
