import { test, expect } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';
import { loginAsStandardUser } from './helpers';

// Erwartete Reihenfolge der Standardsortierung.
const alphabeticalNames = [
  'Sauce Labs Backpack',
  'Sauce Labs Bike Light',
  'Sauce Labs Bolt T-Shirt',
  'Sauce Labs Fleece Jacket',
  'Sauce Labs Onesie',
  'Test.allTheThings() T-Shirt (Red)',
];

// Katalog, Produktdetails und Warenkorbaktionen.
test.describe('Produktkatalog', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsStandardUser(page);
  });

  test('TC-CAT-001 @P2: Produktliste', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await expect(inventory.items).toHaveCount(6);
    await expect(inventory.itemNames).toHaveText(alphabeticalNames);
  });

  test('TC-CAT-002 @P2: Sortierung', async ({ page }) => {
    const inventory = new InventoryPage(page);
    const prices = page.getByTestId('inventory-item-price');

    await inventory.sortSelect.selectOption('za');
    await expect(inventory.itemNames).toHaveText([...alphabeticalNames].reverse());

    // Als Zahlen vergleichen, damit z. B. 9.99 nicht lexikografisch sortiert wird.
    await inventory.sortSelect.selectOption('lohi');
    const ascendingPrices = await prices.allTextContents();
    expect(ascendingPrices.map(price => Number(price.replace('$', '')))).toEqual([
      7.99, 9.99, 15.99, 15.99, 29.99, 49.99,
    ]);

    await inventory.sortSelect.selectOption('hilo');
    const descendingPrices = await prices.allTextContents();
    expect(descendingPrices.map(price => Number(price.replace('$', '')))).toEqual([
      49.99, 29.99, 15.99, 15.99, 9.99, 7.99,
    ]);

    await inventory.sortSelect.selectOption('az');
    await expect(inventory.itemNames).toHaveText(alphabeticalNames);
  });

  test('TC-CAT-003 @P2: Produktdetails', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.openItem('Sauce Labs Backpack');

    await expect(page).toHaveURL(/inventory-item\.html\?id=4/);
    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
    await expect(page.getByText('$29.99', { exact: true })).toBeVisible();
    await page.getByTestId('back-to-products').click();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventory.items).toHaveCount(6);
  });

  test('TC-CAT-004 @P1: Produkt in den Warenkorb legen', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.addItem('Sauce Labs Backpack');
    await expect(inventory.cartBadge).toHaveText('1');
    await expect(inventory.item('Sauce Labs Backpack').getByRole('button', { name: 'Remove' })).toBeVisible();

    await inventory.removeItem('Sauce Labs Backpack');
    await expect(inventory.cartBadge).toHaveCount(0);
    await expect(inventory.item('Sauce Labs Backpack').getByRole('button', { name: 'Add to cart' })).toBeVisible();
  });
});
