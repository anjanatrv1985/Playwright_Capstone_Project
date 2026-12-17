const { expect } = require('@playwright/test');

class ProductsPage {

    constructor(page) {

        this.page = page;

        // Page level locators

        this.heading = page.getByRole('heading', {
            name: 'Products',
            exact: true
        });

        this.cartIcon = page.locator('header svg').first();

        this.sortDropdown = page.locator('button:has-text("Select"), button[role="combobox"]');

        // Product cards
        // Every Add To Cart button belongs to one product card.

        this.addToCartButtons =
            page.getByRole('button', {
                name: /add to cart/i
            });
    }

    // ==================================================
    // CARD HELPERS
    // ==================================================

    card(index) {

        return this.addToCartButtons
            .nth(index)
            .locator('xpath=ancestor::*[.//img][1]');
    }

        nameOf(card) {
        return card.locator('text=/./').first();
}

    priceOf(card) {

        return card.locator('span')
            .filter({
                hasText: /^\$\d+\.\d{2}$/
            })
            .first();
    }

    heartOf(card) {

        return card.locator('button')
            .filter({
                hasNotText: /add to cart/i
            })
            .first();
    }

    addToCartOf(card) {

        return card.getByRole('button', {
            name: /add to cart/i
        });
    }

    removeFromCartOf(card) {

        return card.getByRole('button', {
            name: /remove/i
        });
    }

    imageOf(card) {

        return card.locator('img').first();
    }

    // ==================================================
    // DATA EXTRACTION
    // ==================================================

    async getProductCount() {

        return await this.addToCartButtons.count();
    }

    async getNames() {

        const count = await this.getProductCount();

        const names = [];

        for (let i = 0; i < count; i++) {

            names.push(
                (
                    await this.nameOf(
                        this.card(i)
                    ).textContent()
                ).trim()
            );
        }

        return names;
    }

    async getPrices() {

        const count = await this.getProductCount();

        const prices = [];

        for (let i = 0; i < count; i++) {

            const text =
                await this.priceOf(
                    this.card(i)
                ).textContent();

            prices.push(
                Number(
                    text.replace('$', '')
                )
            );
        }

        return prices;
    }

    // ==================================================
    // CART ACTIONS
    // ==================================================

    async addToCart(index) {

        const productName =
            (
                await this.nameOf(
                    this.card(index)
                ).textContent()
            ).trim();

        await this.addToCartOf(
            this.card(index)
        ).click();

        return productName;
    }

    async removeFromCart(index) {

        await this.removeFromCartOf(
            this.card(index)
        ).click();
    }

    async openCart() {

    console.log('URL before cart click:', this.page.url());

    // Verify the existing cart locator is visible
    await expect(this.cartIcon).toBeVisible();

    // Click the cart icon
    await this.cartIcon.click();

    console.log('URL immediately after click:', this.page.url());

    // Verify navigation
    await expect(this.page)
        .toHaveURL(/\/ecommerce\/cart(?:[/?#]|$)/i, {
            timeout: 10000
        });

    console.log('URL after navigation:', this.page.url());
}

    // ==================================================
    // FAVORITES
    // ==================================================

    async toggleFavourite(index) {

        await this.heartOf(
            this.card(index)
        ).click();
    }

    async getFavouriteState(index) {

        return await this.heartOf(
            this.card(index)
        ).evaluate(btn => {

            const svg =
                btn.querySelector('svg');

            const style =
                getComputedStyle(svg);

            return `${style.fill}-${style.stroke}`;
        });
    }

    // ==================================================
    // SORTING
    // ==================================================

    async getSortOptions() {

        await this.sortDropdown.click();

        const options =
            await this.page
                .getByRole('option')
                .allInnerTexts();

        await this.page.keyboard.press('Escape');

        return options;
    }

    async selectSort(optionText) {

    // Open sorting dropdown
    await this.sortDropdown.click();

    // Find the exact sorting option
    const option = this.page.getByRole('option', {
        name: optionText,
        exact: true
    });

    // Verify option exists
    await expect(option).toBeVisible();

    // Click the option
    await option.click();

    // Print the selected option for debugging
    console.log('Sorting selected:', optionText);
}

    // Get product names in their actual screen position order
async getNamesInVisualOrder() {

    const count = await this.getProductCount();

    const products = [];

    for (let i = 0; i < count; i++) {

        const nameLocator = this.nameOf(this.card(i));

        const name = (await nameLocator.innerText()).trim();

        const box = await nameLocator.boundingBox();

        if (!box) {
            throw new Error(
                `Product ${i} is not visible on the page`
            );
        }

        products.push({
            name: name,
            x: box.x,
            y: box.y
        });
    }

    // Sort by screen position:
    // top to bottom, then left to right
    products.sort((a, b) => {

        if (Math.abs(a.y - b.y) > 10) {
            return a.y - b.y;
        }

        return a.x - b.x;
    });

    
    return products.map(product => product.name);
}
    async getSortedProductNames() {

    return await this.getNamesInVisualOrder();

}
    async logout(email) {

    await this.openUserMenu(email);

    await this.page
        .getByText(/logout|log out|sign out/i)
        .first()
        .click();

    await expect(
        this.page.getByText(
            /are you sure you want to log out/i
        )
    ).toBeVisible();

    await this.page
        .getByRole('button', {
            name: /^logout$/i
        })
        .last()
        .click();
}

    // ==================================================
    // HEADER
    // ==================================================

    async openUserMenu(email) {

        await this.page
            .getByText(email)
            .click();
    }


}

module.exports = ProductsPage;