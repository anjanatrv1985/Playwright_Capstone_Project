const { expect } = require('@playwright/test');

class CheckoutPage {

    constructor(page) {

        this.page = page;

        // Checkout information heading
        this.heading = page.getByRole('heading', {name: /checkout:\s*your information/i});
        
        this.emailDisplay = page.getByText('test@qabrains.com',{ exact: true });

        this.firstName = page.getByPlaceholder('Ex. John');

        this.lastName = page.getByPlaceholder('Ex. Doe');

        this.zipCode = page.getByText('Zip Code', { exact: true }).locator('xpath=following::input[1]');
        
        this.continueButton = page.getByRole('button', {name: /continue/i});

        // Candidate order submission button
        // Verify against the next checkout page.
        this.finishButton = page.getByRole('button', {name: /finish|place order|complete order/i});

        // Candidate confirmation message
        this.orderConfirmation = page.getByText(/thank you|order successful|order confirmed/i);
    }

    // ==================================================
    // VERIFY CHECKOUT PAGE
    // ==================================================

    async verifyCheckoutPage() {

        await expect(this.heading).toBeVisible();
    }

    // ==================================================
    // VERIFY EMAIL
    // ==================================================

    async verifyEmail(email) {

        await expect(
            this.page.getByText(email, { exact: true }).last()
        ).toBeVisible();
    }

    // ==================================================
    // FILL CHECKOUT DETAILS
    // ==================================================

   async fillCheckoutDetails(data) {

    await expect(this.firstName).toBeVisible();
    await this.firstName.fill(data.firstName);

    await expect(this.lastName).toBeVisible();
    await this.lastName.fill(data.lastName);

    await expect(this.zipCode).toBeVisible();
    await this.zipCode.fill(data.postalCode);
}

    // ==================================================
    // VERIFY CHECKOUT DETAILS
    // ==================================================

    async verifyEnteredDetails(data) {

        await expect(this.firstName)
            .toHaveValue(data.firstName);

        await expect(this.lastName)
            .toHaveValue(data.lastName);

        await expect(this.zipCode)
            .toHaveValue(data.postalCode);
    }

    // ==================================================
    // CONTINUE CHECKOUT
    // ==================================================

    async continueCheckout() {

        await this.continueButton.click();
    }

    // ==================================================
    // PLACE ORDER
    // ==================================================

    async placeOrder() {

        await this.finishButton.click();
    }

    // ==================================================
    // VERIFY ORDER SUCCESS
    // ==================================================

    async verifyOrderSuccess() {

        await expect(this.orderConfirmation)
            .toBeVisible();
    }
}

module.exports = CheckoutPage;