import { test, expect } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';
import { loginAsStandardUser } from './helpers';

// Menüaktionen.
test.describe('Navigation und Sitzung', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsStandardUser(page);
  });

  test('TC-NAV-001 @P2: Warenkorb zurücksetzen', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.addItem('Sauce Labs Backpack');
    await expect(inventory.cartBadge).toHaveText('1');

    await inventory.menuButton.click();
    await page.getByTestId('reset-sidebar-link').click();

    await expect(inventory.cartBadge).toHaveCount(0);
    await inventory.openCart();
    await expect(page.locator('.cart_item')).toHaveCount(0);
  });

  test('TC-NAV-002 @P2: Abmelden', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.menuButton.click();
    await page.getByTestId('logout-sidebar-link').click();

    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByTestId('login-button')).toBeVisible();
  });
});
