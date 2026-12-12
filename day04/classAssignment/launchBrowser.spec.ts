import test, { chromium } from "@playwright/test";

test("To verify the browser function", async ({ page }) => {
/*     //To launch browser
    const browser = await chromium.launch();
    //To create a new browser context
    const context = await browser.newContext();
    //To create a new page in the browser context
    const page = await context.newPage(); */
    //Load the url
    await page.goto("https://leafground.com/input.xhtml");
    await page.getByPlaceholder("Babu Manickam").fill("Leela");
}) 