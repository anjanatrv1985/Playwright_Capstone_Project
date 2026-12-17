# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: checkout.spec.js >> Checkout Process >> @smoke complete end-to-end purchase
- Location: tests\checkout.spec.js:106:5

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /cart/i
Received string:  "https://practice.qabrains.com/ecommerce"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    13 × locator resolved to <html lang="en" data-theme="light">…</html>
       - unexpected value "https://practice.qabrains.com/ecommerce"

```

```yaml
- banner:
  - link "logo (Practice Site)":
    - /url: /ecommerce
    - img "logo"
    - text: (Practice Site)
  - button "1":
    - img
    - text: "1"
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
- button "Remove from cart"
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
- region "Notifications alt+T"
- alert
```

# Test source

```ts
  65  |             name: /add to cart/i
  66  |         });
  67  |     }
  68  | 
  69  |     removeFromCartOf(card) {
  70  | 
  71  |         return card.getByRole('button', {
  72  |             name: /remove/i
  73  |         });
  74  |     }
  75  | 
  76  |     imageOf(card) {
  77  | 
  78  |         return card.locator('img').first();
  79  |     }
  80  | 
  81  |     // ==================================================
  82  |     // DATA EXTRACTION
  83  |     // ==================================================
  84  | 
  85  |     async getProductCount() {
  86  | 
  87  |         return await this.addToCartButtons.count();
  88  |     }
  89  | 
  90  |     async getNames() {
  91  | 
  92  |         const count = await this.getProductCount();
  93  | 
  94  |         const names = [];
  95  | 
  96  |         for (let i = 0; i < count; i++) {
  97  | 
  98  |             names.push(
  99  |                 (
  100 |                     await this.nameOf(
  101 |                         this.card(i)
  102 |                     ).textContent()
  103 |                 ).trim()
  104 |             );
  105 |         }
  106 | 
  107 |         return names;
  108 |     }
  109 | 
  110 |     async getPrices() {
  111 | 
  112 |         const count = await this.getProductCount();
  113 | 
  114 |         const prices = [];
  115 | 
  116 |         for (let i = 0; i < count; i++) {
  117 | 
  118 |             const text =
  119 |                 await this.priceOf(
  120 |                     this.card(i)
  121 |                 ).textContent();
  122 | 
  123 |             prices.push(
  124 |                 Number(
  125 |                     text.replace('$', '')
  126 |                 )
  127 |             );
  128 |         }
  129 | 
  130 |         return prices;
  131 |     }
  132 | 
  133 |     // ==================================================
  134 |     // CART ACTIONS
  135 |     // ==================================================
  136 | 
  137 |     async addToCart(index) {
  138 | 
  139 |         const productName =
  140 |             (
  141 |                 await this.nameOf(
  142 |                     this.card(index)
  143 |                 ).textContent()
  144 |             ).trim();
  145 | 
  146 |         await this.addToCartOf(
  147 |             this.card(index)
  148 |         ).click();
  149 | 
  150 |         return productName;
  151 |     }
  152 | 
  153 |     async removeFromCart(index) {
  154 | 
  155 |         await this.removeFromCartOf(
  156 |             this.card(index)
  157 |         ).click();
  158 |     }
  159 | 
  160 |     async openCart() {
  161 | 
  162 |         await this.cartIcon.click();
  163 | 
  164 |         await expect(this.page)
> 165 |             .toHaveURL(/cart/i);
      |              ^ Error: expect(page).toHaveURL(expected) failed
  166 |     }
  167 | 
  168 |     // ==================================================
  169 |     // FAVORITES
  170 |     // ==================================================
  171 | 
  172 |     async toggleFavourite(index) {
  173 | 
  174 |         await this.heartOf(
  175 |             this.card(index)
  176 |         ).click();
  177 |     }
  178 | 
  179 |     async getFavouriteState(index) {
  180 | 
  181 |         return await this.heartOf(
  182 |             this.card(index)
  183 |         ).evaluate(btn => {
  184 | 
  185 |             const svg =
  186 |                 btn.querySelector('svg');
  187 | 
  188 |             const style =
  189 |                 getComputedStyle(svg);
  190 | 
  191 |             return `${style.fill}-${style.stroke}`;
  192 |         });
  193 |     }
  194 | 
  195 |     // ==================================================
  196 |     // SORTING
  197 |     // ==================================================
  198 | 
  199 |     async getSortOptions() {
  200 | 
  201 |         await this.sortDropdown.click();
  202 | 
  203 |         const options =
  204 |             await this.page
  205 |                 .getByRole('option')
  206 |                 .allInnerTexts();
  207 | 
  208 |         await this.page.keyboard.press('Escape');
  209 | 
  210 |         return options;
  211 |     }
  212 | 
  213 |     async selectSort(optionText) {
  214 | 
  215 |     // Open sorting dropdown
  216 |     await this.sortDropdown.click();
  217 | 
  218 |     // Find the exact sorting option
  219 |     const option = this.page.getByRole('option', {
  220 |         name: optionText,
  221 |         exact: true
  222 |     });
  223 | 
  224 |     // Verify option exists
  225 |     await expect(option).toBeVisible();
  226 | 
  227 |     // Click the option
  228 |     await option.click();
  229 | 
  230 |     // Print the selected option for debugging
  231 |     console.log('Sorting selected:', optionText);
  232 | }
  233 | 
  234 |     // Get product names in their actual screen position order
  235 | async getNamesInVisualOrder() {
  236 | 
  237 |     const count = await this.getProductCount();
  238 | 
  239 |     const products = [];
  240 | 
  241 |     for (let i = 0; i < count; i++) {
  242 | 
  243 |         const nameLocator = this.nameOf(this.card(i));
  244 | 
  245 |         const name = (await nameLocator.innerText()).trim();
  246 | 
  247 |         const box = await nameLocator.boundingBox();
  248 | 
  249 |         if (!box) {
  250 |             throw new Error(
  251 |                 `Product ${i} is not visible on the page`
  252 |             );
  253 |         }
  254 | 
  255 |         products.push({
  256 |             name: name,
  257 |             x: box.x,
  258 |             y: box.y
  259 |         });
  260 |     }
  261 | 
  262 |     // Sort by screen position:
  263 |     // top to bottom, then left to right
  264 |     products.sort((a, b) => {
  265 | 
```