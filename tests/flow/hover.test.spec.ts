import{test, expect} from '@playwright/test';
import{ HomePageActions } from '../../src/pages/home-page';

test('Navigate to New Launches page and verify the title', async ({page})=>{
    const homePage = new HomePageActions(page);
    await page.goto('/');
    await homePage.hoverNewCars();
    await page.waitForTimeout(1000);
    await homePage.validateNewCarMenuTexts();
    await page.waitForTimeout(3000);
    await homePage.clickNewCarLaunches();
    await page.waitForTimeout(3000);
    });