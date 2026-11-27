# SauceDemo Playwright Tests

Kleine TypeScript-Regressionstests für den SauceDemo-Webshop. Die Fälle decken Login, Katalog, Warenkorb, Checkout und Menü ab. Sie laufen in Chromium, Firefox und WebKit.

## Starten

```bash
npm ci
npx playwright install
npm test
```

Nur Chromium im sichtbaren Browser starten:

```bash
npm run test:chromium -- --headed
```

Den HTML-Bericht öffnen:

```bash
npm run report
```

UI Test Öffnen
```bash
npx playwright test --ui
```

Die Tests verwenden `standard_user` / `secret_sauce`. Checkout-Daten sind Beispieldaten; es wird keine echte Bestellung ausgelöst. Für Testbasis, Prioritäten und Zuordnung der Testfälle siehe [Testkonzept](docs/testkonzept.md).
