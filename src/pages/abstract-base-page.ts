import { Page, Locator } from '@playwright/test';

export abstract class AbstractBase {
    protected page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async goto(url: string): Promise<void> {
        await this.page.goto(url);
    }

    async click(locator: Locator): Promise<void> {
        await locator.click();
    }

    abstract fill(locator: string, value: string): Promise<void>;

}