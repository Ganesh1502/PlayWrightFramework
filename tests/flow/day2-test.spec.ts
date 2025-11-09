import { test, expect, Locator } from '@playwright/test';
import { OrmLogin } from '../../src/pages/orange-hrm-page';

/*
2.Use Case: OrangeHRM Login Validation
https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
User name:Admin
password:admin123
Scenario Description:
Navigate to the OrangeHRM login page
Enter valid credentials(getByPlaceholder())
Click the login button(getByRole())
*/

test('scenario - login to hrm', async ({ page }) => {
    const homePage = new OrmLogin(page);
    await homePage.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await homePage.enterUserName();
    await homePage.enterPassword();
    await homePage.clickLogin();
}
)

/*
Automate the action of navigating to https://playwright.dev and clicking the “API” link using 
Playwright’s getByRole() method to validate accessibility-based navigation.
*/

test('getByRole validate accessibility-based navigation', async ({ page }) => {
    await page.goto('https://playwright.dev');
    const link: Locator = page.getByRole('link', { name: 'API' });
    await link.click();
    await page.waitForTimeout(3000);
});

/*
Automate the GitHub homepage (www.github.com) to simulate a user entering text into the Sign up form using Playwright’s fill() method.
*/

test('github signup', async ({ page }) => {
    await page.goto('https://github.com');
    const link: Locator = await page.getByRole('link', { name: 'Sign up' });
    await link.click();
    const email: Locator = await page.getByPlaceholder('Email');
    await page.waitForSelector('[placeholder="Email"]');
    // await userName.waitFor();
    await email.fill('test@testgmail.com');
    const password: Locator = await page.getByPlaceholder('Password');
    const userName: Locator = await page.getByPlaceholder('UserName');
    const button: Locator = await page.locator('.Button-label').filter({hasText: 'Create Account'}).nth(0);
    password.fill('SuperSecret!%^&');
    userName.fill('testestest');
    button.click();
})
