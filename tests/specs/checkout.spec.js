const { Builder } = require('selenium-webdriver');
const LoginPage = require('../pages/loginPage');
const ProductsPage = require('../pages/productsPage');
const CartPage = require('../pages/cartPage');
const ScreenshotPage = require('../pages/screenshotPage');
const ENV = require('../../config/env');
const assert = require('assert'); // Menggunakan assert bawaan Node.js

describe('SauceDemo Checkout Tests', function () {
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

  it('TC-06: Checkout - Success Complete', async function () {
    const { loginPage, productsPage, cartPage, screenshotPage } = this;
    const { username, password } = ENV.users.valid;

    const { firstName, lastName, postalCode } = ENV.checkoutData;

    // 1. Login
    await loginPage.open();
    await loginPage.enterUsername(username);
    await loginPage.enterPassword(password);
    await loginPage.clickLoginButton();
    await this.driver.sleep(500);

    // 2. Tambah produk 
    await productsPage.addProductToCart(1);
    await this.driver.sleep(300);

    // 3. Masuk ke keranjang
    await productsPage.goToCart();
    await this.driver.sleep(500);

    // 4. Klik tombol checkout
    await cartPage.goToCheckout();
    await this.driver.sleep(500);

    // 5. Isi form informasi pembeli menggunakan variabel dari ENV
    await cartPage.fillCheckoutInfo(firstName, lastName, postalCode);
    await this.driver.sleep(500);

    // 6. Klik tombol finish pada halaman overview
    await cartPage.finishCheckout();
    await this.driver.sleep(500);

    // 7. Assertion: Verifikasi pesan sukses pembelian
    const successMessage = await cartPage.getCompleteHeader();
    assert.strictEqual(successMessage, 'Thank you for your order!', `Expected "Thank you for your order!" but got "${successMessage}"`);

    // 8. Ambil tangkapan layar untuk Visual Regression
    await screenshotPage.takeAndCompareFullScreenshot('tc06_checkout_complete.png');
    console.log('TC-06 PASSED: Checkout Success Complete');
  });
});