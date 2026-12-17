# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: products.spec.js >> Products page >> Sorting >> sorting by price low to high
- Location: tests\products.spec.js:171:5

# Error details

```
ReferenceError: productsPage is not defined
```

# Test source

```ts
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
  121 |             const before = await productsPage.getFavouriteState(0);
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
> 173 |         await productsPage.selectSort(
      |         ^ ReferenceError: productsPage is not defined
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
  222 |         async ({ page }) => {
  223 | 
  224 |             await productsPage.openUserMenu(
  225 |                 data.validUser.email
  226 |             );
  227 | 
  228 |             await page
  229 |                 .getByText(
  230 |                     /logout|log out|sign out/i
  231 |                 )
  232 |                 .first()
  233 |                 .click();
  234 | 
  235 |             await page
  236 |                 .getByRole('button', {
  237 |                     name: /^logout$/i
  238 |                 })
  239 |                 .last()
  240 |                 .click();
  241 | 
  242 |             await expect(page)
  243 |                 .toHaveURL(/\/ecommerce$/);
  244 | 
  245 |         }
  246 |     );
  247 | 
  248 | });
  249 | 
  250 | }); // CLOSES Products page describe
  251 | 
  252 | // =====================================================
  253 | // 6. WITHOUT LOGGING IN
  254 | // =====================================================
  255 | 
  256 | test.describe('Products page without login', () => {
  257 | 
  258 |     test(
  259 |         'opening the products page directly sends you to login',
  260 |         async ({ page }) => {
  261 | 
  262 |             await page.goto('/ecommerce');
  263 | 
  264 |             await expect(page)
  265 |                 .toHaveURL(/login/);
  266 | 
  267 |         }
  268 |     );
  269 | 
  270 | });
  271 | });
```