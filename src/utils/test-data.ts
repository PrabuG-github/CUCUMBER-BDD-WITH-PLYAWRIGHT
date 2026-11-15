export const TestData = {
  users: {
    standard: {
      username: 'standard_user',
      password: process.env.TEST_PASSWORD || 'secret_sauce'
    },
    lockedOut: {
      username: 'locked_out_user',
      password: process.env.TEST_PASSWORD || 'secret_sauce'
    },
    problem: {
      username: 'problem_user',
      password: process.env.TEST_PASSWORD || 'secret_sauce'
    },
    invalid: {
      username: 'invalid_user',
      password: 'wrong_password'
    }
  },
  products: {
    backpack: 'Sauce Labs Backpack',
    bikeLight: 'Sauce Labs Bike Light',
    boltTShirt: 'Sauce Labs Bolt T-Shirt'
  },
  messages: {
    lockedOutError: 'Epic sadface: Sorry, this user has been locked out.',
    usernameRequired: 'Epic sadface: Username is required',
    passwordRequired: 'Epic sadface: Password is required',
    invalidCredentials: 'Epic sadface: Username and password do not match any user in this service'
  }
};

