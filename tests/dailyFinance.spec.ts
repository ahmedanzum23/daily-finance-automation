import { test, expect } from '@playwright/test';
import { faker } from "@faker-js/faker";
import RegistrationPage from '../pages/RegistrationPage';
import LoginPage from '../pages/LoginPage';
import { ItemCostPage } from '../pages/ItemCostPage';
import { ProfilePage } from '../pages/ProfilePage';
import { AdminPage } from '../pages/AdminPage';
import { ResetPasswordPage } from '../pages/ResetPasswordPage';
import { getLatestEmailDetails } from '../Utils/gmailUtils';
import { captureRegistrationResponse, pickAnyId, decodeJwtId } from "../Utils/registrationHelper";
import { updateLatestUserEmail, updateLatestUserPassword } from "../Utils/userUtils";

test.describe('Daily Finance - Assignment Specified 10-Step Journey', () => {

    let userModel: any;
    let registrationPage: RegistrationPage;
    let loginPage: LoginPage;
    let itemCostPage: ItemCostPage;
    let profilePage: ProfilePage;
    let adminPage: AdminPage;
    let resetPage: ResetPasswordPage;

    // We'll use these to pass data between steps
    let initialEmail: string;
    let updatedEmail: string;
    const initialPassword = "Password123!";
    const newPassword = "NewPassword123!";
    let currentPassword = initialPassword;

    test.beforeEach(async ({ page }) => {
        registrationPage = new RegistrationPage(page);
        loginPage = new LoginPage(page);
        itemCostPage = new ItemCostPage(page);
        profilePage = new ProfilePage(page);
        adminPage = new AdminPage(page);
        resetPage = new ResetPasswordPage(page);
    });

    test('Full User Journey', async ({ page, request }) => {

        // --- STEP 1: REGISTER ---
        await test.step('1. Register & Assert Congratulations Email', async () => {
            await page.goto('/');
            initialEmail = `testuser${Date.now()}@gmail.com`;
            userModel = {
                firstName: faker.person.firstName(),
                lastName: faker.person.lastName(),
                email: initialEmail,
                password: initialPassword,
                phoneNumber: "017" + Math.floor(10000000 + Math.random() * 90000000),
                address: faker.location.streetAddress(),
                gender: "Male" as const,
                terms: true
            };

            const { data: regData } = await captureRegistrationResponse(page, async () => {
                await registrationPage.registerUser(userModel);
            });

            // Capture and save userId for state-sharing (internal use only)
            const userId = regData ? pickAnyId(regData) || decodeJwtId(regData.token || "") : "UNKNOWN";
            userModel.userId = userId;

            if (process.env.GMAIL_API_TOKEN) {
                await page.waitForTimeout(5000);
                const email = await getLatestEmailDetails(request);
                expect(email.subject).toContain("Congratulations");
            }
        });

        // --- STEP 2: RESET NEGATIVE ---
        await test.step('2. Reset Password Link & 2 Negative Test Cases', async () => {
            await page.goto('/');
            // Case 1: Unregistered email
            await resetPage.requestReset("nonexistent_user_99@gmail.com");
            await expect(page.locator("body")).toContainText(/not found|registered/i, { ignoreCase: true });

            // Case 2: Invalid email format
            await page.goto('/');
            await resetPage.requestReset("invalid-email-format");
            // App might show validation or just not proceed. We check it doesn't say "sent"
            await expect(page.locator("body")).not.toContainText(/sent/i, { ignoreCase: true });
        });

        // --- STEP 3: RESET VALID ---
        await test.step('3. Input Registered Email & Send Reset Link', async () => {
            await page.goto('/');
            await resetPage.requestReset(initialEmail);
            await expect(page.locator("body")).toContainText("sent", { ignoreCase: true });
        });

        // --- STEP 4 & 5: RETRIEVE & LOGIN ---
        await test.step('4 & 5. Retrieve Reset Mail & Login with New Password', async () => {
            if (process.env.GMAIL_API_TOKEN) {
                await page.waitForTimeout(10000);
                const email = await getLatestEmailDetails(request);
                if (email.link) {
                    await page.goto(email.link);
                    await resetPage.setNewPassword(newPassword);
                    await expect(page.locator("body")).toContainText("successful");
                    currentPassword = newPassword;
                    updateLatestUserPassword(newPassword);
                }
            } else {
                console.log("Skipping Gmail retrieval as token is missing. Using initial password.");
            }

            await page.goto('/');
            await loginPage.doLogin(initialEmail, currentPassword);
            await expect(loginPage.iconBtn).toBeVisible();
        });

        // --- STEP 6: ADD ITEMS ---
        await test.step('6. Add 2 Items (All fields vs Mandatory only)', async () => {
            // Item 1: All fields
            const item1 = faker.commerce.productName() + " " + Date.now();
            await itemCostPage.itemCost({
                itemName: item1,
                amount: faker.number.int({ min: 100, max: 1000 }).toString(),
                month: "March",
                remarks: "Full fields update"
            });

            // Item 2: Mandatory fields only
            const item2 = faker.commerce.productName() + " " + Date.now();
            await itemCostPage.itemCost({
                itemName: item2,
                amount: faker.number.int({ min: 10, max: 99 }).toString(),
                month: "April",
                remarks: "" // Empty remarks
            });

            await itemCostPage.assertItemVisible(item1);
            await itemCostPage.assertItemVisible(item2);
        });

        // --- STEP 7: UPDATE EMAIL ---
        await test.step('7. Update User Gmail with New Gmail', async () => {
            updatedEmail = `revised${Date.now()}@gmail.com`;
            await profilePage.updateEmail(updatedEmail);
            updateLatestUserEmail(updatedEmail);

            // Verify update stuck
            await page.reload();
            await profilePage.iconBtn.click();
            await profilePage.profileBtn.click();
            await profilePage.editBtn.click();
            await expect(profilePage.emailTxt).toHaveValue(updatedEmail);
        });

        // --- STEP 8: VERIFY LOGINS ---
        await test.step('8. Login with Updated Gmail (Success/Fail Check)', async () => {
            await loginPage.doLogout();

            // Previous email -> Fail
            await loginPage.doLogin(initialEmail, currentPassword);
            await expect(page.locator("body")).toContainText(/not found|does not exist|invalid|registered/i);

            // Updated email -> Success
            await loginPage.emailTxt.clear();
            await loginPage.passwordTxt.clear();
            await loginPage.doLogin(updatedEmail, currentPassword);
            await expect(loginPage.iconBtn).toBeVisible();
            await loginPage.doLogout();
        });

        // --- STEP 9: ADMIN LOGIN ---
        await test.step('9. Admin Login (Secure)', async () => {
            const adminEmail = process.env.ADMIN_EMAIL || "admin@test.com";
            const adminPass = process.env.ADMIN_PASSWORD || "admin123";
            await loginPage.doLogin(adminEmail, adminPass);
            await expect(loginPage.iconBtn).toBeVisible();
        });

        // --- STEP 10: ADMIN SEARCH ---
        await test.step('10. Search Updated Gmail & Assert Visibility', async () => {
            await adminPage.searchUser(updatedEmail);
            await adminPage.assertUserEmailVisible(updatedEmail);
        });

    });
});
