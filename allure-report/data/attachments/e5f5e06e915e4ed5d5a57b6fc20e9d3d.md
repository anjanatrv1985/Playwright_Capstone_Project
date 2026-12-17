# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: favourites.spec.js >> Favourites Page >> @smoke user can add a product to favourites
- Location: tests\favourites.spec.js:17:5

# Error details

```
Test timeout of 30000ms exceeded while setting up "loggedInPage".
```

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /\/ecommerce$/
Received string:  "https://practice.qabrains.com/ecommerce/login"

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    7 × locator resolved to <html lang="en" data-theme="light">…</html>
      - unexpected value "https://practice.qabrains.com/ecommerce/login"
  - Test timeout of 30000ms exceeded.

```

```yaml
- region "Notifications alt+T"
- alert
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
  11 |         // Navigate when the initial HTML has loaded
  12 |         await this.page.goto('/ecommerce/login', {
  13 |             waitUntil: 'domcontentloaded'
  14 |         });
  15 | 
  16 |         // Wait for login form
  17 |         const emailTextbox = this.page.locator('#email');
  18 |         const passwordTextbox = this.page.locator('#password');
  19 | 
  20 |         const loginButton = this.page.getByRole('button', {
  21 |             name: 'Login',
  22 |             exact: true
  23 |         });
  24 | 
  25 |         await expect(emailTextbox).toBeVisible();
  26 | 
  27 |         await expect(passwordTextbox).toBeVisible();
  28 | 
  29 |         // Enter credentials
  30 |         await emailTextbox.fill(email);
  31 |         await passwordTextbox.fill(password);
  32 | 
  33 |         // Submit login
  34 |         await loginButton.click();
  35 | 
  36 |         // Verify successful navigation
  37 |         await expect(this.page)
> 38 |             .toHaveURL(/\/ecommerce$/);
     |              ^ Error: expect(page).toHaveURL(expected) failed
  39 |     }
  40 | }
  41 | 
  42 | module.exports = LoginHelper;
```