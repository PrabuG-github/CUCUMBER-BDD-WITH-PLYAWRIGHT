import { Given, When, Then } from '@cucumber/cucumber';
import { CustomWorld } from '../support/custom-world';
import { expect } from 'playwright/test';

Given<CustomWorld>('the user navigates to the SauceDemo login page', async function () {
  if (!this.loginPage) {
    throw new Error('LoginPage has not been initialized in CustomWorld.');
  }
  await this.loginPage.open();
  const isLoaded = await this.loginPage.isLoaded();
  expect(isLoaded).toBeTruthy();
});

When<CustomWorld>('the user enters username {string} and password {string}', async function (username: string, password: string) {
  if (!this.loginPage) {
    throw new Error('LoginPage has not been initialized in CustomWorld.');
  }
  await this.loginPage.fill('[data-test="username"]', username);
  await this.loginPage.fill('[data-test="password"]', password);
});

When<CustomWorld>('clicks the login button', async function () {
  if (!this.loginPage) {
    throw new Error('LoginPage has not been initialized in CustomWorld.');
  }
  await this.loginPage.click('[data-test="login-button"]');
});

Then<CustomWorld>('the user should be redirected to the products catalog page', async function () {
  if (!this.productsPage) {
    throw new Error('ProductsPage has not been initialized in CustomWorld.');
  }
  await this.productsPage.waitForURL(/.*inventory\.html/);
  const isLoaded = await this.productsPage.isLoaded();
  expect(isLoaded).toBeTruthy();
});

Then<CustomWorld>('the page header should display {string}', async function (expectedHeader: string) {
  if (!this.productsPage) {
    throw new Error('ProductsPage has not been initialized in CustomWorld.');
  }
  const actualHeader = await this.productsPage.getHeaderTitle();
  expect(actualHeader).toBe(expectedHeader);
});

Then<CustomWorld>('an error message should be displayed saying {string}', async function (expectedErrorMessage: string) {
  if (!this.loginPage) {
    throw new Error('LoginPage has not been initialized in CustomWorld.');
  }
  const isErrorVisible = await this.loginPage.isErrorDisplayed();
  expect(isErrorVisible).toBeTruthy();
  const actualErrorMessage = await this.loginPage.getErrorMessage();
  expect(actualErrorMessage).toBe(expectedErrorMessage);
});
