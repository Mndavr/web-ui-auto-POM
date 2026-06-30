const { Builder } = require('selenium-webdriver');
const LoginPage = require('../pages/loginPage');
const ProductsPage = require('../pages/productsPage');
const ScreenshotPage = require('../pages/screenshotPage');
const ENV = require('../../config/env');

describe('SauceDemo Products Tests', function () {
  this.timeout(60000);

  beforeEach(async function () {
    this.driver = await new Builder()
      .forBrowser('chrome')
      .build();

    this.loginPage = new LoginPage(this.driver);
    this.productsPage = new ProductsPage(this.driver);
    this.screenshotPage = new ScreenshotPage(this.driver);
  });

  afterEach(async function () {
    if (this.driver) {
      await this.driver.quit();
    }
  });

  it('TC-05: Products - Display All', async function () {
    const { loginPage, productsPage, screenshotPage } = this;
    const { username, password } = ENV.users.valid;

    await loginPage.open();
    await loginPage.enterUsername(username);
    await loginPage.enterPassword(password);
    await loginPage.clickLoginButton();
    await this.driver.sleep(500);

    const count = await productsPage.getProductCount();
    if (count !== 6) {
      throw new Error(`Expected 6 products but got ${count}`);
    }

    const products = await productsPage.getAllProducts();
    products.forEach(p => {
      console.log(`- ${p.name}: ${p.price}`);
    });

    await screenshotPage.takeAndCompareFullScreenshot('tc05_products_list.png');
    console.log('TC-05 PASSED: Displayed 6 products');
  });
});