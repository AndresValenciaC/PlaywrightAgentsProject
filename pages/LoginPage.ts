import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";
import { loginPageLocators } from "./locators/LoginLocators";

/**
 * Login Page Object Model
 * Handles login page interactions and verifications
 */
export class LoginPage extends BasePage {
  // Locators
  readonly usernameField: Locator;
  readonly passwordField: Locator;
  readonly loginButton: Locator;
  readonly errorContainer: Locator;
  readonly loginForm: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameField = this.page.locator(loginPageLocators.usernameField);
    this.passwordField = this.page.locator(loginPageLocators.passwordField);
    this.loginButton = this.page.locator(loginPageLocators.loginButton);
    this.errorContainer = this.page.locator(loginPageLocators.errorContainer);
    this.loginForm = this.page.locator(loginPageLocators.loginForm);
  }

  /**
   * Navigate to login page
   */
  async navigateToLoginPage(): Promise<void> {
    await this.goto();
    await this.waitForNetworkIdle();
  }

  /**
   * Verify login page is loaded
   */
  async verifyLoginPageLoaded(): Promise<void> {
    await this.verifyElementVisible(this.usernameField);
    await this.verifyElementVisible(this.passwordField);
    await this.verifyElementVisible(this.loginButton);
  }

  /**
   * Enter username
   * @param username - The username to enter
   */
  async enterUsername(username: string): Promise<void> {
    await this.fill(this.usernameField, username);
  }

  /**
   * Enter password
   * @param password - The password to enter
   */
  async enterPassword(password: string): Promise<void> {
    await this.fill(this.passwordField, password);
  }

  /**
   * Click login button
   */
  async clickLoginButton(): Promise<void> {
    await this.click(this.loginButton);
  }

  /**
   * Perform login with username and password
   * @param username - Username
   * @param password - Password
   */
  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  /**
   * Perform standard user login
   */
  async loginAsStandardUser(): Promise<void> {
    await this.login("standard_user", "secret_sauce");
  }

  /**
   * Perform locked out user login
   */
  async loginAsLockedOutUser(): Promise<void> {
    await this.login("locked_out_user", "secret_sauce");
  }

  /**
   * Perform problem user login
   */
  async loginAsProblemUser(): Promise<void> {
    await this.login("problem_user", "secret_sauce");
  }

  /**
   * Perform performance glitch user login
   */
  async loginAsPerformanceGlitchUser(): Promise<void> {
    await this.login("performance_glitch_user", "secret_sauce");
  }

  /**
   * Get error message text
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
   * @param expectedText - Expected error text
   */
  async verifyErrorMessageContains(expectedText: string): Promise<void> {
    await this.verifyElementContainsText(this.errorContainer, expectedText);
  }

  /**
   * Clear username field
   */
  async clearUsername(): Promise<void> {
    await this.usernameField.clear();
  }

  /**
   * Clear password field
   */
  async clearPassword(): Promise<void> {
    await this.passwordField.clear();
  }

  /**
   * Clear all login form fields
   */
  async clearAllFields(): Promise<void> {
    await this.clearUsername();
    await this.clearPassword();
  }
}
