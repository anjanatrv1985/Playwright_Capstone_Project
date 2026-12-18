const { test: base, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');
const FavouritesPage = require('../pages/favouritesPage');

const LoginHelper = require('../utils/loginHelper');
const ScreenshotHelper = require('../utils/screenshotHelper');

const JsonReader = require('../utils/jsonReader');

const data = JsonReader.getTestData();

const test = base.extend({

// ==================================================
// LOGIN PAGE FIXTURE (no login, just the page object)
// ==================================================

loginPage: async ({ page }, use) => {

    const loginPage = new LoginPage(page);

    await use(loginPage);
},

// ==================================================
// CHECKOUT PAGE FIXTURE
// ==================================================

checkoutPage: async ({ page }, use) => {

    const checkoutPage = new CheckoutPage(page);

    await use(checkoutPage);
},

// ==================================================
// FAVOURITES PAGE FIXTURE
// ==================================================

favouritesPage: async ({ page }, use) => {

    const favouritesPage = new FavouritesPage(page);

    await use(favouritesPage);
},

    // Initialize reusable login helper
    loginHelper: async ({ page }, use) => {

        const loginHelper = new LoginHelper(page);

        await use(loginHelper);
    },

    // Log in before authenticated product tests
    loggedInPage: async ({ page, loginHelper }, use) => {

        await loginHelper.login(
            data.validUser.email,
            data.validUser.password
        );

        await use(page);
    },

    // Initialize ProductsPage after login
    productsPage: async ({ loggedInPage }, use) => {

        const productsPage = new ProductsPage(loggedInPage);

        await use(productsPage);
    },

    // Initialize CartPage
    cartPage: async ({ page }, use) => {

        const cartPage = new CartPage(page);

        await use(cartPage);
    },

    // Capture screenshots when tests fail
    failureScreenshot: [
        async ({ page }, use, testInfo) => {

            await use();

            if (testInfo.status !== testInfo.expectedStatus) {

                try {
                    await ScreenshotHelper.captureFailure(
                        page,
                        testInfo
                    );
                } catch (error) {
                    console.error(
                        'Screenshot capture failed:',
                        error.message
                    );
                }
            }
        },
        { auto: true }
    ]
});

module.exports = { test, expect };