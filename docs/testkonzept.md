Testkonzept

Testbasis: Aufgabenblatt und sichtbares Verhalten von SauceDemo. Getestet werden Login, Katalog, Warenkorb, Checkout und Menü als UI-Regression in Chromium, Firefox und WebKit.

*riorität/Risiko: P1 für Login, Warenkorb und Checkout; P2 für Katalog und Navigation; P3 für das Schließen der Fehlermeldung. Ein Fehler in Login, Warenkorb oder Checkout kann den Kauf verhindern oder verfälschen. Der öffentliche Demoshop ist eine externe Abhängigkeit.

Testentwurf: Loginfälle decken gültige, gesperrte, falsche und leere Zugangsdaten ab. Beim Checkout prüft `TC-CHK-001` leere Pflichtfelder und `TC-CHK-002` die Grenze von 0 zu 1 Zeichen. Für maximale Feldlängen gibt es keine Vorgabe.

| Bereich | Testfälle |
|---|---|
| Login | `TC-AUTH-001`–`006` |
| Katalog | `TC-CAT-001`–`004` |
| Warenkorb | `TC-CART-001`–`002` |
| Checkout | `TC-CHK-001`–`003` |
| Menü | `TC-NAV-001`–`002` |

Alle P1-Fälle sollen in den drei Browsern bestehen. Ausführen mit `npm test`; der Laufbericht liegt in `playwright-report/`.
