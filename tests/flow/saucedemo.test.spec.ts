import { test, expect } from '@playwright/test';
import { SauceDemo } from '../../src/pages/saucedemo-page';



test('encapsulation demo', async ({ page }) => {
    const demo = new SauceDemo(page);
    await page.goto('https://www.saucedemo.com');
    await demo.enterUserName();
    await demo.enterPassword();
    await demo.clickLoginButton();
})
