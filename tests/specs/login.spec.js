const { Builder } = require('selenium-webdriver');
const LoginPage = require('../pages/loginPage');
const ProductsPage = require('../pages/productsPage');
const ScreenshotPage = require('../pages/screenshotPage');
const ENV = require('../../config/env');

describe('SauceDemo Login Tests', function () {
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

  it('TC-01: Login Positive - Login Success', async function () {
    const { loginPage, productsPage, screenshotPage } = this;
    const { username, password } = ENV.users.valid;

    await loginPage.open();
    await loginPage.enterUsername(username);
    await loginPage.enterPassword(password);
    await loginPage.clickLoginButton();
    await this.driver.sleep(500);

    const title = await productsPage.getTitle();
    if (title !== ENV.expected.loginSuccessTitle) {
      throw new Error(`Expected "${ENV.expected.loginSuccessTitle}" but got "${title}"`);
    }

    await screenshotPage.takeAndCompareFullScreenshot('tc01_login_success.png');
    console.log('TC-01 PASSED: Login Success');
  });

  it('TC-02: Login Negative - Invalid Username', async function () {
    const { loginPage, screenshotPage } = this;
    // Mengambil username dari  invalid dan password dari  valid
    const { username } = ENV.users.invalid;
    const { password } = ENV.users.valid;

    await loginPage.open();
    await loginPage.enterUsername(username);
    await loginPage.enterPassword(password);
    await loginPage.clickLoginButton();
    await this.driver.sleep(500);

    const errorMsg = await loginPage.getErrorMessage();
    const expectedError = 'Epic sadface: Username and password do not match any user in this service';
    
    if (!errorMsg || !errorMsg.includes(expectedError)) {
      throw new Error(`Expected error containing "${expectedError}" but got "${errorMsg}"`);
    }

    await screenshotPage.takeAndCompareFullScreenshot('tc02_login_invalid_username.png');
    console.log('TC-02 PASSED: Login Negative - Invalid Username');
  });

  it('TC-03: Login Negative - Wrong Password', async function () {
    const { loginPage, screenshotPage } = this;
    // Mengambil username dari  valid dan password dari  invalid
    const { username } = ENV.users.valid;
    const { password } = ENV.users.invalid;

    await loginPage.open();
    await loginPage.enterUsername(username);
    await loginPage.enterPassword(password);
    await loginPage.clickLoginButton();
    await this.driver.sleep(500);

    const errorMsg = await loginPage.getErrorMessage();
    const expectedError = 'Epic sadface: Username and password do not match any user in this service';
    
    if (!errorMsg || !errorMsg.includes(expectedError)) {
      throw new Error(`Expected error containing "${expectedError}" but got "${errorMsg}"`);
    }

    await screenshotPage.takeAndCompareFullScreenshot('tc03_login_wrong_password.png');
    console.log('TC-03 PASSED: Login Negative - Wrong Password');
  });

  it('TC-04: Login Negative - Locked Out User', async function () {
    const { loginPage, screenshotPage } = this;
    const { username, password } = ENV.users.lockedOut;

    await loginPage.open();
    await loginPage.enterUsername(username);
    await loginPage.enterPassword(password);
    await loginPage.clickLoginButton();
    await this.driver.sleep(500);

    const errorMsg = await loginPage.getErrorMessage();
    const expectedError = 'Epic sadface: Sorry, this user has been locked out';
    
    if (!errorMsg || !errorMsg.includes(expectedError)) {
      throw new Error(`Expected error containing "${expectedError}" but got "${errorMsg}"`);
    }

    await screenshotPage.takeAndCompareFullScreenshot('tc04_login_locked_out.png');
    console.log('TC-04 PASSED: Login Negative - Locked Out User');
  });
});