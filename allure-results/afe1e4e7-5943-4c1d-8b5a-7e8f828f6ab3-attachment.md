# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: products.spec.js >> Products page >> Add to cart >> removing a product from the cart
- Location: tests\products.spec.js:101:5

# Error details

```
TypeError: LoginHelper is not a constructor
```

# Test source

```ts
  1  | const { test: base, expect } = require('@playwright/test');
  2  | const ScreenshotHelper = require('../utils/screenshotHelper');
  3  | const ProductsPage = require('../pages/ProductsPage');
  4  | const CartPage = require('../pages/CartPage');
  5  | 
  6  | const LoginHelper = require('../utils/loginHelper');
  7  | const JsonReader = require('../utils/jsonReader');
  8  | 
  9  | const data = JsonReader.getTestData();
  10 | 
  11 | const test = base.extend({
  12 | 
  13 |     // Login utility for each test
  14 |     loginHelper: async ({ page }, use) => {
  15 | 
> 16 |         const loginHelper = new LoginHelper(page);
     |                             ^ TypeError: LoginHelper is not a constructor
  17 | 
  18 |         await use(loginHelper);
  19 |     },
  20 | 
  21 |     // An authenticated page, used only when requested
  22 |     loggedInPage: async ({ page, loginHelper }, use) => {
  23 | 
  24 |         await loginHelper.login(
  25 |             data.validUser.email,
  26 |             data.validUser.password
  27 |         );
  28 | 
  29 |         await use(page);
  30 |     },
  31 | 
  32 |     // Products page object
  33 |     productsPage: async ({ loggedInPage }, use) => {
  34 | 
  35 |         const productsPage = new ProductsPage(loggedInPage);
  36 | 
  37 |         await use(productsPage);
  38 |     },
  39 | 
  40 |     // Cart page object
  41 |     cartPage: async ({ page }, use) => {
  42 | 
  43 |         const cartPage = new CartPage(page);
  44 | 
  45 |         await use(cartPage);
  46 |     },
  47 |     failureScreenshot: [
  48 |     async ({ page }, use, testInfo) => {
  49 | 
  50 |         await use();
  51 | 
  52 |         if (testInfo.status !== testInfo.expectedStatus) {
  53 | 
  54 |             try {
  55 |                 await ScreenshotHelper.captureFailure(
  56 |                     page,
  57 |                     testInfo
  58 |                 );
  59 |             } catch (error) {
  60 |                 console.error(
  61 |                     'Failure screenshot could not be captured:',
  62 |                     error.message
  63 |                 );
  64 |             }
  65 |         }
  66 |     },
  67 |     { auto: true }
  68 | ]
  69 | 
  70 | });
  71 | 
  72 | module.exports = { test, expect };
```