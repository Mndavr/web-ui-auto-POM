const { Builder } = require('selenium-webdriver');
const LoginPage = require('../pages/loginPage');
const ProductsPage = require('../pages/productsPage');
const CartPage = require('../pages/cartPage');
const ScreenshotPage = require('../pages/screenshotPage');
const ENV = require('../../config/env');

describe('SauceDemo Cart Tests', function () {
  this.timeout(60000);

  beforeEach(async function () {
    this.driver = await new Builder()
      .forBrowser('chrome')
      .build();

    this.loginPage = new LoginPage(this.driver);
    this.productsPage = new ProductsPage(this.driver);
    this.cartPage = new CartPage(this.driver);
    this.screenshotPage = new ScreenshotPage(this.driver);
  });

  afterEach(async function () {
    if (this.driver) {
      await this.driver.quit();
    }
  });

  it('TC-04 - Add Items', async function () {
    const { loginPage, productsPage, cartPage, screenshotPage } = this;
    const { username, password } = ENV.users.valid;

    // 1. Login
    await loginPage.open();
    await loginPage.enterUsername(username);
    await loginPage.enterPassword(password);
    await loginPage.clickLoginButton();
    await this.driver.sleep(500);

    // 2. Add 3 items to cart
    await productsPage.addProductToCart(1);
    await productsPage.addProductToCart(2);
    await productsPage.addProductToCart(3);
    await this.driver.sleep(300);

    const cartCount = await productsPage.getCartBadgeCount();
    console.log(`Added ${cartCount} items to cart`);

    // 3. Go to cart
    await productsPage.goToCart();
    await this.driver.sleep(500);

    const itemCount = await cartPage.getItemCount();
    if (itemCount !== 3) {
      throw new Error(`Expected 3 items but got ${itemCount}`);
    }

    await screenshotPage.takeAndCompareFullScreenshot('tc04_cart_items.png');
    console.log('TC-04 PASSED: Added 3 items to cart');
  });
});