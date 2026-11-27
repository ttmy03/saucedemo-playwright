import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { InventoryPage } from '../pages/InventoryPage';
import { loginAsStandardUser } from './helpers';

// Warenkorb und Checkout.
test.describe('Warenkorb und Checkout', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsStandardUser(page);
  });

  test('TC-CART-001 @P1: Warenkorbpositionen ändern', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.addItem('Sauce Labs Backpack');
    await inventory.addItem('Sauce Labs Bike Light');
    await inventory.openCart();

    const cart = new CartPage(page);
    await expect(cart.items).toHaveCount(2);
    await expect(cart.item('Sauce Labs Backpack')).toBeVisible();
    await expect(cart.item('Sauce Labs Bike Light')).toBeVisible();

    await cart.removeItem('Sauce Labs Bike Light');
    await expect(cart.items).toHaveCount(1);
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
    await cart.continueShoppingButton.click();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventory.items).toHaveCount(6);
  });

  test('TC-CART-002 @P2: Checkout abbrechen', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.addItem('Sauce Labs Backpack');
    await inventory.openCart();

    const cart = new CartPage(page);
    await cart.checkoutButton.click();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await page.getByTestId('cancel').click();

    await expect(page).toHaveURL(/cart\.html/);
    await expect(cart.items).toHaveCount(1);
  });

  test('TC-CHK-001 @P1: Pflichtfelder leer', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.addItem('Sauce Labs Backpack');
    await inventory.openCart();
    await page.getByTestId('checkout').click();

    const checkout = new CheckoutPage(page);
    await checkout.continueButton.click();
    await expect(page.getByTestId('error')).toContainText('First Name is required');

    await checkout.firstName.fill('Ada');
    await checkout.continueButton.click();
    await expect(page.getByTestId('error')).toContainText('Last Name is required');

    await checkout.lastName.fill('Lovelace');
    await checkout.continueButton.click();
    await expect(page.getByTestId('error')).toContainText('Postal Code is required');
  });

  // Mindestlänge aus der beobachteten Pflichtfeldregel: 0 wird abgewiesen, 1 akzeptiert.
  test('TC-CHK-002 @P1: ein Zeichen je Pflichtfeld', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.addItem('Sauce Labs Backpack');
    await inventory.openCart();
    await page.getByTestId('checkout').click();

    const checkout = new CheckoutPage(page);
    await checkout.firstName.fill('A');
    await checkout.lastName.fill('B');
    await checkout.postalCode.fill('1');
    await checkout.continueButton.click();

    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Backpack');
  });

  test('TC-CHK-003 @P1: Bestellung und Summen', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.addItem('Sauce Labs Backpack');
    await inventory.openCart();
    await page.getByTestId('checkout').click();

    const checkout = new CheckoutPage(page);
    await checkout.fillCustomerDetails();
    await checkout.continueButton.click();

    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Backpack');
    // $29.99 plus 8 % Steuer ergibt $32.39.
    await expect(page.getByTestId('subtotal-label')).toHaveText('Item total: $29.99');
    await expect(page.getByTestId('tax-label')).toHaveText('Tax: $2.40');
    await expect(page.getByTestId('total-label')).toHaveText('Total: $32.39');

    await checkout.finishButton.click();
    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
    await page.getByTestId('back-to-products').click();
    await expect(page).toHaveURL(/inventory\.html/);
  });
});
