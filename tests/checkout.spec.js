// tests/checkout.spec.js

const { test, expect } =
    require('../fixtures/testFixtures');

const JsonReader =
    require('../utils/jsonReader');

const data = JsonReader.getTestData();

test.describe('Checkout Process', () => {

    // ==================================================
    // TEST 1: NAVIGATE TO CHECKOUT
    // ==================================================
    test.setTimeout(60000);
    test('@smoke user can navigate to checkout',
        async ({ productsPage, cartPage, checkoutPage }) => {

            // Add product
            await productsPage.addToCart(
                data.checkoutProducts.firstProductIndex
            );

            // Open cart
            await productsPage.openCart();

            // Click checkout
            await cartPage.proceedToCheckout();

            // Verify checkout page
            await checkoutPage.verifyCheckoutPage();
        }
    );


    // ==================================================
    // TEST 2: ENTER CUSTOMER DETAILS
    // ==================================================

    test('checkout accepts valid customer information',
    async ({ productsPage, cartPage, checkoutPage }) => {

        // Add product
        await productsPage.addToCart(
            data.checkoutProducts.firstProductIndex
        );

        // Open cart
        await productsPage.openCart();

        // Proceed to checkout
        await cartPage.proceedToCheckout();

        // Verify checkout page
        await checkoutPage.verifyCheckoutPage();

        // Verify displayed email
        await checkoutPage.verifyEmail(
            data.checkoutUser.email
        );

        // Enter customer details
        await checkoutPage.fillCheckoutDetails(
            data.checkoutUser
        );

        // Verify entered values
        await checkoutPage.verifyEnteredDetails(
            data.checkoutUser
        );
    }
);


    // ==================================================
    // TEST 3: CHECKOUT WITH MULTIPLE PRODUCTS
    // ==================================================

    test('checkout with multiple products',
        async ({ page, productsPage, cartPage, checkoutPage }) => {

            // Add first product
            const firstProduct = await productsPage.addToCart(
                data.checkoutProducts.firstProductIndex
            );

            // Add second product
            const secondProduct = await productsPage.addToCart(
                data.checkoutProducts.secondProductIndex
            );

            // Open cart
            await productsPage.openCart();

            // Validate both products
            await expect(
                page.getByText(firstProduct).first()
            ).toBeVisible();

            await expect(
                page.getByText(secondProduct).first()
            ).toBeVisible();

            // Proceed to checkout
            await cartPage.proceedToCheckout();

            await checkoutPage.verifyCheckoutPage();
        }
    );


    // ==================================================
    // TEST 4: COMPLETE PURCHASE
    // ==================================================

    test('@smoke complete end-to-end purchase',
        async ({ productsPage, cartPage, checkoutPage }) => {

            // Step 1: Add product
            await productsPage.addToCart(
                data.checkoutProducts.firstProductIndex
            );

            // Step 2: Navigate to cart
            await productsPage.openCart();

            // Step 3: Checkout
            await cartPage.proceedToCheckout();

            // Step 4: Fill customer details
            await checkoutPage.fillCheckoutDetails(
                data.checkoutUser
            );

            // Step 5: Continue
            await checkoutPage.continueCheckout();

            // Step 6: Place order
            await checkoutPage.placeOrder();

            // Step 7: Verify success
            await checkoutPage.verifyOrderSuccess();
        }
    );

});