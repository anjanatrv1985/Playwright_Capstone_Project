const { test, expect } = require('../fixtures/testFixtures');
const JsonReader = require('../utils/jsonReader');
const data = JsonReader.getTestData();

test.describe('Login', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/ecommerce/login');
    });

    // ---------- Valid login ----------
    test('@smoke Valid Login', async ({ page, loginPage }) => {
        await loginPage.login(data.validUser.email, data.validUser.password);
        await expect(page).toHaveURL(/\/ecommerce$/, { timeout: 15000 });
    });

    // ---------- Invalid login ----------
    test('@regression wrong email and wrong password', async ({ page, loginPage }) => {
        await loginPage.login(data.invalidUser.email, data.invalidUser.password);

        // Still on the login page = login was refused
        await expect(page).toHaveURL(/\/ecommerce\/login/);
        await expect(page.getByText(/incorrect/i).first()).toBeVisible();
    });

    test('@regression correct email with wrong password', async ({ page, loginPage }) => {
        await loginPage.login(data.validUser.email, data.invalidUser.password);

        await expect(page).toHaveURL(/\/ecommerce\/login/);
        await expect(page.getByText(/incorrect/i).first()).toBeVisible();
    });

    test('@regression wrong email with correct password', async ({ page, loginPage }) => {
        await loginPage.login(data.invalidUser.email, data.validUser.password);

        await expect(page).toHaveURL(/\/ecommerce\/login/);
        await expect(page.getByText(/incorrect/i).first()).toBeVisible();
    });

    test('@regression empty email and empty password', async ({ page, loginPage }) => {
        await loginPage.loginButton.click();

        await expect(page).toHaveURL(/\/ecommerce\/login/);
    });

    test('@regression empty email only', async ({ page, loginPage }) => {
        await loginPage.passwordInput.fill(data.validUser.password);
        await loginPage.loginButton.click();

        await expect(page).toHaveURL(/\/ecommerce\/login/);
    });

    test('@regression empty password only', async ({ page, loginPage }) => {
        await loginPage.emailInput.fill(data.validUser.email);
        await loginPage.loginButton.click();

        await expect(page).toHaveURL(/\/ecommerce\/login/);
    });

});