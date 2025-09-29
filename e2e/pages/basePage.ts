import { Page } from "@playwright/test";
import {logger} from "../utils/logger"

export abstract class BasePage {
    protected page: Page

    constructor(page: Page) {
    this.page = page;
    }

    protected async click(selector: string): Promise<void> {
        logger(`BasePage: Clicking an element matching selector: ${selector}`);
        await this.page.click(selector);
    }

    protected async isElementVisible(selector: string, options = {}): Promise<boolean> {
        try {
            await this.page.locator(selector, options).waitFor({state: 'visible'});
            logger(`The element ${selector} is visible`)
        } catch (error) {
            console.error(`The element ${selector} isn't visible`);
            throw error;
        }
        return true;
    }


    protected async areElementsVisible(selectors: string[]): Promise<boolean> {
        const promises: Promise<boolean>[] = [];

        selectors.forEach((selector) => {
          promises.push(this.isElementVisible(selector));
        });
    
        await Promise.all(promises);
        return true;
       
    }
}