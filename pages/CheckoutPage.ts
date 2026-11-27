import { type Locator, type Page } from '@playwright/test';

// Felder und Aktionen des Checkouts.
export class CheckoutPage {
  // Lieferdaten und Checkout-Schritte.
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly finishButton: Locator;

  constructor(readonly page: Page) {
    this.firstName = page.getByTestId('firstName');
    this.lastName = page.getByTestId('lastName');
    this.postalCode = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.cancelButton = page.getByTestId('cancel');
    this.finishButton = page.getByTestId('finish');
  }

  // Beispieldaten für einen erfolgreichen Checkout.
  async fillCustomerDetails() {
    await this.firstName.fill('Ada');
    await this.lastName.fill('Lovelace');
    await this.postalCode.fill('10115');
  }
}
