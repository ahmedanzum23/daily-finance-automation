# Daily Finance Automation Project

This project automates the testing of the Daily Finance application using Playwright (TypeScript). It covers the full user journey including Registration, Email Verification (Gmail API), Password Reset, Item Management, Profile Updates, and Admin Checks.

##  Prerequisites

1.  **Node.js**: Ensure Node.js is installed.
2.  **Gmail API Config (Optional)**:
    -   If you want automatic email verification, place `credentials.json` and `token.json` in the root.
    -   **If skipped**, the tests will skip email-related assertions but still complete the rest of the flow.
3.  **Environment Variables**:
    -   Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in your environment or `.env` file for the Admin login step.

## How to Run

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run the Main Test**:
    ```bash
    npx playwright test tests/dailyFinance.spec.ts
    ```
    This will execute the "Very Simple" linear flow covering all 10 steps.

3.  **Run All Tests**:
    ```bash
    npx playwright test
    ```

4.  **Run with Secure Credentials (No .env file)**:
    If you don't want to use a `.env` file, you can pass credentials directly in the terminal:
    ```bash
    $env:ADMIN_EMAIL="admin@test.com"; $env:ADMIN_PASSWORD="admin123"; npx playwright test tests/dailyFinance.spec.ts
    ```

## Test Reports

After running the tests, an HTML report is generated.

To view the report:
```bash
npx playwright show-report
```

### HTML Report Screenshot
![HTML Report Screenshot](file:///c:/Users/pc/Downloads/Main%20-1/Daily-Finance-Automation-Playwright-main/Daily-Finance-Automation-Playwright-main/images/report_screenshot.png)
*(HTML report showing 1 passed test)*

## Project Structure (Simple POM)

-   `pages/`: Contains the Page Object Models (e.g., `LoginPage.ts`, `RegistrationPage.ts`).
    -   **Concept**: Each class represents a page. It has `locators` (elements) and `methods` (actions).
-   `tests/`: Contains the test scenarios.
    -   `dailyFinance.spec.ts`: The main beginner-friendly test file.
-   `Utils/`: Helper functions (Gmail API).

##  Test Cases

Detailed test cases including negative scenarios can be found here: [TestCase.md](./TestCase.md)

##  Video Recording

Video recordings of the test execution are saved in `test-results/` folder (configured in `playwright.config.ts`).
