import{test, expect} from '@playwright/test';
import{ HomePageActions } from '../../src/pages/home-page';

test('Navigate to New Launches page and verify the title', async ({page})=>{
    const homePage = new HomePageActions(page);
    await page.goto('/');
    await homePage.hoverNewCars();
    await page.waitForTimeout(3000);
    await homePage.clickNewCarLaunches();
//     await page.locator('text=New Launches').click();
    await page.waitForTimeout(3000);
//     await page.mouse.move(20, 200);
//     await page.mouse.click(20, 200);
//     await homePage.clickNewCarLaunches();
//     await page.waitForTimeout(3000);
    });