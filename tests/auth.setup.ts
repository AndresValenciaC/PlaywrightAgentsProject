import { test as setup, expect } from "@playwright/test";
import path from "path";
import { LoginPage } from "../pages/LoginPage";

// Define authentication files for different users
const authFiles = {
  standardUser: path.join(__dirname, "../playwright/.auth/standard_user.json"),
  lockedOutUser: path.join(
    __dirname,
    "../playwright/.auth/locked_out_user.json"
  ),
  problemUser: path.join(__dirname, "../playwright/.auth/problem_user.json"),
  performanceGlitchUser: path.join(
    __dirname,
    "../playwright/.auth/performance_glitch_user.json"
  ),
};

// Test credentials
const testAccounts = {
  standardUser: { username: "standard_user", password: "secret_sauce" },
  lockedOutUser: { username: "locked_out_user", password: "secret_sauce" },
  problemUser: { username: "problem_user", password: "secret_sauce" },
  performanceGlitchUser: {
    username: "performance_glitch_user",
    password: "secret_sauce",
  },
};

/**
 * Authentication setup for standard_user
 * This test authenticates as a standard user and saves the session state
 */
setup("authenticate as standard_user", async ({ page }) => {
  const loginPage = new LoginPage(page);

  // Navigate to login page
  await loginPage.navigateToLoginPage();

  // Perform login
  await loginPage.login(
    testAccounts.standardUser.username,
    testAccounts.standardUser.password
  );

  // Wait for navigation to inventory page (indicates successful login)
  await page.waitForURL("**/inventory.html");

  // Verify we're logged in by checking for the inventory container
  const inventoryContainer = page.locator(".inventory_container");
  await expect(inventoryContainer).toBeVisible();

  // Save authentication state
  await page.context().storageState({ path: authFiles.standardUser });
  console.log("✅ Authentication saved in :", authFiles.standardUser);
});

/**
 * Authentication setup for locked_out_user
 * Note: This user cannot login, but we attempt to save the state anyway
 */
setup("authenticate as locked_out_user", async ({ page }) => {
  const loginPage = new LoginPage(page);

  // Navigate to login page
  await loginPage.navigateToLoginPage();

  // Attempt login (will show error)
  await loginPage.login(
    testAccounts.lockedOutUser.username,
    testAccounts.lockedOutUser.password
  );

  // Wait for error to appear
  const errorContainer = page.locator('[data-test="error"]');
  await expect(errorContainer).toBeVisible();

  // Save state at error page
  await page.context().storageState({ path: authFiles.lockedOutUser });
});

/**
 * Authentication setup for problem_user
 */
setup("authenticate as problem_user", async ({ page }) => {
  const loginPage = new LoginPage(page);

  // Navigate to login page
  await loginPage.navigateToLoginPage();

  // Perform login
  await loginPage.login(
    testAccounts.problemUser.username,
    testAccounts.problemUser.password
  );

  // Wait for navigation to inventory page
  await page.waitForURL("**/inventory.html");

  // Verify we're logged in
  const inventoryContainer = page.locator(".inventory_container");
  await expect(inventoryContainer).toBeVisible();

  // Save authentication state
  await page.context().storageState({ path: authFiles.problemUser });
});

/**
 * Authentication setup for performance_glitch_user
 */
setup("authenticate as performance_glitch_user", async ({ page }) => {
  const loginPage = new LoginPage(page);

  // Navigate to login page
  await loginPage.navigateToLoginPage();

  // Perform login
  await loginPage.login(
    testAccounts.performanceGlitchUser.username,
    testAccounts.performanceGlitchUser.password
  );

  // Wait for navigation with longer timeout due to performance issues
  await page.waitForURL("**/inventory.html", { timeout: 10000 });

  // Verify we're logged in
  const inventoryContainer = page.locator(".inventory_container");
  await expect(inventoryContainer).toBeVisible();

  // Save authentication state
  await page.context().storageState({
    path: authFiles.performanceGlitchUser,
  });
});
