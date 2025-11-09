import { test, expect, Locator } from '@playwright/test'

/*
Element Assertion on GitLab Login Page Using Playwright TypeScript
Shadow-root element closed - this will not work in automation.
*/
test('Text-Based Locators & nth Locators', async ({ page }) => {
    await page.goto('https://gitlab.com/users/sign_in');
    await page.waitForTimeout(5000);
    await page.waitForSelector('//input[@type="checkbox"]');
    await page.locator("//input[@type='checkbox']").click();
    // assert the visibility of username and password
    // use getByLabel
    const userNameLabel: Locator = await page.getByLabel('Username or primary email');
    const passwordLabel: Locator = await page.getByLabel('Password');
    userNameLabel.isVisible();
    passwordLabel.isVisible();
    //Dynamic XPath to extract and log label or heading text for validation.
    const xpathUserNamer: Locator = await page.locator('//div[@class="form-group"]');
    const headerText = xpathUserNamer.innerText();
    console.log(headerText);

})
