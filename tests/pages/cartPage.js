const { By } = require('selenium-webdriver');
const CART_LOCATORS = require('../locators/cartPage.locator');

class CartPage {
  constructor(driver) {
    this.driver = driver;
  }

  async open() {
    await this.driver.get(CART_LOCATORS.url);
  }

  async getTitle() {
    const titleElement = await this.driver.findElement(CART_LOCATORS.selectors.title);
    return await titleElement.getText();
  }

  async getCartItems() {
    const items = [];
    const cartItems = await this.driver.findElements(CART_LOCATORS.selectors.cartItems);

    for (let i = 0; i < cartItems.length; i++) {
      const name = await this.driver.findElement(CART_LOCATORS.selectors.itemName(i + 1)).getText();
      const price = await this.driver.findElement(CART_LOCATORS.selectors.itemPrice(i + 1)).getText();
      items.push({ index: i + 1, name, price });
    }

    return items;
  }

  async getItemCount() {
    // Wait for URL to be cart page
    await this.driver.wait(async () => {
      const url = await this.driver.getCurrentUrl();
      return url.includes('cart.html');
    }, 5000);

    // Additional wait for items to render
    await this.driver.sleep(500);

    const items = await this.driver.findElements(CART_LOCATORS.selectors.cartItems);
    return items.length;
  }

  async removeItem(index) {
    const button = await this.driver.findElement(CART_LOCATORS.selectors.removeButton(index));
    await button.click();
  }

  async goToCheckout() {
    // Wait for cart page to be ready
    await this.driver.wait(async () => {
      const url = await this.driver.getCurrentUrl();
      return url.includes('cart.html');
    }, 5000);

    const button = await this.driver.findElement(CART_LOCATORS.selectors.checkoutButton);
    await this.driver.executeScript('arguments[0].click();', button);
  }

  async fillCheckoutInfo(firstName, lastName, postalCode) {
    // Tunggu sampai halaman berpindah ke form checkout step one
    await this.driver.wait(async () => {
      const url = await this.driver.getCurrentUrl();
      return url.includes('checkout-step-one.html');
    }, 5000);

    // Isi input form
    await this.driver.findElement(By.id('first-name')).sendKeys(firstName);
    await this.driver.findElement(By.id('last-name')).sendKeys(lastName);
    await this.driver.findElement(By.id('postal-code')).sendKeys(postalCode);

    // Klik tombol Continue dengan executeScript agar aman dari hambatan render
    const continueButton = await this.driver.findElement(By.css('[data-test="continue"]'));
    await this.driver.executeScript('arguments[0].click();', continueButton);
  }

  async finishCheckout() {
    // Tunggu sampai halaman berpindah ke checkout step two (Overview)
    await this.driver.wait(async () => {
      const url = await this.driver.getCurrentUrl();
      return url.includes('checkout-step-two.html');
    }, 5000);

    // Klik tombol Finish
    const finishButton = await this.driver.findElement(By.css('[data-test="finish"]'));
    await this.driver.executeScript('arguments[0].click();', finishButton);
  }

  async getCompleteHeader() {
    // Tunggu sampai halaman berpindah ke halaman sukses/selesai
    await this.driver.wait(async () => {
      const url = await this.driver.getCurrentUrl();
      return url.includes('checkout-complete.html');
    }, 5000);

    const header = await this.driver.findElement(By.css('.complete-header'));
    return await header.getText();
  }
}

module.exports = CartPage;