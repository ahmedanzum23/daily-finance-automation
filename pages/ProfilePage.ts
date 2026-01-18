import { Page, Locator } from '@playwright/test';

class ProfilePage {
    readonly page: Page;
    readonly iconBtn: Locator;
    readonly profileBtn: Locator;
    readonly editBtn: Locator;
    readonly fileInput: Locator;
    readonly imgBtn: Locator;
    readonly updateBtn: Locator;
    readonly emailTxt: Locator;

    constructor(page: Page) {
        this.page = page;
        this.iconBtn = page.getByRole("button", { name: "account of current user" });
        this.profileBtn = page.getByRole("menuitem", { name: "Profile" });
        this.editBtn = page.getByRole("button", { name: "EDIT" });
        this.fileInput = page.locator('input[type="file"]');
        this.imgBtn = page.getByRole("button", { name: "UPLOAD IMAGE" });
        this.updateBtn = page.getByRole("button", { name: "UPDATE" });
        this.emailTxt = page.getByRole("textbox", { name: "Email" });
    }

    async uploadProfilePicture(filePath: string): Promise<void> {
        await this.iconBtn.click();
        await this.profileBtn.click();
        await this.editBtn.click();

        // Upload the image file
        await this.fileInput.setInputFiles(filePath);
        await this.imgBtn.click();

        // Handle alert dialog BEFORE triggering it
        this.page.once('dialog', async (dialog) => {
            console.log("Alert message:", dialog.message());
            await dialog.accept();
        });
        await this.updateBtn.click();
    }

    async updateEmail(newEmail: string): Promise<void> {
        await this.iconBtn.click();
        await this.profileBtn.click();
        await this.editBtn.click();

        // Clear field using keyboard for thoroughness
        await this.emailTxt.click({ clickCount: 3 });
        await this.page.keyboard.press('Backspace');
        await this.emailTxt.fill(newEmail);

        // Handle alert dialog BEFORE triggering it
        this.page.once('dialog', async (dialog) => {
            console.log("Alert message:", dialog.message());
            await dialog.accept();
        });
        await this.updateBtn.click();

        // Wait for it to return to view mode (EDIT button becomes visible again)
        await this.editBtn.waitFor({ state: 'visible' });
    }
}

export { ProfilePage };
