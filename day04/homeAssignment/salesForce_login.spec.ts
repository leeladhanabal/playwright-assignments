import test, {chromium} from "@playwright/test";

test ("To automate salesfoce login with valid credentials", async({ page }) => {
    await page.goto("https://login.salesforce.com/");
    await page.getByRole('link', { name: 'Log In with Username' }).isVisible();
    await page.getByRole('link', { name: 'Log In with Username' }).click();
    await page.getByRole('textbox', { name: 'Username' }).isVisible();
    await page.getByRole('textbox', { name: 'Username' }).fill("leeladhanabal.15b2a1b9ec3e@agentforce.com");
    await page.getByRole('button', { name: 'Log In' }).isVisible();
    await page.getByRole('button', { name: 'Log In' }).click();
    await page.getByRole('textbox', { name: 'Password' }).isVisible();
    await page.getByRole('textbox', { name: 'Password' }).fill("welcome123");
    await page.getByLabel('Remember me').isVisible();
    await page.getByLabel('Remember me').check();
    await page.getByRole('button', { name: 'Log In' }).isVisible();
    await page.getByRole('button', { name: 'Log In' }).click();
    await page.waitForTimeout(8000);
    await page.getByAltText('User').click();
    await page.getByRole('link', { name: 'Log Out' }).isVisible();  
}
)

test ("To automate salesfoce login with invalid credentials", async({ page }) => {
    await page.goto("https://login.salesforce.com/");
    await page.getByRole('link', { name: 'Log In with Username' }).isVisible();
    await page.getByRole('link', { name: 'Log In with Username' }).click();
    await page.getByRole('textbox', { name: 'Username' }).isVisible();
    await page.getByRole('textbox', { name: 'Username' }).fill("leeladhanabal.15b2a1b9ec3e@agentforce.com");
    await page.getByRole('button', { name: 'Log In' }).isVisible();
    await page.getByRole('button', { name: 'Log In' }).click();
    await page.getByRole('textbox', { name: 'Password' }).isVisible();
    await page.getByRole('textbox', { name: 'Password' }).fill("welcome");
    await page.getByLabel('Remember me').isVisible();
    await page.getByLabel('Remember me').check();
    //Negative scenario
    await page.getByText("Error: Please check your username and password").isVisible();
}
)