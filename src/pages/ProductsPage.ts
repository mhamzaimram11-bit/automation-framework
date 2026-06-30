import { Page } from 'playwright';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  private readonly pageTitle = '.title';
  private readonly cartBadge = '.shopping_cart_badge';

  constructor(page: Page) {
    super(page);
  }

  async isLoaded(): Promise<boolean> {
    return this.isVisible(this.pageTitle);
  }

  async getTitle(): Promise<string> {
    return this.getText(this.pageTitle);
  }

  private addToCartSelector(productName: string): string {
    const slug = productName.toLowerCase().replace(/\s+/g, '-');
    return `[data-test="add-to-cart-${slug}"]`;
  }

  async addProductToCart(productName: string): Promise<void> {
    await this.clickElement(this.addToCartSelector(productName));
  }

  async getCartCount(): Promise<string> {
    return this.getText(this.cartBadge);
  }
}
