import { test, expect } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';
import { loginAsStandardUser } from './helpers';

// Katalog, Produktdetails und Warenkorbaktionen.
test.describe('Produktkatalog', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsStandardUser(page);
  });

  test('TC-CAT-001 @P2: Produktliste', async ({ page }) => {
    const inventory = new InventoryPage(page);
    const names = await inventory.itemNames.allTextContents();

    expect(names.length).toBeGreaterThan(0);
    expect(names.every(name => name.trim().length > 0)).toBe(true);
    await expect(inventory.items).toHaveCount(names.length);
  });

  test('TC-CAT-002 @P2: Sortierung', async ({ page }) => {
    const inventory = new InventoryPage(page);
    const prices = page.getByTestId('inventory-item-price');

    // Die aktuellen Namen und Preise dienen als dynamische Vergleichsbasis.
    // So muss die erwartete Liste bei neuen Produkten nicht angepasst werden.
    const namesAtStart = await inventory.itemNames.allTextContents();

    // Dollarzeichen entfernen und Preistext in Zahlen umwandeln.
    const readPrices = async () =>
      (await prices.allTextContents()).map(price => Number(price.replace('$', '')));
    const pricesAtStart = await readPrices();

    // Zuerst nach Namen absteigend sortieren und mit der erwarteten Reihenfolge vergleichen.
    await inventory.sortSelect.selectOption('za');
    await expect(inventory.itemNames).toHaveText(
      [...namesAtStart].sort((a, b) => b.localeCompare(a)),
    );

    // Danach Preise aufsteigend sortieren; der Zahlenvergleich verhindert eine Textsortierung.
    await inventory.sortSelect.selectOption('lohi');
    expect(await readPrices()).toEqual([...pricesAtStart].sort((a, b) => a - b));

    // Die umgekehrte Preisreihenfolge prüft die Sortierung vom höchsten zum niedrigsten Preis.
    await inventory.sortSelect.selectOption('hilo');
    expect(await readPrices()).toEqual([...pricesAtStart].sort((a, b) => b - a));

    // Zum Schluss Namen aufsteigend sortieren und ebenfalls mit der Ausgangsliste vergleichen.
    await inventory.sortSelect.selectOption('az');
    await expect(inventory.itemNames).toHaveText(
      [...namesAtStart].sort((a, b) => a.localeCompare(b)),
    );
  });

  test('TC-CAT-003 @P2: Produktdetails', async ({ page }) => {
    const inventory = new InventoryPage(page);
    const itemCount = await inventory.items.count();

    await inventory.openItem('Sauce Labs Backpack');

    await expect(page).toHaveURL(/inventory-item\.html\?id=4/);
    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
    await expect(page.getByText('$29.99', { exact: true })).toBeVisible();
    await page.getByTestId('back-to-products').click();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventory.items).toHaveCount(itemCount);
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
