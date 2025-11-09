import { test, expect, Locator } from '@playwright/test';
import { SauceAbstractDemo } from '../../src/pages/abstract-saucedemo';
import { SauceDemo } from '../../src/pages/saucedemo-page';

test('abstractdemo', async ({ page }) => {
    const demo = new SauceDemo(page);
    const abs = new SauceAbstractDemo(page);
    await page.goto('https://www.saucedemo.com');
    await abs.fill('#user-name', 'standard_user');
    await abs.fill('#password', 'secret_sauce');
    await demo.clickLoginButton();
    await page.screenshot({ path: 'landing-page.png', fullPage: true });
})