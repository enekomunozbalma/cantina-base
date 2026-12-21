import { test, expect } from "@playwright/test"; 
test ("el titulo es el de la pagina", async ({ page }) => {
    await page.goto("/"); 
    await expect(page).toHaveTitle("Cantina del instituto"); 
}); 

test("el encabezado no cambia", async ({ page }) => {
    await page.goto("/"); 
    await expect(page.locator("header")).toHaveScreenshot("header.png"); 
}); 