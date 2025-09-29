import { Page } from "@playwright/test";
import {BasePage} from "./basePage"

export class LoginPage extends BasePage {
    constructor (page: Page) {
    super (page)
    }

    private accountButtonLocator = "#navbarAccount"
    private navBarLanguageButtonLocator = " #navbarLanguageButton >mat-icon"
    private loginOnBarLocator = "#navbarLoginButton"
    private loginFormLocator = "login-form"
    private emailLocator = "#email"
    private passwordLocator = "#password"
    private loginButtonLocator = "loginButton"

    async isAvailable(): Promise<boolean>{
        return this.areElementsVisible([this.accountButtonLocator, this.navBarLanguageButtonLocator])
    }

    async goTo() {
        await this.page.goto("/");
    }

    async loginUser() {
       await this.click(this.accountButtonLocator)
       await this.click(this.loginOnBarLocator)
       await this.click(this.loginFormLocator)
       await this.page.locator(this.emailLocator).fill("")
    }

}