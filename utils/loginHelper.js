const { expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

class LoginHelper {

    constructor(page) {
        this.page = page;
        this.loginPage = new LoginPage(page);   // reuse the page object's locators
        this.productsHeading = page.getByRole('heading', { name: 'Products', exact: true });
    }

    async login(email, password) {
        // Open the login page and wait until the form is ready
        await this.page.goto('/ecommerce/login', { waitUntil: 'domcontentloaded' });
        await expect(this.loginPage.emailInput).toBeVisible({ timeout: 10000 });

        // Use the page object to fill the form and click Login
        await this.loginPage.login(email, password);

        // Confirm the login worked
        await expect(this.page).toHaveURL(/\/ecommerce$/, { timeout: 20000 });
        await expect(this.productsHeading).toBeVisible();
    }
}

module.exports = LoginHelper;