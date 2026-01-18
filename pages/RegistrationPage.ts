import { Page, Locator } from '@playwright/test';
import { UserModel } from '../Utils/userUtils';

class RegistrationPage {
    readonly page: Page;
    readonly registrationLink: Locator;
    readonly firstNameTxt: Locator;
    readonly lastNameTxt: Locator;
    readonly emailTxt: Locator;
    readonly passwordTxt: Locator;
    readonly phoneNumberTxt: Locator;
    readonly addressTxt: Locator;
    readonly genderRadioBtn: Locator;
    readonly terms: Locator;
    readonly registerBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.registrationLink = page.getByRole("link", { name: "register" });
        this.firstNameTxt = page.getByRole("textbox", { name: "First Name" });
        this.lastNameTxt = page.getByRole("textbox", { name: "Last Name" });
        this.emailTxt = page.getByRole("textbox", { name: "Email" });
        this.passwordTxt = page.getByRole("textbox", { name: "Password" });
        this.phoneNumberTxt = page.getByRole("textbox", { name: "Phone Number" });
        this.addressTxt = page.getByRole("textbox", { name: "Address" });
        this.genderRadioBtn = page.getByRole("radio");
        this.terms = page.getByRole("checkbox");
        this.registerBtn = page.getByRole("button", { name: "REGISTER" });
    }

    async registerUser(userModel: UserModel): Promise<void> {
        await this.registrationLink.click();
        if (userModel.firstName) await this.firstNameTxt.fill(userModel.firstName);
        if (userModel.lastName) await this.lastNameTxt.fill(userModel.lastName);
        if (userModel.email) await this.emailTxt.fill(userModel.email);
        if (userModel.password) await this.passwordTxt.fill(userModel.password);
        if (userModel.phoneNumber) await this.phoneNumberTxt.fill(userModel.phoneNumber);
        if (userModel.address) await this.addressTxt.fill(userModel.address);
        await this.genderRadioBtn.first().click();
        await this.terms.click();
        await this.registerBtn.click();
    }
}
export default RegistrationPage;