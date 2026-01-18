import { Page, Locator, expect } from '@playwright/test';

export interface ItemModel {
    itemName: string;
    amount: string;
    month: string;
    remarks: string;
}

class ItemCostPage {
    readonly page: Page;
    readonly addCostBtn: Locator;
    readonly itemNameTxt: Locator;
    readonly quantityBtn: Locator;
    readonly amountTxt: Locator;
    readonly month: Locator;
    readonly remarksTxt: Locator;
    readonly submitBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.addCostBtn = page.getByRole("button", { name: "Add Cost" });
        this.itemNameTxt = page.getByRole("textbox", { name: "Item Name" });
        this.quantityBtn = page.getByRole("spinbutton");
        this.amountTxt = page.getByRole("spinbutton", { name: "Amount" });
        this.month = page.locator("#month");
        this.remarksTxt = page.getByRole("textbox", { name: "Remarks" });
        this.submitBtn = page.getByRole("button", { name: "Submit" });
    }

    async itemCost(itemModel: ItemModel): Promise<void> {
        await this.addCostBtn.click();
        await this.itemNameTxt.fill(itemModel.itemName);
        await this.quantityBtn.last().click();
        await this.amountTxt.fill(itemModel.amount);
        await this.month.selectOption(itemModel.month);
        await this.remarksTxt.fill(itemModel.remarks);
        await this.submitBtn.click();
    }

    async assertItemVisible(itemName: string): Promise<void> {
        // Very simple assertion: strict check if text is visible
       
        await expect(this.page.getByText(itemName, { exact: false })).toBeVisible();
    }
}
export { ItemCostPage };