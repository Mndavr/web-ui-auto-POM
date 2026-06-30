const {By} = require('selenium-webdriver');

const CART_LOCATORS = {
  url: 'https://www.saucedemo.com/cart.html',

  selectors: {
    // Cart items
    cartItems: By.css('.cart_item'),

    // Item details
    itemName: (index) => By.css(`.cart_item:nth-child(${index + 2}) .inventory_item_name`),
    itemPrice: (index) => By.css(`.cart_item:nth-child(${index + 2}) .inventory_item_price`),

    // Actions
    removeButton: (index) => By.css(`.cart_item:nth-child(${index + 2}) .cart_button`),

    // Buttons
    checkoutButton: By.css('[data-test="checkout"]'),

    // Page elements
    title: By.css('.title'),

    firstNameInput: By.id('first-name'),
    lastNameInput: By.id('last-name'),
    postalCodeInput: By.id('postal-code'),
    continueButton: By.css('[data-test="continue"]'),
    finishButton: By.css('[data-test="finish"]'),
    completeHeader: By.css('.complete-header')
  }
};

module.exports = CART_LOCATORS;