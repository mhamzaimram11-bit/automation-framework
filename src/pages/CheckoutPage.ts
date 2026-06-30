import { Page } from 'playwright';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  private readonly firstNameInput = '[data-test="firstName"]';
  private readonly lastNameInput = '[data-test="lastName"]';
  private readonly postalCodeInput = '[data-test="postalCode"]';
  private readonly continueButton = '[data-test="continue"]';
  private readonly finishButton = '[data-test="finish"]';
  private readonly confirmationHeader = '.complete-header';

  constructor(page: Page) {
    super(page);
  }

  async fillInfo(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.fillElement(this.firstNameInput, firstName);
    await this.fillElement(this.lastNameInput, lastName);
    await this.fillElement(this.postalCodeInput, postalCode);
    await this.clickElement(this.continueButton);
  }

  async finish(): Promise<void> {
    await this.clickElement(this.finishButton);
  }

  async getConfirmationMessage(): Promise<string> {
    return this.getText(this.confirmationHeader);
  }
}
