import { Page, Locator } from '@playwright/test';

class LoginPage {
    readonly page: Page;
    readonly emailTxt: Locator;
    readonly passwordTxt: Locator;
    readonly loginBtn: Locator;
    readonly iconBtn: Locator;
    readonly logoutBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailTxt = page.getByRole("textbox", { name: "Email" });
        this.passwordTxt = page.getByRole("textbox", { name: "Password" });
        this.loginBtn = page.getByRole("button", { name: "LOGIN" });
        this.iconBtn = page.getByRole("button", { name: "account of current user" });
        this.logoutBtn = page.getByRole("menuitem", { name: "Logout" });
    }

    async doLogin(email: string, password: string): Promise<void> {
        await this.emailTxt.fill(email);
        await this.passwordTxt.fill(password);
        await this.loginBtn.click();
    }

    async doLogout(): Promise<void> {
        await this.iconBtn.click();
        await this.logoutBtn.click();
    }
}
export default LoginPage;