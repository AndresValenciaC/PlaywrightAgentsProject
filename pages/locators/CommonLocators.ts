/**
 * Common Locators
 * Contains locators used across multiple pages (header, menu, etc.)
 */
export const commonLocators = {
  // Header/Navigation
  header: ".header_secondary",
  logo: ".app_logo",
  pageTitle: ".title",

  // Sidebar Menu
  menuButton: '[id="react-burger-menu-btn"]',
  sidebarMenu: ".bm-menu",
  closeMenuButton: '[id="react-burger-cross-btn"]',

  // Menu items
  allItemsLink: '[id="inventory_sidebar_link"]',
  aboutLink: '[id="about_sidebar_link"]',
  logoutLink: '[id="logout_sidebar_link"]',
  resetAppStateLink: '[id="reset_sidebar_link"]',

  // Shopping cart
  cartLink: '[data-test="shopping-cart-link"]',
  cartBadge: '[data-test="shopping-cart-badge"]',

  // Footer
  footer: ".footer",
  footerLinks: ".footer a",

  // Social media
  twitterLink: "a[href*='twitter.com']",
  facebookLink: "a[href*='facebook.com']",
  linkedinLink: "a[href*='linkedin.com']",

  // General elements
  loadingSpinner: ".loading-spinner",
  modal: ".modal",
  modalBackdrop: ".modal-backdrop",
};
