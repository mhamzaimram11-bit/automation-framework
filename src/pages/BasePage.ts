import { Page } from 'playwright';

/**
 * BasePage centralizes low-level Playwright interactions so individual
 * page objects only need to describe locators and business actions,
 * not raw Playwright API calls. This is the foundation of the POM pattern.
 */
export class BasePage {
  constructor(protected page: Page) {}

  protected async clickElement(selector: string): Promise<void> {
    await this.page.locator(selector).click();
  }

  protected async fillElement(selector: string, value: string): Promise<void> {
    await this.page.locator(selector).fill(value);
  }

  protected async getText(selector: string): Promise<string> {
    const text = await this.page.locator(selector).textContent();
    return (text || '').trim();
  }

  protected async isVisible(selector: string): Promise<boolean> {
    return this.page.locator(selector).isVisible();
  }
}
