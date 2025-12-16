/**
 * Inventory Page Locators
 * Contains all locators for the inventory/products page
 */
export const inventoryPageLocators = {
  // Main containers
  inventoryContainer: ".inventory_container",
  inventoryList: '[data-test="inventory-list"]',
  inventoryItem: '[class*="inventory_item"]',

  // Page elements
  productsHeader: "text=Products",
  productsSortContainer: ".product_sort_container",
  sortDropdown: "select.product_sort_container",
  sortOption: 'option[value=""]',

  // Navigation
  cartLink: '[data-test="shopping-cart-link"]',
  cartBadge: '[data-test="shopping-cart-badge"]',
  menuButton: '[id="react-burger-menu-btn"]',

  // Product item elements
  productName: '[data-test="inventory-item-name"]',
  productDescription: '[data-test="inventory-item-desc"]',
  productPrice: '[class*="inventory_item_price"]',
  productImage: '[class*="inventory_item_img"]',

  // Add to cart buttons by product
  addToCartBackpack: '[data-test="add-to-cart-sauce-labs-backpack"]',
  addToCartBikeLight: '[data-test="add-to-cart-sauce-labs-bike-light"]',
  addToCartBoltTShirt: '[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]',
  addToCartFleeceJacket: '[data-test="add-to-cart-sauce-labs-fleece-jacket"]',
  addToCartOnesie: '[data-test="add-to-cart-sauce-labs-onesie"]',
  addToCartTestAllThings:
    '[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]',

  // Remove buttons by product
  removeBackpack: '[data-test="remove-sauce-labs-backpack"]',
  removeBikeLight: '[data-test="remove-sauce-labs-bike-light"]',
  removeBoltTShirt: '[data-test="remove-sauce-labs-bolt-t-shirt"]',
  removeFleeceJacket: '[data-test="remove-sauce-labs-fleece-jacket"]',
  removeOnesie: '[data-test="remove-sauce-labs-onesie"]',
  removeTestAllThings: '[data-test="remove-test.allthethings()-t-shirt-(red)"]',

  // All add to cart buttons (pattern)
  addToCartButtons: '[data-test^="add-to-cart-"]',
  removeButtons: '[data-test^="remove-"]',

  // Product details link
  productLink: '[data-test="item-1-title-link"]',
};
