import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://leafground.com/checkbox.xhtml');
  await expect(page.getByRole('menuitem', { name: '' })).toBeVisible();
  await page.locator('//*[@id="j_idt87:basic"]/tbody/tr/td[1]/div/div[2]').click();
  await page.locator('.ui-chkbox-box.ui-widget.ui-corner-all.ui-state-default.ui-state-hover').click();
  await page.locator('.ui-chkbox-box.ui-widget.ui-corner-all.ui-state-default.ui-state-hover').click();
  await page.locator('.ui-chkbox-box.ui-widget.ui-corner-all.ui-state-default.ui-state-hover').click();
  await page.locator('.ui-chkbox-box.ui-widget.ui-corner-all.ui-state-default.ui-state-hover').click();
});