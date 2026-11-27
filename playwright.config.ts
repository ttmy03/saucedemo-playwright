import { defineConfig, devices } from '@playwright/test';

// Playwright-Konfiguration.
export default defineConfig({
  // Tests liegen im Ordner tests/.
  testDir: './tests',
  fullyParallel: true,

  // CI-Schutz und Wiederholungen.
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  // Terminalausgabe und HTML-Bericht.
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],

  // Gemeinsame Browser-Einstellungen.
  use: {
    // BASE_URL kann für eine andere Testumgebung gesetzt werden.
    baseURL: process.env.BASE_URL ?? 'https://www.saucedemo.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    testIdAttribute: 'data-test',
  },

  // Browser-Matrix.
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
