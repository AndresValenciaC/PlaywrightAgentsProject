/**
 * Login Page Locators
 * Contains all locators for the login page (https://www.saucedemo.com/)
 */
export const loginPageLocators = {
  // Input fields
  usernameField: '[data-test="username"]',
  passwordField: '[data-test="password"]',

  // Buttons
  loginButton: '[data-test="login-button"]',

  // Error messages
  errorContainer: "h3",
  errorMessage: 'h3[data-test="error"]',

  // Form container
  loginForm: ".login_container",
  loginLogo: ".login_logo",

  // Specific user account buttons (sometimes used instead of filling form)
  standardUserBtn: "text=standard_user",
  lockedOutUserBtn: "text=locked_out_user",
};
