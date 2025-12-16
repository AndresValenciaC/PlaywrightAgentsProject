import { Page, Locator, expect } from "@playwright/test";

/**
 * Base Page Object class providing common functionality for all page objects
 * Includes navigation, element waiting, and common utility methods
 */
export class BasePage {
  readonly page: Page;
  readonly baseURL: string = "https://www.saucedemo.com/";

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to the base URL
   */
  async goto(): Promise<void> {
    await this.page.goto(this.baseURL);
  }

  /**
   * Navigate to a specific URL
   * @param path - Relative path from baseURL
   */
  async navigateTo(path: string): Promise<void> {
    await this.page.goto(`${this.baseURL}${path}`);
  }

  /**
   * Wait for page to reach a specific URL pattern
   * @param urlPattern - URL pattern to match
   */
  async waitForURL(urlPattern: string | RegExp): Promise<void> {
    await expect(this.page).toHaveURL(urlPattern);
  }

  /**
   * Wait for network to be idle (no pending requests)
   */
  async waitForNetworkIdle(): Promise<void> {
    await this.page.waitForLoadState("networkidle");
  }

  /**
   * Wait for all DOM elements to be stable
   */
  async waitForDOMContentLoaded(): Promise<void> {
    await this.page.waitForLoadState("domcontentloaded");
  }

  /**
   * Get current page URL
   */
  getCurrentURL(): string {
    return this.page.url();
  }

  /**
   * Get page title
   */
  async getPageTitle(): Promise<string> {
    return this.page.title();
  }

  /**
   * Wait for locator to be visible
   * @param locator - The locator to wait for
   */
  async waitForElementVisible(locator: Locator): Promise<void> {
    await locator.waitFor({ state: "visible" });
  }

  /**
   * Wait for locator to be hidden
   * @param locator - The locator to wait for
   */
  async waitForElementHidden(locator: Locator): Promise<void> {
    await locator.waitFor({ state: "hidden" });
  }

  /**
   * Check if element is visible
   * @param locator - The locator to check
   */
  async isElementVisible(locator: Locator): Promise<boolean> {
    return locator.isVisible().catch(() => false);
  }

  /**
   * Click an element
   * @param locator - The locator to click
   */
  async click(locator: Locator): Promise<void> {
    await locator.click();
  }

  /**
   * Fill text in an input field
   * @param locator - The input locator
   * @param text - Text to fill
   */
  async fill(locator: Locator, text: string): Promise<void> {
    await locator.fill(text);
  }

  /**
   * Get text content of an element
   * @param locator - The locator
   */
  async getText(locator: Locator): Promise<string | null> {
    return locator.textContent();
  }

  /**
   * Verify element is visible
   * @param locator - The locator to verify
   */
  async verifyElementVisible(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
  }

  /**
   * Verify element has specific text
   * @param locator - The locator
   * @param text - Expected text
   */
  async verifyElementText(locator: Locator, text: string): Promise<void> {
    await expect(locator).toHaveText(text);
  }

  /**
   * Verify element contains specific text
   * @param locator - The locator
   * @param text - Expected text to contain
   */
  async verifyElementContainsText(
    locator: Locator,
    text: string
  ): Promise<void> {
    await expect(locator).toContainText(text);
  }

  /**
   * Get element count
   * @param locator - The locator
   */
  async getElementCount(locator: Locator): Promise<number> {
    return locator.count();
  }

  /**
   * Hover over an element
   * @param locator - The locator to hover
   */
  async hover(locator: Locator): Promise<void> {
    await locator.hover();
  }

  /**
   * Get attribute value
   * @param locator - The locator
   * @param attributeName - Name of the attribute
   */
  async getAttribute(
    locator: Locator,
    attributeName: string
  ): Promise<string | null> {
    return locator.getAttribute(attributeName);
  }

  /**
   * Verify page has loaded by checking URL
   * @param expectedURLPattern - Expected URL pattern
   */
  async verifyPageLoaded(expectedURLPattern: string | RegExp): Promise<void> {
    await expect(this.page).toHaveURL(expectedURLPattern);
  }

  /**
   * Take a screenshot for debugging
   * @param filename - Screenshot filename
   */
  async takeScreenshot(filename: string): Promise<Buffer> {
    return this.page.screenshot({ path: filename });
  }

  /**
   * Close the page
   */
  async close(): Promise<void> {
    await this.page.close();
  }
}
