import { Page } from 'playwright';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  private readonly checkoutButton = '[data-test="checkout"]';

  constructor(page: Page) {
    super(page);
  }

  async goToCheckout(): Promise<void> {
    await this.clickElement(this.checkoutButton);
  }
}
