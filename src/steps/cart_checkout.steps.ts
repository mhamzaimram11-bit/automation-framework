import { When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from 'chai';
import { CustomWorld } from '../support/world';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

When('I add {string} to the cart', async function (this: CustomWorld, productName: string) {
  await this.productsPage.addProductToCart(productName);
});

When(
  'I add the following products to the cart:',
  async function (this: CustomWorld, table: DataTable) {
    const products = table.raw().map((row) => row[0]);
    for (const product of products) {
      await this.productsPage.addProductToCart(product);
    }
  }
);

Then('the cart badge should show {string} item', async function (this: CustomWorld, count: string) {
  const badge = await this.productsPage.getCartCount();
  expect(badge).to.equal(count);
});

When(
  'I proceed to checkout with the following details:',
  async function (this: CustomWorld, table: DataTable) {
    const details = table.hashes()[0];

    this.cartPage = new CartPage(this.page);
    await this.cartPage.goToCheckout();

    this.checkoutPage = new CheckoutPage(this.page);
    await this.checkoutPage.fillInfo(details.firstName, details.lastName, details.postalCode);
    await this.checkoutPage.finish();
  }
);

Then(
  'I should see the order confirmation message {string}',
  async function (this: CustomWorld, message: string) {
    const actual = await this.checkoutPage.getConfirmationMessage();
    expect(actual).to.equal(message);
  }
);
