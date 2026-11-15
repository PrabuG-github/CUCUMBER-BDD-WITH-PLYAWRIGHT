import { Given, When, Then } from '@cucumber/cucumber';
import { CustomWorld } from '../support/custom-world';
import { expect } from 'playwright/test';

Given<CustomWorld>('the products catalog contains at least {int} item', async function (minCount: number) {
  if (!this.productsPage) {
    throw new Error('ProductsPage has not been initialized in CustomWorld.');
  }
  const count = await this.productsPage.getProductCount();
  expect(count).toBeGreaterThanOrEqual(minCount);
});

When<CustomWorld>('the user adds {string} to the shopping cart', async function (productName: string) {
  if (!this.productsPage) {
    throw new Error('ProductsPage has not been initialized in CustomWorld.');
  }
  await this.productsPage.addProductToCart(productName);
});

Then<CustomWorld>('the shopping cart badge count should be {int}', async function (expectedCount: number) {
  if (!this.productsPage) {
    throw new Error('ProductsPage has not been initialized in CustomWorld.');
  }
  const actualCount = await this.productsPage.getCartItemCount();
  expect(actualCount).toBe(expectedCount);
});

When<CustomWorld>('the user opens the navigation menu and clicks logout', async function () {
  if (!this.productsPage) {
    throw new Error('ProductsPage has not been initialized in CustomWorld.');
  }
  await this.productsPage.logout();
});

Then<CustomWorld>('the user should be returned to the login page', async function () {
  if (!this.loginPage) {
    throw new Error('LoginPage has not been initialized in CustomWorld.');
  }
  await this.loginPage.waitForURL(/.*(saucedemo\.com\/?|\/)$/);
  const isLoaded = await this.loginPage.isLoaded();
  expect(isLoaded).toBeTruthy();
});
