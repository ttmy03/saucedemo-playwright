import { type Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

// Öffentliche Zugangsdaten aus der SauceDemo-Demoseite.
export const STANDARD_USER = 'standard_user';
export const PASSWORD = 'secret_sauce';

// Gemeinsamer Login für Tests, die im Katalog starten.
export async function loginAsStandardUser(page: Page) {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(STANDARD_USER, PASSWORD);
}
