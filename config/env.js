const ENV = {
  // Base URL for application under test
  baseUrl: 'https://www.saucedemo.com/',

  // Test users for SauceDemo
  users: {
    valid: {
      username: 'standard_user',
      password: 'secret_sauce'
    },
    lockedOut: {
      username: 'locked_out_user',
      password: 'secret_sauce'
    },
    // TAMBAHAN USER INVALID
    invalid: {
      username: 'invalid_user',
      password: 'wrong_password'
    }
  },

  // Expected values for assertions
  expected: {
    loginSuccessTitle: 'Products'
  },

   
  checkoutData: {
    firstName: 'mananda',
    lastName: 'sinaga',
    postalCode: '12345'
  },

  // Timeouts in milliseconds
  timeouts: {
    implicitWait: 10000,
    explicitWait: 5000,
    pageLoadTimeout: 30000
  }
};

module.exports = ENV;