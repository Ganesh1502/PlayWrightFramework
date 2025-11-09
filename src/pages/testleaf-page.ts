import { test } from '@playwright/test'
import { BasePage } from './base-page'

// Locators

const input = '//*[@id="j_idt87:basic"]/tbody/tr/td[1]/div/div[2]';

export class TestLeaf extends BasePage {

    async clickChecks() {
        for (let i = 1; i < 6; i++) {
            const inputXPath = `//*[@id="j_idt87:basic"]/tbody/tr/td[${i}]/div/div[2]`;
            await this.checkBox(inputXPath);
        }
    }
}
