import { test, expect } from '@playwright/test';
import { BasePage } from './base-page';

// locator

const userName = '#username';
const password = '#password';
const loginbutton = 'button'; //getByRole
const failmsg = '#flash-messages';

// Actions

export class HerokuLoginPage extends BasePage {

    async openPage(url: string) {
        await this.goto(url);
    }


    // async enterUserName(): Promise<void>;
    // async enterUserName(wronguserName: string): Promise<void>;

    // Single implementation

    async enterUserName(wronguserName?: string): Promise<void> {
        const fieldName = wronguserName ? 'wrongusername' : 'username';
        await this.inputValueFromCsv(userName, './resources', 'herokudata.csv', fieldName);
    }


    // async enterUserName(): Promise < void> {
    //         await this.inputValueFromCsv(userName, './resources', 'herokudata.csv', 'username');
    //     }

    // async enterWrongUserName(wrongPassword: string) {
    //     await this.inputValueFromCsv(userName, './resources', 'herokudata.csv', 'username');
    // }

    async enterPassword() {
        await this.inputValueFromCsv(password, './resources', 'herokudata.csv', 'password');
    }

    async clickLogin() {
        await this.click(loginbutton);
    }

     async verifyfailureMsg() {
        const errorLocator = this.page.locator('div', { hasText: 'Your username is invalid!' });
        const val = this.page.locator(failmsg);
        await this.page.waitForSelector(failmsg);
        await this.validateText(failmsg, "Your username is invalid!");
    }

    async verifySuccessMsg(){
        const val = this.page.locator(failmsg);
    
        await this.page.waitForSelector(failmsg);
        await this.validateText(failmsg, "Your username is invalid!");
    }


    // async verifyFailureMsg() {
    //     const errorLocator = this.page.locator('div').filter({ hasText: 'Your username is invalid!' });
    //     await expect(errorLocator).toBeVisible();
    //     const actualText = await errorLocator.textContent();
    //     console.log(actualText);
    //     if (actualText?.trim() !== 'Your username is invalid!') {
    //         throw new Error(`Validation failed. Expected: "Your username is invalid!", but got: "${actualText}"`);
    //     }
    // }


}