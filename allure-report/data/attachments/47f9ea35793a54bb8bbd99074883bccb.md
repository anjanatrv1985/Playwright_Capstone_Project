# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: products.spec.js >> Products page >> Favourites >> @smoke clicking the heart changes its state
- Location: tests\products.spec.js:120:9

# Error details

```
ReferenceError: productsPage is not defined
```

# Test source

```ts
  21  |     // =====================================================
  22  |     // 1. PAGE LOAD AND DISPLAY
  23  |     // =====================================================
  24  |     test.describe('Page load and display', () => {
  25  | 
  26  |         test('@smoke products page opens after login', async ({ page }) => {
  27  |             await expect(productsPage.heading).toBeVisible();
  28  |             await expect(page).toHaveURL(/\/ecommerce$/);
  29  |         });
  30  | 
  31  |         test('logged-in user email is shown in the header', async ({ page }) => {
  32  |             await expect(page.getByText(data.validUser.email)).toBeVisible();
  33  |         });
  34  | 
  35  |         
  36  | 
  37  |         test('every product shows name, price, heart and Add to cart', async () => {
  38  |             const count = await productsPage.getProductCount();
  39  |             for (let i = 0; i < count; i++) {
  40  |                 const card = productsPage.card(i);
  41  |                 await expect(productsPage.nameOf(card)).toBeVisible();
  42  |                 await expect(productsPage.priceOf(card)).toHaveText(/^\$\d+\.\d{2}$/);
  43  |                 await expect(productsPage.heartOf(card)).toBeVisible();
  44  |                 await expect(productsPage.addToCartOf(card)).toBeVisible();
  45  |             }
  46  |         });
  47  | 
  48  |         
  49  | 
  50  |         
  51  | 
  52  |         
  53  | 
  54  |         test('page still shows all products after a reload', async ({ page }) => {
  55  |             const before = await productsPage.getProductCount();
  56  |             await page.reload();
  57  |             await expect(productsPage.heading).toBeVisible();
  58  |             expect(await productsPage.getProductCount()).toBe(before);
  59  |         });
  60  | 
  61  |         
  62  |     });
  63  | 
  64  |     // =====================================================
  65  |     // 2. ADD TO CART
  66  |     // =====================================================
  67  |     test.describe('Add to cart', () => {
  68  | 
  69  |         test('@smoke adding one product shows it in the cart', async ({ page, productsPage }) => {
  70  |             const name = await productsPage.addToCart(0);
  71  |             await productsPage.openCart();
  72  |             await expect(page.getByText(name).first()).toBeVisible();
  73  |         });
  74  | 
  75  |         test('adding several different products shows all of them in the cart', async ({ page }) => {
  76  |             const added = [];
  77  |             for (let i = 0; i < 3; i++) {
  78  |                 added.push(await productsPage.addToCart(i));
  79  |             }
  80  |             await productsPage.openCart();
  81  |             for (const name of added) {
  82  |                 await expect(page.getByText(name).first()).toBeVisible();
  83  |             }
  84  |         });
  85  | 
  86  |         
  87  |         test('cart icon opens the cart page', async ({ page }) => {
  88  |             await productsPage.openCart();
  89  |             await expect(page).toHaveURL(/cart/);
  90  |         });
  91  | 
  92  |         test('cart keeps the product after the page is reloaded', async ({ page }) => {
  93  |             const name = await productsPage.addToCart(0);
  94  |             await page.reload();
  95  |             await productsPage.openCart();
  96  |             await expect(page.getByText(name).first()).toBeVisible();
  97  |         });
  98  | 
  99  |            
  100 | 
  101 |     test('removing a product from the cart',async ({ page, productsPage, cartPage }) => {
  102 | 
  103 |         const name = await productsPage.addToCart(0);
  104 | 
  105 |          await productsPage.openCart();
  106 | 
  107 |         await cartPage.removeProduct(name);
  108 | 
  109 |         await expect(page.getByText(name)).toHaveCount(0);
  110 |             });
  111 |     });
  112 | 
  113 |  
  114 | 
  115 |     // =====================================================
  116 |     // 3. FAVOURITES (HEART ICON)
  117 |     // =====================================================
  118 |     test.describe('Favourites', () => {
  119 | 
  120 |         test('@smoke clicking the heart changes its state', async () => {
> 121 |             const before = await productsPage.getFavouriteState(0);
      |                            ^ ReferenceError: productsPage is not defined
  122 |             await productsPage.toggleFavourite(0);
  123 |             await expect.poll(() => productsPage.getFavouriteState(0)).not.toBe(before);
  124 | 
  125 |             await productsPage.toggleFavourite(0);                      // put it back
  126 |             await expect.poll(() => productsPage.getFavouriteState(0)).toBe(before);
  127 |         });
  128 | 
  129 |       
  130 |         
  131 | 
  132 |         test('favourite stays after the page is reloaded', async ({ page }) => {
  133 |             const before = await productsPage.getFavouriteState(0);
  134 |             await productsPage.toggleFavourite(0);
  135 |             await expect.poll(() => productsPage.getFavouriteState(0)).not.toBe(before);
  136 |             const afterClick = await productsPage.getFavouriteState(0);
  137 | 
  138 |             await page.reload();
  139 |             await expect(productsPage.heading).toBeVisible();
  140 |             expect(await productsPage.getFavouriteState(0)).toBe(afterClick);
  141 | 
  142 |             await productsPage.toggleFavourite(0);                      // clean up
  143 |         });
  144 | 
  145 |             });
  146 | 
  147 |     // =====================================================
  148 | // 4. SORTING ("ORDER BY")
  149 | // =====================================================
  150 | 
  151 | test.describe('Sorting', () => {
  152 | 
  153 |     
  154 | 
  155 |     test('@smoke Order by dropdown shows sorting options', async () => {
  156 | 
  157 |         const options =
  158 |             await productsPage.getSortOptions();
  159 | 
  160 |         console.log(
  161 |             'Sort options found:',
  162 |             options
  163 |         );
  164 | 
  165 |         expect(options.length)
  166 |             .toBeGreaterThan(0);
  167 | 
  168 |     });
  169 |     
  170 | 
  171 |     test('sorting by price low to high', async () => {
  172 | 
  173 |         await productsPage.selectSort(
  174 |             'Low to High (Price)'
  175 |         );
  176 | 
  177 |         await expect.poll(async () => {
  178 | 
  179 |             const prices =
  180 |                 await productsPage.getPrices();
  181 | 
  182 |             return JSON.stringify(prices) ===
  183 |                 JSON.stringify(
  184 |                     [...prices]
  185 |                     .sort((a, b) => a - b)
  186 |                 );
  187 | 
  188 |         }).toBe(true);
  189 | 
  190 |     });
  191 | 
  192 |     test('sorting by price high to low', async () => {
  193 | 
  194 |         await productsPage.selectSort(
  195 |             'High to Low (Price)'
  196 |         );
  197 | 
  198 |         await expect.poll(async () => {
  199 | 
  200 |             const prices =
  201 |                 await productsPage.getPrices();
  202 | 
  203 |             return JSON.stringify(prices) ===
  204 |                 JSON.stringify(
  205 |                     [...prices]
  206 |                     .sort((a, b) => b - a)
  207 |                 );
  208 | 
  209 |         }).toBe(true);
  210 | 
  211 |     });
  212 | 
  213 |     
  214 | // =====================================================
  215 | // 5. USER MENU / LOGOUT
  216 | // =====================================================
  217 | 
  218 | test.describe('User menu', () => {
  219 | 
  220 |     test(
  221 |         'user can log out from the products page',
```