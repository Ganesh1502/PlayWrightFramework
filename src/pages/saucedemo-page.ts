import { test, Locator, expect } from '@playwright/test';
import { BasePage } from './base-page';


//Locators

const userId: string = '#user-name';
const password: string = '#password';
const loginButton: string = '#login-button';

//Actions

export class SauceDemo extends BasePage {
    async enterUserName() {
        this.fillValue(userId, 'standard_user');
    }

    async enterPassword() {
        this.fillValue(password, 'secret_sauce');
    }

    async clickLoginButton(){
        this.click(loginButton);
    }
}
