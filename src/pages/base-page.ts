// src/pages/BasePage.ts
import type { Page, Locator } from '@playwright/test';
import { readExpectedTextsFromCSV } from '../utils/csv-reader';
export class BasePage {
  constructor(protected readonly page: Page) {}

  /** Navigate to a relative path under your baseURL */
  async goto(path: string): Promise<void> {
    await this.page.goto(path);
  }

  /** Robust click: ensures element is visible & enabled before clicking */
  async click(locator: string | Locator, timeoutMs = 10_000): Promise<void> {
    const el = typeof locator === 'string' ? this.page.locator(locator) : locator;
    await el.waitFor({ state: 'visible', timeout: timeoutMs });
    await el.click({ timeout: timeoutMs });
  }

  /** Fill an input *by its accessible label* */
    async fillByLabel(label: string, value: string): Promise<void> {
    await this.page.getByLabel(label).fill(value);
  }

  /** Select value from a native <select> element that has a label */
  async selectOptionByLabel(label: string, optionValueOrLabel: string): Promise<void> {
    const select = this.page.getByLabel(label);
    // Tries value first; if not found, tries label text
    await select.selectOption({ label: optionValueOrLabel }).catch(async () => {
        await select.selectOption(optionValueOrLabel);
    });
  }

  /** Select from a custom dropdown/combobox by its label */
  async selectFromCombo(label: string, optionText: string): Promise<void> {
    const combo = this.page.getByRole('combobox', { name: label });
    await combo.click();
    const option = this.page.getByRole('option', { name: optionText }).first();
    await option.click();
  }


async hoverElement(locator: string | Locator): Promise<void> {
    const el = typeof locator === 'string' ? this.page.locator(locator) : locator;
    await el.hover();
}


  /** Read page title */
  async getTitle(): Promise<string> {
    return this.page.title();
  }

  /** Convenience: get a locator by role */
  byRole(role: Parameters<Page['getByRole']>[0], name?: string): Locator {
    return this.page.getByRole(role as any, name ? { name } : undefined);
  }
  /** Get Text from a menu or list */
  async getListOfTexts(locator: string | Locator): Promise<string[]>{
         const txtList = typeof locator == 'string' ? this.page.locator(locator) : locator;
         return await txtList.allInnerTexts();
         }


async validateTexts(locator: string | Locator, expected: string[] | string): Promise<void> {
        const actualTexts = await this.getListOfTexts(locator);
        const expectedTexts = Array.isArray(expected) ? expected : [expected];

        const missing = expectedTexts.filter(text => !actualTexts.includes(text));
        const unexpected = actualTexts.filter(text => !expectedTexts.includes(text));

        if (missing.length || unexpected.length) {
            console.log("Missing values from UI:", missing);
            console.log("Unexpected values in UI:", unexpected);
            throw new Error("UI validation failed. See console for details.");
        }
    }

    async validateTextsFromCSV(locator: string | Locator, dirname: string, filename: string): Promise<void> {
        const expectedTexts = await readExpectedTextsFromCSV(dirname, filename);
        await this.validateTexts(locator, expectedTexts);
    }


}