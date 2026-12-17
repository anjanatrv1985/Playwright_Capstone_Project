# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: checkout.spec.js >> Checkout Process >> checkout accepts valid customer information
- Location: tests\checkout.spec.js:41:5

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.fill: Test timeout of 60000ms exceeded.
Call log:
  - waiting for getByLabel(/email/i)

```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - generic [ref=f1e2]:
    - banner [ref=f1e3]:
      - generic [ref=f1e5]:
        - link "logo (Practice Site)" [ref=f1e6] [cursor=pointer]:
          - /url: /ecommerce
          - img "logo" [ref=f1e7]
          - generic [ref=f1e8]: (Practice Site)
        - generic [ref=f1e9]:
          - button "1" [ref=f1e10] [cursor=pointer]
          - button "test@qabrains.com" [ref=f1e14] [cursor=pointer]
    - generic [ref=f1e22]:
      - 'heading "Checkout: Your Information" [level=3] [ref=f1e23]'
      - generic [ref=f1e24]:
        - generic [ref=f1e25]:
          - generic [ref=f1e26]: Email
          - textbox [disabled] [ref=f1e27]: test@qabrains.com
        - generic [ref=f1e28]:
          - generic [ref=f1e29]: First Name
          - textbox "Ex. John" [ref=f1e30]
        - generic [ref=f1e31]:
          - generic [ref=f1e32]: Last Name
          - textbox "Ex. Doe" [ref=f1e33]
        - generic [ref=f1e34]:
          - generic [ref=f1e35]: Zip Code
          - textbox [ref=f1e36]: "1207"
      - generic [ref=f1e37]:
        - button "Cancel" [ref=f1e38] [cursor=pointer]
        - button "Continue" [ref=f1e42] [cursor=pointer]
    - contentinfo [ref=f1e46]:
      - generic [ref=f1e48]:
        - generic [ref=f1e49]:
          - link [ref=f1e50] [cursor=pointer]:
            - /url: https://qabrains.com/
            - img "logo" [ref=f1e51]
          - paragraph [ref=f1e52]: QA Brains is the ultimate QA Community to exchange knowledge, seek advice, and engage in discussions that enhance Quality Assurance testers' skills and expertise.
        - generic [ref=f1e53]:
          - heading "QA Topics" [level=3] [ref=f1e54]
          - list [ref=f1e55]:
            - listitem [ref=f1e56]:
              - link "Web Testing" [ref=f1e57] [cursor=pointer]:
                - /url: https://qabrains.com/topics/web-testing
            - listitem [ref=f1e58]:
              - link "Interview Questions" [ref=f1e59] [cursor=pointer]:
                - /url: https://qabrains.com/topics/interview-questions
            - listitem [ref=f1e60]:
              - link "Testing Framework" [ref=f1e61] [cursor=pointer]:
                - /url: https://qabrains.com/topics/testing-framework
            - listitem [ref=f1e62]:
              - link "See more" [ref=f1e63] [cursor=pointer]:
                - /url: https://qabrains.com/topics
        - generic [ref=f1e67]:
          - heading "Quick Links" [level=3] [ref=f1e68]
          - list [ref=f1e69]:
            - listitem [ref=f1e70]:
              - link "Discussion" [ref=f1e71] [cursor=pointer]:
                - /url: https://qabrains.com/discussion
            - listitem [ref=f1e72]:
              - link "About Us" [ref=f1e73] [cursor=pointer]:
                - /url: https://qabrains.com/about
            - listitem [ref=f1e74]:
              - link "Terms & Conditions" [ref=f1e75] [cursor=pointer]:
                - /url: https://qabrains.com/terms
            - listitem [ref=f1e76]:
              - link "Privacy Policy" [ref=f1e77] [cursor=pointer]:
                - /url: https://qabrains.com/policy
        - generic [ref=f1e78]:
          - heading "Follow Us" [level=3] [ref=f1e79]
          - generic [ref=f1e80]:
            - link [ref=f1e81] [cursor=pointer]:
              - /url: https://www.linkedin.com/showcase/qabrainscom
            - link [ref=f1e84] [cursor=pointer]:
              - /url: https://www.facebook.com/qabrainscom
            - link [ref=f1e88] [cursor=pointer]:
              - /url: https://www.youtube.com/@QABrains
          - generic [ref=f1e92]:
            - heading "For Support" [level=3] [ref=f1e93]
            - link "support@qabrains.com" [ref=f1e94] [cursor=pointer]:
              - /url: mailto:support@qabrains.com
      - paragraph [ref=f1e96]: © 2026 QA Brains | All Rights Reserved
  - region "Notifications alt+T"
  - alert [ref=f1e97]
```

# Test source

```ts
  1  | const { expect } = require('@playwright/test');
  2  | 
  3  | class CheckoutPage {
  4  | 
  5  |     constructor(page) {
  6  | 
  7  |         this.page = page;
  8  | 
  9  |         // Checkout page heading
  10 |         this.heading = page.getByRole('heading', {
  11 |             name: /checkout/i
  12 |         }).first();
  13 | 
  14 |         // Example checkout form locators.
  15 |         // Verify these against the actual checkout HTML.
  16 |         this.email = page.getByLabel(/email/i);
  17 |         this.firstName = page.getByLabel(/first name/i);
  18 | 
  19 |         this.lastName = page.getByLabel(/last name/i);    
  20 | 
  21 |         this.postalCode =
  22 |             page.getByLabel(/postal code|zip code/i);
  23 | 
  24 |         
  25 | 
  26 |         // Checkout navigation buttons
  27 |         this.continueButton = page.getByRole('button', {
  28 |             name: /continue|next/i
  29 |         });
  30 | 
  31 |         this.placeOrderButton = page.getByRole('button', {
  32 |             name: /place order|complete order|finish/i
  33 |         });
  34 | 
  35 |         // Order confirmation
  36 |         this.orderConfirmation =
  37 |             page.getByText(/order.*successful|thank you|order confirmed/i);
  38 |     }
  39 | 
  40 |     // Verify checkout page
  41 |     async verifyCheckoutPage() {
  42 | 
  43 |         await expect(this.heading).toBeVisible();
  44 |     }
  45 | 
  46 |     // Enter checkout information
  47 |     async fillCheckoutDetails(data) {
  48 | 
> 49 |          await this.email.fill(data.email);
     |                           ^ Error: locator.fill: Test timeout of 60000ms exceeded.
  50 |         await this.firstName.fill(data.firstName);
  51 | 
  52 |         await this.lastName.fill(data.lastName);
  53 | 
  54 | 
  55 |         await this.postalCode.fill(data.postalCode);
  56 |     }
  57 | 
  58 |     // Proceed to the next checkout step
  59 |     async continueCheckout() {
  60 | 
  61 |         await this.continueButton.click();
  62 |     }
  63 | 
  64 |     // Submit order
  65 |     async placeOrder() {
  66 | 
  67 |         await this.placeOrderButton.click();
  68 |     }
  69 | 
  70 |     // Verify successful order
  71 |     async verifyOrderSuccess() {
  72 | 
  73 |         await expect(
  74 |             this.orderConfirmation
  75 |         ).toBeVisible();
  76 |     }
  77 | }
  78 | 
  79 | module.exports = CheckoutPage;
```