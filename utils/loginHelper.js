const { expect } = require('@playwright/test');

class LoginHelper {

    constructor(page) {
        this.page = page;
    }

    async login(email, password) {

        // STEP 1: Navigate to login
        await this.page.goto('/ecommerce/login', {
            waitUntil: 'domcontentloaded'
        });

        // STEP 2: Define page locators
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

        // STEP 3: Wait until either the login form or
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

        // STEP 4: Check whether the user is already logged in
        if (await productsHeading.isVisible()) {

            await expect(this.page)
                .toHaveURL(/\/ecommerce$/);

            return;
        }

        // STEP 5: Login form is available
        await expect(emailTextbox).toBeVisible();

        await expect(passwordTextbox).toBeVisible();

        // STEP 6: Enter credentials
        await emailTextbox.fill(email);

        await passwordTextbox.fill(password);

        // STEP 7: Verify values before submitting
        await expect(emailTextbox).toHaveValue(email);

        await expect(passwordTextbox).toHaveValue(password);

        // STEP 8: Click Login
        await loginButton.click();

        // STEP 9: Verify successful authentication
        await expect(this.page)
            .toHaveURL(/\/ecommerce$/, {
                timeout: 10000
            });

        await expect(productsHeading).toBeVisible();
    }
}

module.exports = LoginHelper;