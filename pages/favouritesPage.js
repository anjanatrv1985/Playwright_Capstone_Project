const { expect } = require('@playwright/test');

class FavouritesPage {

    constructor(page) {

        this.page = page;

        // ==========================================
        // PAGE LOCATORS
        // ==========================================

        // User dropdown in the header
        this.userMenu = page.locator(
            'button[data-slot="dropdown-menu-trigger"]'
        );

        // Exact Favorites menu option
        this.favouritesNavigation = page.getByText(
            'Favorites',
            { exact: true }
        );

        // Favorites page heading
        this.heading = page.getByRole('heading', {
            name: /favorites|favourites/i
        }).first();
    }

    // ==========================================
    // 1. OPEN FAVORITES PAGE
    // ==========================================

    async openFavourites() {

        // Step 1: Open user dropdown
        await this.userMenu.click();

        // Step 2: Verify Favorites option appears
        await expect(
            this.favouritesNavigation
        ).toBeVisible();

        // Step 3: Click Favorites
        await this.favouritesNavigation.click();

        // Step 4: Verify Favorites page opens
        await expect(
            this.heading
        ).toBeVisible();
    }

    // ==========================================
    // 2. VERIFY PRODUCT PRESENT
    // ==========================================

    async verifyProductPresent(productName) {

        await expect(
            this.page.getByText(productName, {
                exact: true
            }).first()
        ).toBeVisible();
    }

    // ==========================================
    // 3. VERIFY PRODUCT ABSENT
    // ==========================================

    async verifyProductAbsent(productName) {

        await expect(
            this.page.getByText(productName, {
                exact: true
            })
        ).toHaveCount(0);
    }
}

module.exports = FavouritesPage;