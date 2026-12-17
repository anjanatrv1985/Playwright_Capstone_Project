# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: favourites.spec.js >> Favourites Page >> multiple products can be added to favourites
- Location: tests\favourites.spec.js:82:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: /favourites|favorites|wishlist/i }).first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: /favourites|favorites|wishlist/i }).first() with timeout 5000ms
  - waiting for getByRole('heading', { name: /favourites|favorites|wishlist/i }).first()

```

```yaml
- banner:
  - link "logo (Practice Site)":
    - /url: /ecommerce
    - img "logo"
    - text: (Practice Site)
  - button:
    - img
  - button "test@qabrains.com":
    - img
    - text: test@qabrains.com
    - img
- heading "Products" [level=3]
- paragraph: Order by
- combobox: Select...
- button:
  - button:
    - img
- link "Sample Shirt Name":
  - /url: /ecommerce/product-details?id=1
  - img "Sample Shirt Name"
- link "Sample Shirt Name":
  - /url: /ecommerce/product-details?id=1
- link "A sample description for the product.":
  - /url: /ecommerce/product-details?id=1
- text: $49.99
- button "Add to cart"
- button:
  - button:
    - img
- link "Sample Shoe Name":
  - /url: /ecommerce/product-details?id=2
  - img "Sample Shoe Name"
- link "Sample Shoe Name":
  - /url: /ecommerce/product-details?id=2
- link "A sample description for the product.":
  - /url: /ecommerce/product-details?id=2
- text: $89.00
- button "Add to cart"
- button:
  - button:
    - img
- link "Sample Jacket Name":
  - /url: /ecommerce/product-details?id=3
  - img "Sample Jacket Name"
- link "Sample Jacket Name":
  - /url: /ecommerce/product-details?id=3
- link "A sample description for the product.":
  - /url: /ecommerce/product-details?id=3
- text: $129.50
- button "Add to cart"
- button:
  - button:
    - img
- link "Sample Trouser Name":
  - /url: /ecommerce/product-details?id=4
  - img "Sample Trouser Name"
- link "Sample Trouser Name":
  - /url: /ecommerce/product-details?id=4
- link "A sample description for the product.":
  - /url: /ecommerce/product-details?id=4
- text: $72.00
- button "Add to cart"
- button:
  - button:
    - img
- link "Sample T-Shirt Name":
  - /url: /ecommerce/product-details?id=5
  - img "Sample T-Shirt Name"
- link "Sample T-Shirt Name":
  - /url: /ecommerce/product-details?id=5
- link "A sample description for the product.":
  - /url: /ecommerce/product-details?id=5
- text: $45.00
- button "Add to cart"
- button:
  - button:
    - img
- link "Sample Sunglass Name":
  - /url: /ecommerce/product-details?id=6
  - img "Sample Sunglass Name"
- link "Sample Sunglass Name":
  - /url: /ecommerce/product-details?id=6
- link "A sample description for the product.":
  - /url: /ecommerce/product-details?id=6
- text: $256.45
- button "Add to cart"
- button:
  - button:
    - img
- link "Sample Jacket Name":
  - /url: /ecommerce/product-details?id=7
  - img "Sample Jacket Name"
- link "Sample Jacket Name":
  - /url: /ecommerce/product-details?id=7
- link "A sample description for the product.":
  - /url: /ecommerce/product-details?id=7
- text: $111.00
- button "Add to cart"
- button:
  - button:
    - img
- link "Sample Sunglass Name":
  - /url: /ecommerce/product-details?id=8
  - img "Sample Sunglass Name"
- link "Sample Sunglass Name":
  - /url: /ecommerce/product-details?id=8
- link "A sample description for the product.":
  - /url: /ecommerce/product-details?id=8
- text: $256.45
- button "Add to cart"
- button:
  - button:
    - img
- link "Sample T-Shirt Name":
  - /url: /ecommerce/product-details?id=9
  - img "Sample T-Shirt Name"
- link "Sample T-Shirt Name":
  - /url: /ecommerce/product-details?id=9
- link "A sample description for the product.":
  - /url: /ecommerce/product-details?id=9
- text: $56.45
- button "Add to cart"
- contentinfo:
  - link "logo":
    - /url: https://qabrains.com
    - img "logo"
  - paragraph: QA Brains is the ultimate QA Community to exchange knowledge, seek advice, and engage in discussions that enhance Quality Assurance testers' skills and expertise.
  - heading "QA Topics" [level=3]
  - list:
    - listitem:
      - link "Web Testing":
        - /url: https://qabrains.com/topics/web-testing
    - listitem:
      - link "Interview Questions":
        - /url: https://qabrains.com/topics/interview-questions
    - listitem:
      - link "Testing Framework":
        - /url: https://qabrains.com/topics/testing-framework
    - listitem:
      - link "See more":
        - /url: https://qabrains.com/topics
        - text: See more
        - img
  - heading "Quick Links" [level=3]
  - list:
    - listitem:
      - link "Discussion":
        - /url: https://qabrains.com/discussion
    - listitem:
      - link "About Us":
        - /url: https://qabrains.com/about
    - listitem:
      - link "Terms & Conditions":
        - /url: https://qabrains.com/terms
    - listitem:
      - link "Privacy Policy":
        - /url: https://qabrains.com/policy
  - heading "Follow Us" [level=3]
  - link:
    - /url: https://www.linkedin.com/showcase/qabrainscom
    - img
  - link:
    - /url: https://www.facebook.com/qabrainscom
    - img
  - link:
    - /url: https://www.youtube.com/@QABrains
    - img
  - heading "For Support" [level=3]
  - link "support@qabrains.com":
    - /url: mailto:support@qabrains.com
  - paragraph: © 2026 QA Brains | All Rights Reserved
- region "Notifications alt+T":
  - list:
    - listitem:
      - img
      - text: Added to favorites
    - listitem:
      - img
      - text: Added to favorites
- alert
```

# Test source

```ts
  1  | // pages/FavouritesPage.js
  2  | 
  3  | const { expect } = require('@playwright/test');
  4  | 
  5  | class FavouritesPage {
  6  | 
  7  |     constructor(page) {
  8  | 
  9  |         this.page = page;
  10 | 
  11 |         // ==========================================
  12 |         // PAGE LOCATORS
  13 |         // ==========================================
  14 | 
  15 |         // Favourites page heading
  16 |         this.heading = page.getByRole('heading', {
  17 |             name: /favourites|favorites|wishlist/i
  18 |         }).first();
  19 | 
  20 |         // Navigation to the Favourites page
  21 |         this.favouritesNavigation = page.getByText(
  22 |             /favourites|favorites|wishlist/i
  23 |         ).first();
  24 | 
  25 |         // Candidate product-name locator.
  26 |         // Update after inspecting the Favourites page HTML.
  27 |         this.productNames = page.locator('h2, h3, h4');
  28 |     }
  29 | 
  30 |     // ==========================================
  31 |     // 1. OPEN FAVOURITES PAGE
  32 |     // ==========================================
  33 | 
  34 |     async openFavourites() {
  35 | 
  36 |         await this.favouritesNavigation.click();
  37 | 
> 38 |         await expect(this.heading).toBeVisible();
     |                                    ^ Error: expect(locator).toBeVisible() failed
  39 |     }
  40 | 
  41 |     // ==========================================
  42 |     // 2. VERIFY PRODUCT IS PRESENT
  43 |     // ==========================================
  44 | 
  45 |     async verifyProductPresent(productName) {
  46 | 
  47 |         await expect(
  48 |             this.page.getByText(productName, {
  49 |                 exact: true
  50 |             }).first()
  51 |         ).toBeVisible();
  52 |     }
  53 | 
  54 |     // ==========================================
  55 |     // 3. VERIFY PRODUCT IS ABSENT
  56 |     // ==========================================
  57 | 
  58 |     async verifyProductAbsent(productName) {
  59 | 
  60 |         await expect(
  61 |             this.page.getByText(productName, {
  62 |                 exact: true
  63 |             })
  64 |         ).toHaveCount(0);
  65 |     }
  66 | 
  67 |     // ==========================================
  68 |     // 4. GET FAVOURITE PRODUCT COUNT
  69 |     // ==========================================
  70 | 
  71 |     async getFavouriteCount() {
  72 | 
  73 |         return await this.productNames.count();
  74 |     }
  75 | }
  76 | 
  77 | module.exports = FavouritesPage;
```