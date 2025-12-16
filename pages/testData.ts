/**
 * Test Data and Utilities
 * Contains common test data, user credentials, and test constants
 */

export const TEST_CREDENTIALS = {
  // Standard user
  standard: {
    username: "standard_user",
    password: "secret_sauce",
  },
  // Locked out user
  lockedOut: {
    username: "locked_out_user",
    password: "secret_sauce",
  },
  // Problem user (visual glitches)
  problem: {
    username: "problem_user",
    password: "secret_sauce",
  },
  // Performance glitch user (slow loading)
  performanceGlitch: {
    username: "performance_glitch_user",
    password: "secret_sauce",
  },
  // Error user
  error: {
    username: "error_user",
    password: "secret_sauce",
  },
  // Visual user
  visual: {
    username: "visual_user",
    password: "secret_sauce",
  },
};

export const PRODUCTS = {
  backpack: "sauce-labs-backpack",
  bikeLight: "sauce-labs-bike-light",
  boltTShirt: "sauce-labs-bolt-t-shirt",
  fleeceJacket: "sauce-labs-fleece-jacket",
  onesie: "sauce-labs-onesie",
  testAllThings: "test.allthethings()-t-shirt-(red)",
};

export const PRODUCT_NAMES = {
  backpack: "Sauce Labs Backpack",
  bikeLight: "Sauce Labs Bike Light",
  boltTShirt: "Sauce Labs Bolt T-Shirt",
  fleeceJacket: "Sauce Labs Fleece Jacket",
  onesie: "Sauce Labs Onesie",
  testAllThings: "Test.allTheThings() T-Shirt (Red)",
};

export const SORT_OPTIONS = {
  nameAZ: "az",
  nameZA: "za",
  priceLowHigh: "lohi",
  priceHighLow: "hilo",
};

export const URLS = {
  base: "https://www.saucedemo.com",
  login: "https://www.saucedemo.com/",
  inventory: "https://www.saucedemo.com/inventory.html",
  cart: "https://www.saucedemo.com/cart.html",
  checkoutStep1: "https://www.saucedemo.com/checkout-step-one.html",
  checkoutStep2: "https://www.saucedemo.com/checkout-step-two.html",
  checkoutComplete: "https://www.saucedemo.com/checkout-complete.html",
};

export const CHECKOUT_DATA = {
  valid: {
    firstName: "John",
    lastName: "Doe",
    postalCode: "12345",
  },
  specialCharacters: {
    firstName: "Jean-Pierre",
    lastName: "O'Brien",
    postalCode: "75001-1234",
  },
  numbers: {
    firstName: "123",
    lastName: "456",
    postalCode: "999999",
  },
};

export const ERROR_MESSAGES = {
  loginInvalidCredentials:
    "Username and password do not match any user in this service",
  loginLockedOut: "Sorry, this user has been locked out.",
  checkoutMissingFirstName: "First Name is required",
  checkoutMissingLastName: "Last Name is required",
  checkoutMissingZip: "Postal Code is required",
};

/**
 * Delay utility for adding waits between actions
 * Useful for performance testing or allowing UI to settle
 */
export async function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Generate random test data
 */
export function generateTestData() {
  return {
    firstName: `John_${Math.random().toString(36).substr(2, 5)}`,
    lastName: `Doe_${Math.random().toString(36).substr(2, 5)}`,
    postalCode: Math.floor(Math.random() * 99999)
      .toString()
      .padStart(5, "0"),
  };
}

/**
 * Validate email format (example utility)
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Format price string (example utility)
 */
export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

/**
 * Parse price from string format
 */
export function parsePrice(priceString: string): number {
  const match = priceString.match(/\d+\.\d+/);
  return match ? parseFloat(match[0]) : 0;
}
