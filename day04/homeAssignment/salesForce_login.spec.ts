import test, {chromium} from "@playwright/test";

test ("To automate salesfoce login", async({ page }) => {
    await page.goto("https://login.salesforce.com/");
    await page.getByRole('link', { name: 'Log In with Username' }).isVisible();
    await page.getByRole('link', { name: 'Log In with Username' }).click();
    await page.getByRole('textbox', { name: 'Username' }).isVisible();
    await page.getByRole('textbox', { name: 'Username' }).fill("leeladhanabal@gmail.com");
    await page.getByRole('button', { name: 'Log In' }).isVisible();
    await page.getByRole('button', { name: 'Log In' }).click();
    await page.getByRole('textbox', { name: 'Password' }).isVisible();
    await page.getByRole('textbox', { name: 'Password' }).fill("welcome123");
    await page.getByLabel('Remember me').isVisible();
    await page.getByLabel('Remember me').check();
    await page.getByRole('button', { name: 'Log In' }).isVisible();
    await page.getByRole('button', { name: 'Log In' }).click();

    //Negative scenario
    await page.getByText("Error: Please check your username and password").isVisible();
}
)