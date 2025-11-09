import { test, expect, Locator } from '@playwright/test';
import { BasePage } from './base-page';

//locators
const checkbox1 = '#checkbox1';
const checkbox2 = '#checkbox2';

const radioButtoncolor = '#red';
const radioButtonSport = '#football';

//action to select the checkbox

export class checkBoxClick extends BasePage {
    async clickCheckBox() {
        await this.checkBoxLegal(checkbox1);
        await this.checkBoxLegal(checkbox2);
    }

    async clickRadioButton() {
        await this.checkBoxLegal(radioButtoncolor);
        await this.checkBoxLegal(radioButtonSport);
    }
}
