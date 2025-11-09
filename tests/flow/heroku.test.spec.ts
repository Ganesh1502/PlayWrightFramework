import { test, expect } from '@playwright/test';
import { HerokuLoginPage } from '../../src/pages/heroku-login-page';
import { SecurePage } from '../../src/pages/heroku-secure-page';

test('Scenario1: Navigate to New Launches page and verify the secure message', async ({ page }) => {
    const homePage = new HerokuLoginPage(page);
    const securePage = new SecurePage(page);
    await page.goto('https://the-internet.herokuapp.com/login');
    await homePage.enterUserName();
    await homePage.enterPassword();
    await homePage.clickLogin();
    await page.waitForTimeout(1000);
    await securePage.verifySuccessMsg();
});

test('Scenario 2: Login with wrong credential and check the functinality of HasWith', async ({ page }) => {
    const homePage = new HerokuLoginPage(page);
    const securePage = new SecurePage(page);
    await page.goto('https://the-internet.herokuapp.com/login');
    await homePage.enterUserName('wrongName');
    await homePage.enterPassword();
    await homePage.clickLogin();
    await page.waitForTimeout(1000);
    await homePage.verifySuccessMsg();
});