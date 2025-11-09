import { test, expect } from '@playwright/test';
import { BasePage } from './base-page';

//locators

const flashel = '#flash-messages';



export class SecurePage extends BasePage{

    async verifySuccessMsg(){
        const val = this.page.locator(flashel);
    
        await this.page.waitForSelector(flashel);
        await this.validateText(flashel, "You logged into a secure area!");
    }

}