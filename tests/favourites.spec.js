// tests/favourites.spec.js

const { test, expect } =
    require('../fixtures/testFixtures');

const JsonReader =
    require('../utils/jsonReader');

const data = JsonReader.getTestData();

test.describe('Favourites Page', () => {

    // ==================================================
    // TEST 1: ADD PRODUCT TO FAVOURITES
    // ==================================================

    test('@smoke user can add a product to favourites',
        async ({ productsPage, favouritesPage }) => {

            const index = data.favourites.firstProductIndex;

            // Identify product
            const card = productsPage.card(index);

            const productName =
                (await productsPage.nameOf(card).innerText()).trim();

            // Get original favourite state
            const originalState =
                await productsPage.getFavouriteState(index);

            // Click heart
            await productsPage.toggleFavourite(index);

            // Verify state changed
            await expect.poll(
                () => productsPage.getFavouriteState(index)
            ).not.toBe(originalState);

            // Open Favourites page
            await favouritesPage.openFavourites();

            // Verify product
            await favouritesPage.verifyProductPresent(productName);
        }
    );


    // ==================================================
    // TEST 2: FAVOURITE PERSISTS AFTER RELOAD
    // ==================================================

    test('favourite persists after page reload',
        async ({ page, productsPage, favouritesPage }) => {

            const index = data.favourites.firstProductIndex;

            const card = productsPage.card(index);

            const productName =
                (await productsPage.nameOf(card).innerText()).trim();

            // Add favourite
            await productsPage.toggleFavourite(index);

            // Open Favourites
            await favouritesPage.openFavourites();

            // Reload page
            await page.reload();

            // Verify persistence
            await favouritesPage.verifyProductPresent(productName);
        }
    );

    
    // ==================================================
    // TEST 3: ADD MULTIPLE FAVOURITES
    // ==================================================

    test('multiple products can be added to favourites',
        async ({ productsPage, favouritesPage }) => {

            const firstIndex =
                data.favourites.firstProductIndex;

            const secondIndex =
                data.favourites.secondProductIndex;

            // Read first product name
            const firstName =
                (await productsPage.nameOf(
                    productsPage.card(firstIndex)
                ).innerText()).trim();

            // Read second product name
            const secondName =
                (await productsPage.nameOf(
                    productsPage.card(secondIndex)
                ).innerText()).trim();

            // Toggle favourites
            await productsPage.toggleFavourite(firstIndex);

            await productsPage.toggleFavourite(secondIndex);

            // Open Favourites page
            await favouritesPage.openFavourites();

            // Verify products
            await favouritesPage.verifyProductPresent(firstName);

            await favouritesPage.verifyProductPresent(secondName);
        }
    );

});