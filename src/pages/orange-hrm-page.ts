import test from '@playwright/test';
import { Page } from '@playwright/test'
import type { Locator } from '@playwright/test';
import { BasePage } from './base-page';

//Locators

const usernameholder = 'Username';
const passnameholder = 'Password';
const role = 'button';

// Actions
export class OrmLogin extends BasePage {


    // ---> Day 2 scenarios OrangeHRM Login Validation <---

    /**
     * enterUserName
     * @param Username 
     */
    async enterUserName() {
        const name = await this.getPlaceHolder(usernameholder);
        await this.click(name);
        await name.fill('Admin');
    }

    async enterPassword() {
        const name = await this.getPlaceHolder(passnameholder);
        await this.click(name);
        await name.fill('admin123');
    }

    async clickLogin(){
        const element: Locator = await this.page.getByRole(role);
        await this.click(element);
    }

}



