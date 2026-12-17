const { expect } = require('@playwright/test');

class CartPage {

    constructor(page) {
        this.page = page;
    }
    // Proceed from Cart to Checkout
    async proceedToCheckout() {

        await this.page.getByRole('button', {name: /checkout/i}).click();
    }
    async removeProduct(productName) {

        // Click product Remove link
        await this.page
            .getByText(productName)
            .locator('xpath=ancestor::*[contains(.,"Remove")][1]')
            .getByText('Remove')
            .click();

        // Confirm popup appears
        await expect(this.page.getByText('Are you absolutely sure?')).toBeVisible();

        // Click confirmation Remove button
        await this.page.getByRole('button', {name: 'Remove'}).last().click();
    }
}

module.exports = CartPage;