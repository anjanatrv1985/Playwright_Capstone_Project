const { expect } = require('@playwright/test');

class ProductsPage {

    constructor(page) {
        this.page = page;

        this.heading = page.getByRole('heading', { name: 'Products', exact: true });
        this.cartIcon = page.locator('#ecommerce-header').getByRole('button').filter({ hasText: /^\d*$/ });
        this.sortDropdown = page.locator('button:has-text("Select"), button[role="combobox"]');

        this.addToCartButtons = page.getByRole('button', { name: /add to cart/i });
    }

    card(index) {
        return this.addToCartButtons.nth(index).locator('xpath=ancestor::*[.//img][1]');
    }

    nameOf(card) {
        return card.locator('text=/./').first();           
    }

    priceOf(card) {
        return card.locator('span').filter({ hasText: /^\$\d+\.\d{2}$/ }).first();  
    }

    heartOf(card) {
        return card.locator('button').filter({ hasNotText: /add to cart/i }).first();  
    }

    addToCartOf(card) {
        return card.getByRole('button', { name: /add to cart/i });
    }

    async getProductCount() {
        return this.addToCartButtons.count();
    }

    async getPrices() {
        const prices = [];
        const count = await this.getProductCount();
        for (let i = 0; i < count; i++) {
            const text = await this.priceOf(this.card(i)).textContent();  
            prices.push(Number(text.replace('$', '')));                   
        }
        return prices;
    }

    // ---------- Cart ----------

    async addToCart(index) {
        const name = (await this.nameOf(this.card(index)).textContent()).trim();  
        await this.addToCartOf(this.card(index)).click();
        return name;
    }

    async openCart() {
        await this.cartIcon.click();
        await expect(this.page).toHaveURL(/\/ecommerce\/cart/, { timeout: 10000 });
    }

    // ---------- Favourites ----------

    async toggleFavourite(index) {
        await this.heartOf(this.card(index)).click();
    }

    async getFavouriteState(index) {
        return this.heartOf(this.card(index)).evaluate(button => {
            const style = getComputedStyle(button.querySelector('svg'));
            return `${style.fill}-${style.stroke}`;
        });
    }

    // ---------- Sorting ----------

    async getSortOptions() {
        await this.sortDropdown.click();
        const options = await this.page.getByRole('option').allInnerTexts();
        await this.page.keyboard.press('Escape');   // close the list
        return options;
    }

    async selectSort(optionText) {
        await this.sortDropdown.click();
        await this.page.getByRole('option', { name: optionText, exact: true }).click();
    }

    // ---------- Header ----------

    async openUserMenu(email) {
        await this.page.getByText(email).click();
    }
}

module.exports = ProductsPage;