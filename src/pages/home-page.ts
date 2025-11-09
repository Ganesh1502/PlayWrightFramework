import { test, expect } from '@playwright/test';
import { BasePage } from './base-page';

// Locators of home page
const newCars: string = "//div[contains(text(), 'NEW CARS')]";
const usedCars: string = "//div[contains(text(), 'USED CARS')]";
const reviews: string = "//div[contains(text(), 'REVIEWS & NEWS')]";
const searchBox: string = "Search"; // use getByPlaceholder
const location: string = "//div[@title='Location']";
const language: string = '//*[@id="root"]/div[1]/header/div/div[2]/div[3]'; // first click required to dismiss the pop
const login: string = '//*[@id="root"]/div[1]/header/div/div[2]/div[4]';
const tollFreeClose: string = '//*[@id="root"]/div[3]/div/div[5]';
const continueLanguage: string = '//span[contains(text(), "Continue in English")]';
const newCarMenuList: string = "//div[contains(text(),'NEW CARS')]/following-sibling::div//ul//li";

// Locators under New Cars Tab
const newCarLaunches: string = "text=New Launches";

// Actions
export class HomePageActions extends BasePage {
    async hoverNewCars(): Promise<void> {
        await this.hoverElement(newCars);
    }
    async clickNewCarLaunches(): Promise<void> {
        await this.page.locator(newCarLaunches).click();
    }

    async getElements(): Promise<void> {
        const elms = await this.page.locator(newCarMenuList);
    }

    async getElementList(): Promise<void> {
        const elems = await this.page.locator(newCarMenuList).allInnerTexts();
        for (const txt of elems) {
            console.log("defined now " + txt);
        }
    }

    async validateNewCarMenuTexts(): Promise<void> {
        await this.validateTextsFromCSV(newCarMenuList, 'resources', 'expected_texts.csv');
    }

}