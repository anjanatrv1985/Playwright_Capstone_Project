# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: checkout.spec.js >> Checkout Process >> checkout accepts valid customer information
- Location: tests\checkout.spec.js:41:5

# Error details

```
Test timeout of 30000ms exceeded while setting up "loggedInPage".
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://practice.qabrains.com/ecommerce/login", waiting until "load"

```

# Page snapshot

```yaml
- generic [active]:
  - region "Notifications alt+T"
```

# Test source

```ts
  1  | const { expect } = require('@playwright/test');
  2  | 
  3  | class LoginHelper {
  4  | 
  5  |     constructor(page) {
  6  |         this.page = page;
  7  |     }
  8  | 
  9  |     async login(email, password) {
  10 | 
> 11 |         await this.page.goto('/ecommerce/login');
     |                         ^ Error: page.goto: Test timeout of 30000ms exceeded.
  12 | 
  13 |         await this.page.locator('#email').fill(email);
  14 | 
  15 |         await this.page.locator('#password').fill(password);
  16 | 
  17 |         await this.page.getByRole('button', {
  18 |             name: 'Login',
  19 |             exact: true
  20 |         }).click();
  21 | 
  22 |         await expect(this.page).toHaveURL(/\/ecommerce$/);
  23 |     }
  24 | }
  25 | 
  26 | module.exports = LoginHelper;
```