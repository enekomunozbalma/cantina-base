# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pagina.spec.js >> el encabezado no cambia
- Location: e2e\pagina.spec.js:7:1

# Error details

```
Error: expect(locator).toHaveScreenshot(expected) failed

Locator: locator('heder')
Timeout: 5000ms
  Timeout 5000ms exceeded.

  Snapshot: header.png

Call log:
  - Expect "toHaveScreenshot(header.png)" locator('heder') with timeout 5000ms
    - generating new stable screenshot expectation
  - waiting for locator('heder')
  - Timeout 5000ms exceeded.

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - heading "Cantina del instituto" [level=1] [ref=e3]
    - paragraph [ref=e4]: Bocadillos en el recreo. El precio de carta es sin IVA.
  - main [ref=e5]:
    - generic [ref=e6]:
      - heading "Carta" [level=2] [ref=e7]
      - list [ref=e8]:
        - listitem [ref=e9]: Café, 120 céntimos.
        - listitem [ref=e10]: Bocadillo, 350 céntimos.
        - listitem [ref=e11]: Zumo, 150 céntimos.
    - generic [ref=e12]:
      - heading "La cuenta" [level=2] [ref=e13]
      - paragraph [ref=e14]: El bocadillo, con el 10 % de IVA, sale en la línea de abajo.
      - paragraph [ref=e15]: "Total: 3,85 €"
  - contentinfo [ref=e16]:
    - paragraph [ref=e17]: Abierto en el recreo de la mañana.
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test"; 
  2  | test ("el titulo es el de la pagina", async ({ page }) => {
  3  |     await page.goto("/"); 
  4  |     await expect(page).toHaveTitle("Cantina del instituto"); 
  5  | }); 
  6  | 
  7  | test("el encabezado no cambia", async ({ page }) => {
  8  |     await page.goto("/"); 
> 9  |     await expect(page.locator("heder")).toHaveScreenshot("header.png"); 
     |                                         ^ Error: expect(locator).toHaveScreenshot(expected) failed
  10 | }); 
```