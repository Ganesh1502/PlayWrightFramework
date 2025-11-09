import { test, expect, Locator } from '@playwright/test'
import { AbstractBase } from './abstract-base-page'


//Locator
const userId: string = '#user-name';
const password: string = '#password';
const loginButton: string = '#login-button';


export class SauceAbstractDemo extends AbstractBase {

    async fill(locator: string, value: string): Promise<void> {
        const user = this.page.locator(locator);
        await user.fill(value);
    }

}