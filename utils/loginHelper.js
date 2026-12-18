const { expect } = require('@playwright/test');

class LoginHelper {

    constructor(page) {
        this.page = page;
    }

    async login(email, password) {

        // Navigate to login
        await this.page.goto('/ecommerce/login', {
            waitUntil: 'domcontentloaded'
        });

        // Define page locators
        const emailTextbox = this.page.locator('#email');

        const passwordTextbox = this.page.locator('#password');

        const loginButton = this.page.getByRole('button', {
            name: 'Login',
            exact: true
        });

        const productsHeading = this.page.getByRole('heading', {
            name: 'Products',
            exact: true
        });

        // Wait until either the login form or
        // authenticated Products page becomes visible.
        await expect.poll(async () => {

            if (await productsHeading.isVisible()) {
                return 'products';
            }

            if (await emailTextbox.isVisible()) {
                return 'login';
            }

            return 'loading';

        }, {
            timeout: 10000
        }).not.toBe('loading');

        // Check whether the user is already logged in
        if (await productsHeading.isVisible()) {

            await expect(this.page)
                .toHaveURL(/\/ecommerce$/);

            return;
        }

        // Login form is available
        await expect(emailTextbox).toBeVisible();

        await expect(passwordTextbox).toBeVisible();

        // Enter credentials
        await emailTextbox.fill(email);

        await passwordTextbox.fill(password);

        // Verify values before submitting
        await expect(emailTextbox).toHaveValue(email);

        await expect(passwordTextbox).toHaveValue(password);

        // Click Login
        await loginButton.click();

        // Verify successful authentication
        await expect(this.page)
            .toHaveURL(/\/ecommerce$/, {
                timeout: 10000
            });

        await expect(productsHeading).toBeVisible();
    }
}

module.exports = LoginHelper;