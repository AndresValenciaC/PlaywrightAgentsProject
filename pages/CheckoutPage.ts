import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";
import { checkoutPageLocators } from "./locators/CheckoutLocators";

/**
 * Checkout Page Object Model
 * Handles checkout process pages (Step 1, Step 2, Complete)
 */
export class CheckoutPage extends BasePage {
  // Step 1 Locators
  readonly checkoutStep1Container: Locator;
  readonly firstNameField: Locator;
  readonly lastNameField: Locator;
  readonly postalCodeField: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly errorContainer: Locator;

  // Step 2 Locators
  readonly checkoutStep2Container: Locator;
  readonly summaryInfo: Locator;
  readonly finishButton: Locator;
  readonly cancelButtonStep2: Locator;

  // Complete Locators
  readonly completeContainer: Locator;
  readonly completeTitle: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    super(page);
    // Step 1
    this.checkoutStep1Container = this.page.locator(
      checkoutPageLocators.checkoutStep1Container
    );
    this.firstNameField = this.page.locator(
      checkoutPageLocators.firstNameField
    );
    this.lastNameField = this.page.locator(checkoutPageLocators.lastNameField);
    this.postalCodeField = this.page.locator(
      checkoutPageLocators.postalCodeField
    );
    this.continueButton = this.page.locator(
      checkoutPageLocators.continueButton
    );
    this.cancelButton = this.page.locator(checkoutPageLocators.cancelButton);
    this.errorContainer = this.page.locator(
      checkoutPageLocators.errorContainer
    );

    // Step 2
    this.checkoutStep2Container = this.page.locator(
      checkoutPageLocators.checkoutStep2Container
    );
    this.summaryInfo = this.page.locator(checkoutPageLocators.summaryInfo);
    this.finishButton = this.page.locator(checkoutPageLocators.finishButton);
    this.cancelButtonStep2 = this.page.locator(
      checkoutPageLocators.cancelButtonStep2
    );

    // Complete
    this.completeContainer = this.page.locator(
      checkoutPageLocators.completeContainer
    );
    this.completeTitle = this.page.locator(checkoutPageLocators.completeTitle);
    this.backHomeButton = this.page.locator(
      checkoutPageLocators.backHomeButton
    );
  }

  // ==================== Step 1 Methods ====================

  /**
   * Navigate to checkout step 1
   */
  async navigateToCheckoutStep1(): Promise<void> {
    await this.navigateTo("checkout-step-one.html");
    await this.waitForNetworkIdle();
  }

  /**
   * Verify checkout step 1 is loaded
   */
  async verifyCheckoutStep1Loaded(): Promise<void> {
    await this.waitForURL(/checkout-step-one\.html/);
    await this.verifyElementVisible(this.checkoutStep1Container);
    await this.verifyElementVisible(this.firstNameField);
    await this.verifyElementVisible(this.lastNameField);
    await this.verifyElementVisible(this.postalCodeField);
  }

  /**
   * Enter first name
   * @param firstName - First name
   */
  async enterFirstName(firstName: string): Promise<void> {
    await this.fill(this.firstNameField, firstName);
  }

  /**
   * Enter last name
   * @param lastName - Last name
   */
  async enterLastName(lastName: string): Promise<void> {
    await this.fill(this.lastNameField, lastName);
  }

  /**
   * Enter postal code
   * @param postalCode - Postal code
   */
  async enterPostalCode(postalCode: string): Promise<void> {
    await this.fill(this.postalCodeField, postalCode);
  }

  /**
   * Fill checkout information
   * @param firstName - First name
   * @param lastName - Last name
   * @param postalCode - Postal code
   */
  async fillCheckoutInformation(
    firstName: string,
    lastName: string,
    postalCode: string
  ): Promise<void> {
    await this.enterFirstName(firstName);
    await this.enterLastName(lastName);
    await this.enterPostalCode(postalCode);
  }

  /**
   * Click continue button on step 1
   */
  async clickContinueButton(): Promise<void> {
    await this.click(this.continueButton);
  }

  /**
   * Click cancel button on step 1
   */
  async clickCancelButtonStep1(): Promise<void> {
    await this.click(this.cancelButton);
  }

  /**
   * Get error message on step 1
   */
  async getErrorMessage(): Promise<string | null> {
    return this.getText(this.errorContainer);
  }

  /**
   * Verify error message is displayed
   */
  async verifyErrorMessageDisplayed(): Promise<void> {
    await this.verifyElementVisible(this.errorContainer);
  }

  /**
   * Verify error message contains specific text
   * @param expectedText - Expected text
   */
  async verifyErrorMessageContains(expectedText: string): Promise<void> {
    await this.verifyElementContainsText(this.errorContainer, expectedText);
  }

  /**
   * Clear first name field
   */
  async clearFirstName(): Promise<void> {
    await this.firstNameField.clear();
  }

  /**
   * Clear last name field
   */
  async clearLastName(): Promise<void> {
    await this.lastNameField.clear();
  }

  /**
   * Clear postal code field
   */
  async clearPostalCode(): Promise<void> {
    await this.postalCodeField.clear();
  }

  // ==================== Step 2 Methods ====================

  /**
   * Navigate to checkout step 2
   */
  async navigateToCheckoutStep2(): Promise<void> {
    await this.navigateTo("checkout-step-two.html");
    await this.waitForNetworkIdle();
  }

  /**
   * Verify checkout step 2 is loaded
   */
  async verifyCheckoutStep2Loaded(): Promise<void> {
    await this.waitForURL(/checkout-step-two\.html/);
    await this.verifyElementVisible(this.checkoutStep2Container);
  }

  /**
   * Get cart items on step 2
   */
  getOrderSummaryItems(): Locator {
    return this.page.locator(checkoutPageLocators.cartItems);
  }

  /**
   * Get number of items in order summary
   */
  async getOrderSummaryItemCount(): Promise<number> {
    const items = this.getOrderSummaryItems();
    return this.getElementCount(items);
  }

  /**
   * Get subtotal
   */
  async getSubtotal(): Promise<string | null> {
    const subtotalLabel = this.page.locator(checkoutPageLocators.subtotalLabel);
    return this.getText(subtotalLabel);
  }

  /**
   * Get tax
   */
  async getTax(): Promise<string | null> {
    const taxLabel = this.page.locator(checkoutPageLocators.taxLabel);
    return this.getText(taxLabel);
  }

  /**
   * Get total
   */
  async getTotal(): Promise<string | null> {
    const totalLabel = this.page.locator(checkoutPageLocators.totalLabel);
    return this.getText(totalLabel);
  }

  /**
   * Click finish button
   */
  async clickFinishButton(): Promise<void> {
    await this.click(this.finishButton);
  }

  /**
   * Click cancel button on step 2
   */
  async clickCancelButtonStep2(): Promise<void> {
    await this.click(this.cancelButtonStep2);
  }

  /**
   * Verify finish button is enabled
   */
  async verifyFinishButtonEnabled(): Promise<void> {
    const isEnabled = await this.finishButton.isEnabled();
    if (!isEnabled) {
      throw new Error("Finish button should be enabled");
    }
  }

  // ==================== Complete Order Methods ====================

  /**
   * Navigate to checkout complete page
   */
  async navigateToCheckoutComplete(): Promise<void> {
    await this.navigateTo("checkout-complete.html");
    await this.waitForNetworkIdle();
  }

  /**
   * Verify checkout is complete
   */
  async verifyCheckoutComplete(): Promise<void> {
    await this.waitForURL(/checkout-complete\.html/);
    await this.verifyElementVisible(this.completeContainer);
    await this.verifyElementVisible(this.completeTitle);
  }

  /**
   * Get completion message
   */
  async getCompletionMessage(): Promise<string | null> {
    const messageElement = this.page.locator(
      checkoutPageLocators.completeMessage
    );
    return this.getText(messageElement);
  }

  /**
   * Click back home button
   */
  async clickBackHomeButton(): Promise<void> {
    await this.click(this.backHomeButton);
  }

  // ==================== Complete Checkout Flow ====================

  /**
   * Complete full checkout flow
   * @param firstName - First name
   * @param lastName - Last name
   * @param postalCode - Postal code
   */
  async completeCheckout(
    firstName: string,
    lastName: string,
    postalCode: string
  ): Promise<void> {
    // Step 1: Fill information
    await this.verifyCheckoutStep1Loaded();
    await this.fillCheckoutInformation(firstName, lastName, postalCode);
    await this.clickContinueButton();

    // Step 2: Review and finish
    await this.verifyCheckoutStep2Loaded();
    await this.clickFinishButton();

    // Complete
    await this.verifyCheckoutComplete();
  }
}
