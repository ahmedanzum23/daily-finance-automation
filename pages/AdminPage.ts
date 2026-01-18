import { Page, Locator, expect } from '@playwright/test';

export class AdminPage {
    readonly page: Page;
    readonly searchBox: Locator;
    readonly searchBtn: Locator;
    readonly userRows: Locator;

    constructor(page: Page) {
        this.page = page;
        // Adjust these locators based on the actual Admin Dashboard DOM
        this.searchBox = page.getByPlaceholder("Search by any field or date...");
        this.searchBtn = page.getByRole("button", { name: "Search" });
        // Assuming there's a table or list
        this.userRows = page.locator("table tbody tr");
    }

    async searchUser(email: string) {
        await this.searchBox.clear();
        await this.searchBox.fill(email);
        await this.searchBox.press('Enter');
        // Wait for search result to possibly update
        await this.page.waitForTimeout(2000);
    }

    async assertUserEmailVisible(email: string) {
        await expect(this.page.getByText(email)).toBeVisible({ timeout: 15000 });
    }
}
