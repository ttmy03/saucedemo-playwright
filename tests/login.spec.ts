import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { PASSWORD, STANDARD_USER } from './helpers';

// Login-Fälle.
test.describe('Anmeldung', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('TC-AUTH-001 @P1: Login mit Standardbenutzer', async ({ page }) => {
    await loginPage.login(STANDARD_USER, PASSWORD);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByTestId('title')).toHaveText('Products');
    await expect(page.getByTestId('inventory-item')).toHaveCount(6);
  });

  test('TC-AUTH-002 @P2: gesperrter Benutzer', async () => {
    await loginPage.login('locked_out_user', PASSWORD);

    await loginPage.expectError('locked out');
  });

  test('TC-AUTH-003 @P1: falsches Passwort', async () => {
    await loginPage.login(STANDARD_USER, 'wrong_password');

    await loginPage.expectError('Username and password do not match');
  });

  test('TC-AUTH-004 @P1: Benutzername fehlt', async () => {
    await loginPage.login('', PASSWORD);

    await loginPage.expectError('Username is required');
  });

  test('TC-AUTH-005 @P1: Passwort fehlt', async () => {
    await loginPage.login(STANDARD_USER, '');

    await loginPage.expectError('Password is required');
  });

  test('TC-AUTH-006 @P3: Fehlermeldung schließen', async () => {
    await loginPage.login('', PASSWORD);
    await loginPage.expectError('Username is required');
    await loginPage.page.getByRole('button', { name: 'Dismiss error' }).click();

    await expect(loginPage.errorMessage).toBeHidden();
  });
});
