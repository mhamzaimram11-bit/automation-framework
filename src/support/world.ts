import { World, IWorldOptions, setWorldConstructor } from '@cucumber/cucumber';
import { BrowserContext, Page } from 'playwright';
import { ApiClient, ApiResponse } from './api-client';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

/**
 * CustomWorld is shared per-scenario state for Cucumber.
 * It carries the Playwright page/context for UI scenarios, the ApiClient
 * for API scenarios, page object instances, and the last API response so
 * "When" and "Then" steps can communicate without globals.
 */
export class CustomWorld extends World {
  // Playwright
  page!: Page;
  context!: BrowserContext;

  // Page Objects (lazily assigned by step definitions)
  loginPage!: LoginPage;
  productsPage!: ProductsPage;
  cartPage!: CartPage;
  checkoutPage!: CheckoutPage;

  // API
  api: ApiClient;
  responseData!: ApiResponse;

  constructor(options: IWorldOptions) {
    super(options);
    this.api = new ApiClient();
  }
}

setWorldConstructor(CustomWorld);
