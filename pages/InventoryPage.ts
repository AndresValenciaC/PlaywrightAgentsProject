import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";
import { inventoryPageLocators } from "./locators/InventoryLocators";
import { commonLocators } from "./locators/CommonLocators";

/**
 * Inventory Page Object Model
 * Handles inventory/products page interactions and verifications
 */
export class InventoryPage extends BasePage {
  // Locators
  readonly inventoryContainer: Locator;
  readonly inventoryList: Locator;
  readonly productsHeader: Locator;
  readonly sortDropdown: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;
  readonly menuButton: Locator;

  constructor(page: Page) {
    super(page);
    this.inventoryContainer = this.page.locator(
      inventoryPageLocators.inventoryContainer
    );
    this.inventoryList = this.page.locator(inventoryPageLocators.inventoryList);
    this.productsHeader = this.page.locator(
      inventoryPageLocators.productsHeader
    );
    this.sortDropdown = this.page.locator(inventoryPageLocators.sortDropdown);
    this.cartLink = this.page.locator(inventoryPageLocators.cartLink);
    this.cartBadge = this.page.locator(inventoryPageLocators.cartBadge);
    this.menuButton = this.page.locator(commonLocators.menuButton);
  }

  /**
   * Navigate to inventory page
   */
  async navigateToInventoryPage(): Promise<void> {
    await this.navigateTo("inventory.html");
    await this.waitForNetworkIdle();
  }

  /**
   * Verify inventory page is loaded
   */
  async verifyInventoryPageLoaded(): Promise<void> {
    await this.waitForURL(/inventory\.html/);
    await this.verifyElementVisible(this.productsHeader);
    await this.verifyElementVisible(this.inventoryList);
  }

  /**
   * Get all product items
   */
  getProductItems(): Locator {
    return this.page.locator(
      inventoryPageLocators.inventoryList +
        " > " +
        inventoryPageLocators.inventoryItem
    );
  }

  /**
   * Get product count
   */
  async getProductCount(): Promise<number> {
    const productItems = this.getProductItems();
    return this.getElementCount(productItems);
  }

  /**
   * Add product to cart by name
   * @param productName - The product name
   */
  async addProductToCart(productName: string): Promise<void> {
    const addButton = this.page.locator(
      `[data-test="add-to-cart-${productName}"]`
    );
    await this.click(addButton);
  }

  /**
   * Add Backpack to cart
   */
  async addBackpackToCart(): Promise<void> {
    await this.click(
      this.page.locator(inventoryPageLocators.addToCartBackpack)
    );
  }

  /**
   * Add Bike Light to cart
   */
  async addBikeLightToCart(): Promise<void> {
    await this.click(
      this.page.locator(inventoryPageLocators.addToCartBikeLight)
    );
  }

  /**
   * Add Bolt T-Shirt to cart
   */
  async addBoltTShirtToCart(): Promise<void> {
    await this.click(
      this.page.locator(inventoryPageLocators.addToCartBoltTShirt)
    );
  }

  /**
   * Add Fleece Jacket to cart
   */
  async addFleeceJacketToCart(): Promise<void> {
    await this.click(
      this.page.locator(inventoryPageLocators.addToCartFleeceJacket)
    );
  }

  /**
   * Add Onesie to cart
   */
  async addOnesieToCart(): Promise<void> {
    await this.click(this.page.locator(inventoryPageLocators.addToCartOnesie));
  }

  /**
   * Add all available products to cart
   */
  async addAllProductsToCart(): Promise<void> {
    const addButtons = this.page.locator(
      inventoryPageLocators.addToCartButtons
    );
    const count = await this.getElementCount(addButtons);
    for (let i = 0; i < count; i++) {
      const buttons = this.page.locator(inventoryPageLocators.addToCartButtons);
      const button = buttons.nth(i);
      if (await this.isElementVisible(button)) {
        await this.click(button);
      }
    }
  }

  /**
   * Remove product from cart by name
   * @param productName - The product name
   */
  async removeProductFromCart(productName: string): Promise<void> {
    const removeButton = this.page.locator(
      `[data-test="remove-${productName}"]`
    );
    await this.click(removeButton);
  }

  /**
   * Get cart badge count
   */
  async getCartBadgeCount(): Promise<string | null> {
    return this.getText(this.cartBadge);
  }

  /**
   * Verify cart badge shows expected count
   * @param expectedCount - Expected count
   */
  async verifyCartBadgeCount(expectedCount: string): Promise<void> {
    await this.verifyElementText(this.cartBadge, expectedCount);
  }

  /**
   * Click on cart link
   */
  async clickCartLink(): Promise<void> {
    await this.click(this.cartLink);
  }

  /**
   * Navigate to cart page
   */
  async goToCart(): Promise<void> {
    await this.clickCartLink();
    await this.waitForURL(/cart\.html/);
  }

  /**
   * Sort products by option
   * @param sortOption - Sort option (e.g., "za", "lohi", "hilo")
   */
  async sortProductsBy(sortOption: string): Promise<void> {
    await this.page.selectOption(
      inventoryPageLocators.sortDropdown,
      sortOption
    );
  }

  /**
   * Sort products A to Z
   */
  async sortProductsAtoZ(): Promise<void> {
    await this.sortProductsBy("az");
  }

  /**
   * Sort products Z to A
   */
  async sortProductsZtoA(): Promise<void> {
    await this.sortProductsBy("za");
  }

  /**
   * Sort products by price low to high
   */
  async sortProductsLowToHigh(): Promise<void> {
    await this.sortProductsBy("lohi");
  }

  /**
   * Sort products by price high to low
   */
  async sortProductsHighToLow(): Promise<void> {
    await this.sortProductsBy("hilo");
  }

  /**
   * Click on product to view details
   * @param productIndex - Product index (0-based)
   */
  async clickProductDetails(productIndex: number): Promise<void> {
    const productLink = this.page.locator(
      `[data-test="item-${productIndex}-title-link"]`
    );
    await this.click(productLink);
  }

  /**
   * Open menu
   */
  async openMenu(): Promise<void> {
    await this.click(this.menuButton);
  }

  /**
   * Navigate to menu item
   * @param menuItem - Menu item locator
   */
  async clickMenuOption(menuItem: Locator): Promise<void> {
    await this.click(menuItem);
  }
}
