import { test, expect } from "@playwrigth/test"; 
test ("el titulo es el de la pagina", async ({ page }) => {
    await page.goto("/"); 
    await expect(page).toHaveTitle("Cantina del instituto"); 
}); 