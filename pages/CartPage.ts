import { type Locator, type Page } from '@playwright/test';

// Elemente und Aktionen im Warenkorb.
export class CartPage {
  // Warenkorbzeilen und Navigation.
  readonly items: Locator;
  readonly continueShoppingButton: Locator;
  readonly checkoutButton: Locator;

  constructor(readonly page: Page) {
    this.items = page.locator('.cart_item');
    this.continueShoppingButton = page.getByTestId('continue-shopping');
    this.checkoutButton = page.getByTestId('checkout');
  }

  item(name: string) {
    return this.items.filter({ hasText: name });
  }

  async removeItem(name: string) {
    await this.item(name).getByRole('button', { name: 'Remove' }).click();
  }
}
