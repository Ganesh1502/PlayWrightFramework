import { test, expect } from '@playwright/test';
import {TestLeaf} from '../../src/pages/testleaf-page';

test('check box checks', async({page})=>{
    const testLeaf = new TestLeaf(page);
    await page.goto('https://leafground.com/checkbox.xhtml');
    await page.waitForTimeout(2000);
    await testLeaf.clickChecks();
    await page.screenshot({ path: 'check-box.png', fullPage: true })
})