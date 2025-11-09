import { test, expect } from '@playwright/test';
import { checkBoxClick } from '../../src/pages/expand-testing';
import { BasePage } from '../../src/pages/base-page';

test('check box checks', async ({ page }) => {
    const testLeaf = new checkBoxClick(page);
    await page.goto('https://practice.expandtesting.com/checkboxes');
    await page.waitForTimeout(2000);
    await testLeaf.clickCheckBox();
    await page.screenshot({ path: 'expand-check-box.png', fullPage: true });
})

test('radio button checks', async ({ page }) => {
    const testLeaf = new checkBoxClick(page);
    await page.goto('https://practice.expandtesting.com/radio-buttons');
    await page.waitForTimeout(2000);
    await testLeaf.clickRadioButton();
    await page.screenshot({ path: 'radio.png', fullPage: true });
})

test('radio button test', async ({ page }) => {
    await page.goto('https://demoqa.com/radio-button');
    await page.waitForTimeout(2000);
    await page.locator('#yesRadio').check({ force: true });
    await page.screenshot({ path: 'radio.png', fullPage: true });
})

test('dropDown test', async ({ page }) => {
    const basePage = new BasePage(page);
    await page.goto('https://www.testautomationcentral.com/demo/dropdown.html');
    await page.waitForTimeout(2000);
    await basePage.singleSelectDropDown('//*[@id="simple-dropdown"]/select', 'option2');
    await page.screenshot({ path: 'radio.png', fullPage: true });
    // select multi options
    await page.locator('//button[contains(text(), "Multi-Select")]').click();
    await page.locator('//*[@id="multi-select-dropdown"]/select/option[1]').click();
    await page.locator('//*[@id="multi-select-dropdown"]/select/option[2]').click();
    await page.locator('//*[@id="multi-select-dropdown"]/select/option[3]').click();
    await page.screenshot({ path: 'radio.png', fullPage: true });
})


test('qa play ground', async ({ page }) => {
    const basePage = new BasePage(page);
    await page.goto('https://www.qaplayground.com/practice/select');
    await page.waitForTimeout(2000);
    await page.locator('//p[contains(text(), "Select the apple using visible text")]/following-sibling::button').click();
    await page.locator('//span[contains(text(), "Apple")]').click();
    await page.screenshot({ path: 'apple.png', fullPage: true });
    await page.locator('//p[contains(text(), "India")]/following-sibling::button').click();
    await page.locator('//span[contains(text(), "India")]').click();
    const selectedCountry = await page.locator('//p[contains(text(), "India")]/following-sibling::button/span').textContent();
    expect(selectedCountry?.trim()).toBe('India');
    await page.screenshot({ path: 'country.png', fullPage: true });
})



