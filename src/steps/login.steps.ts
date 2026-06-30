import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from 'chai';
import { CustomWorld } from '../support/world';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';

Given('I am on the SauceDemo login page', async function (this: CustomWorld) {
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.open();
});

Given('I am logged in as {string}', async function (this: CustomWorld, username: string) {
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.open();
  await this.loginPage.login(username, 'secret_sauce');
  this.productsPage = new ProductsPage(this.page);
});

When(
  'I login with username {string} and password {string}',
  async function (this: CustomWorld, username: string, password: string) {
    await this.loginPage.login(username, password);
  }
);

Then('I should be redirected to the products page', async function (this: CustomWorld) {
  this.productsPage = new ProductsPage(this.page);
  const loaded = await this.productsPage.isLoaded();
  expect(loaded).to.be.true;
});

Then('I should see the page title {string}', async function (this: CustomWorld, title: string) {
  const actual = await this.productsPage.getTitle();
  expect(actual).to.equal(title);
});

Then('I should see an error message {string}', async function (this: CustomWorld, message: string) {
  const actual = await this.loginPage.getErrorMessage();
  expect(actual).to.include(message);
});
