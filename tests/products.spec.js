const { test, expect } = require('../fixtures/testFixtures');
const JsonReader = require('../utils/jsonReader');
const ProductsPage= require('../pages/ProductsPage');
const CartPage = require('../pages/CartPage');

const data = JsonReader.getTestData();

// Logs in through the UI. Used before every test in the main block.
async function login(page) {
    await page.goto('/ecommerce/login');
    await page.locator('#email').fill(data.validUser.email);
    await page.locator('#password').fill(data.validUser.password);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/\/ecommerce$/);
}

test.describe('Products page', () => {

    

    // =====================================================
    // 1. PAGE LOAD AND DISPLAY
    // =====================================================
    test.describe('Page load and display', () => {

        test('@smoke products page opens after login', async ({ page, productsPage }) => {
            await expect(productsPage.heading).toBeVisible();
            await expect(page).toHaveURL(/\/ecommerce$/);
        });

        test('logged-in user email is shown in the header', async ({ page, productsPage }) => {
            await expect(page.getByText(data.validUser.email)).toBeVisible();
        });

        

        test('every product shows name, price, heart and Add to cart', async ({ productsPage }) => {
            const count = await productsPage.getProductCount();
            for (let i = 0; i < count; i++) {
                const card = productsPage.card(i);
                await expect(productsPage.nameOf(card)).toBeVisible();
                await expect(productsPage.priceOf(card)).toHaveText(/^\$\d+\.\d{2}$/);
                await expect(productsPage.heartOf(card)).toBeVisible();
                await expect(productsPage.addToCartOf(card)).toBeVisible();
            }
        });

        

        

        

        test('page still shows all products after a reload', async ({ page, productsPage }) => {
            const before = await productsPage.getProductCount();
            await page.reload();
            await expect(productsPage.heading).toBeVisible();
            expect(await productsPage.getProductCount()).toBe(before);
        });

        
    });

    // =====================================================
    // 2. ADD TO CART
    // =====================================================
    test.describe('Add to cart', () => {

        test('@smoke adding one product shows it in the cart', async ({ page, productsPage }) => {
            const name = await productsPage.addToCart(0);
            await productsPage.openCart();
            await expect(page.getByText(name).first()).toBeVisible();
        });

        test('adding several different products shows all of them in the cart', async ({ page, productsPage }) => {
            const added = [];
            for (let i = 0; i < 3; i++) {
                added.push(await productsPage.addToCart(i));
            }
            await productsPage.openCart();
            for (const name of added) {
                await expect(page.getByText(name).first()).toBeVisible();
            }
        });

        
        test('cart icon opens the cart page', async ({ page, productsPage  }) => {
            await productsPage.openCart();
            await expect(page).toHaveURL(/cart/);
        });

        test('cart keeps the product after the page is reloaded', async ({ page, productsPage }) => {
            const name = await productsPage.addToCart(0);
            await page.reload();
            await productsPage.openCart();
            await expect(page.getByText(name).first()).toBeVisible();
        });

           

    test('removing a product from the cart',async ({ page, productsPage, cartPage }) => {

        const name = await productsPage.addToCart(0);

         await productsPage.openCart();

        await cartPage.removeProduct(name);

        await expect(page.getByText(name)).toHaveCount(0);
            });
    });

 

    // =====================================================
    // 3. FAVOURITES (HEART ICON)
    // =====================================================
    test.describe('Favourites', () => {

        test('@smoke clicking the heart changes its state', async ({ productsPage }) => {
            const before = await productsPage.getFavouriteState(0);
            await productsPage.toggleFavourite(0);
            await expect.poll(() => productsPage.getFavouriteState(0)).not.toBe(before);

            await productsPage.toggleFavourite(0);                      // put it back
            await expect.poll(() => productsPage.getFavouriteState(0)).toBe(before);
        });

      
        

        test('favourite stays after the page is reloaded', async ({ page, productsPage }) => {
            const before = await productsPage.getFavouriteState(0);
            await productsPage.toggleFavourite(0);
            await expect.poll(() => productsPage.getFavouriteState(0)).not.toBe(before);
            const afterClick = await productsPage.getFavouriteState(0);

            await page.reload();
            await expect(productsPage.heading).toBeVisible();
            expect(await productsPage.getFavouriteState(0)).toBe(afterClick);

            await productsPage.toggleFavourite(0);                      // clean up
        });

            });

    // =====================================================
// 4. SORTING ("ORDER BY")
// =====================================================

test.describe('Sorting', () => {

    

    test('@smoke Order by dropdown shows sorting options', async ({ productsPage }) => {

        const options =
            await productsPage.getSortOptions();

        console.log(
            'Sort options found:',
            options
        );

        expect(options.length)
            .toBeGreaterThan(0);

    });
    

    test('sorting by price low to high', async ({ productsPage }) => {

        await productsPage.selectSort(
            'Low to High (Price)'
        );

        await expect.poll(async () => {

            const prices =
                await productsPage.getPrices();

            return JSON.stringify(prices) ===
                JSON.stringify(
                    [...prices]
                    .sort((a, b) => a - b)
                );

        }).toBe(true);

    });

    test('sorting by price high to low', async ({ productsPage }) => {

        await productsPage.selectSort(
            'High to Low (Price)'
        );

        await expect.poll(async () => {

            const prices =
                await productsPage.getPrices();

            return JSON.stringify(prices) ===
                JSON.stringify(
                    [...prices]
                    .sort((a, b) => b - a)
                );

        }).toBe(true);

    });

    
// =====================================================
// 5. USER MENU / LOGOUT
// =====================================================

test.describe('User menu', () => {

    test(
        'user can log out from the products page',
        async ({ page, productsPage }) => {

            await productsPage.openUserMenu(
                data.validUser.email
            );

            await page
                .getByText(
                    /logout|log out|sign out/i
                )
                .first()
                .click();

            await page
                .getByRole('button', {
                    name: /^logout$/i
                })
                .last()
                .click();

            await expect(page)
                .toHaveURL(/\/ecommerce$/);

        }
    );

});

}); // CLOSES Products page describe

// =====================================================
// 6. WITHOUT LOGGING IN
// =====================================================

test.describe('Products page without login', () => {

    test(
        'opening the products page directly sends you to login',
        async ({ page }) => {

            await page.goto('/ecommerce');

            await expect(page)
                .toHaveURL(/login/);

        }
    );

});
});