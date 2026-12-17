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
  - waiting for getByRole('textbox', { name: /zip code/i })

```

# Page snapshot

```yaml
- generic [ref=f1e1]:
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
          - textbox "Ex. John" [ref=f1e30]: Ann
        - generic [ref=f1e31]:
          - generic [ref=f1e32]: Last Name
          - textbox "Ex. Doe" [active] [ref=f1e33]: Jacob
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
  1   | // pages/CheckoutPage.js
  2   | 
  3   | const { expect } = require('@playwright/test');
  4   | 
  5   | class CheckoutPage {
  6   | 
  7   |     constructor(page) {
  8   | 
  9   |         this.page = page;
  10  | 
  11  |         // Checkout information heading
  12  |         this.heading = page.getByRole('heading', {
  13  |             name: /checkout:\s*your information/i
  14  |         });
  15  | 
  16  |         // Email is displayed automatically.
  17  |         // We will validate it rather than fill it.
  18  |         this.emailDisplay = page.getByText(
  19  |             'test@qabrains.com',
  20  |             { exact: true }
  21  |         );
  22  | 
  23  |         // First Name input
  24  |         this.firstName = page.getByPlaceholder('Ex. John');
  25  | 
  26  |         // Last Name input
  27  |         this.lastName = page.getByPlaceholder('Ex. Doe');
  28  | 
  29  |         // Zip Code input
  30  |         this.zipCode = page.getByRole('textbox', {
  31  |             name: /zip code/i
  32  |         });
  33  | 
  34  |         // Continue button
  35  |         this.continueButton = page.getByRole('button', {
  36  |             name: /continue/i
  37  |         });
  38  | 
  39  |         // Candidate order submission button
  40  |         // Verify against the next checkout page.
  41  |         this.finishButton = page.getByRole('button', {
  42  |             name: /finish|place order|complete order/i
  43  |         });
  44  | 
  45  |         // Candidate confirmation message
  46  |         this.orderConfirmation = page.getByText(
  47  |             /thank you|order successful|order confirmed/i
  48  |         );
  49  |     }
  50  | 
  51  |     // ==================================================
  52  |     // VERIFY CHECKOUT PAGE
  53  |     // ==================================================
  54  | 
  55  |     async verifyCheckoutPage() {
  56  | 
  57  |         await expect(this.heading).toBeVisible();
  58  |     }
  59  | 
  60  |     // ==================================================
  61  |     // VERIFY EMAIL
  62  |     // ==================================================
  63  | 
  64  |     async verifyEmail(email) {
  65  | 
  66  |         await expect(
  67  |             this.page.getByText(email, { exact: true }).last()
  68  |         ).toBeVisible();
  69  |     }
  70  | 
  71  |     // ==================================================
  72  |     // FILL CHECKOUT DETAILS
  73  |     // ==================================================
  74  | 
  75  |     async fillCheckoutDetails(data) {
  76  | 
  77  |         await this.firstName.fill(data.firstName);
  78  | 
  79  |         await this.lastName.fill(data.lastName);
  80  | 
> 81  |         await this.zipCode.fill(data.postalCode);
      |                            ^ Error: locator.fill: Test timeout of 60000ms exceeded.
  82  |     }
  83  | 
  84  |     // ==================================================
  85  |     // VERIFY CHECKOUT DETAILS
  86  |     // ==================================================
  87  | 
  88  |     async verifyEnteredDetails(data) {
  89  | 
  90  |         await expect(this.firstName)
  91  |             .toHaveValue(data.firstName);
  92  | 
  93  |         await expect(this.lastName)
  94  |             .toHaveValue(data.lastName);
  95  | 
  96  |         await expect(this.zipCode)
  97  |             .toHaveValue(data.postalCode);
  98  |     }
  99  | 
  100 |     // ==================================================
  101 |     // CONTINUE CHECKOUT
  102 |     // ==================================================
  103 | 
  104 |     async continueCheckout() {
  105 | 
  106 |         await this.continueButton.click();
  107 |     }
  108 | 
  109 |     // ==================================================
  110 |     // PLACE ORDER
  111 |     // ==================================================
  112 | 
  113 |     async placeOrder() {
  114 | 
  115 |         await this.finishButton.click();
  116 |     }
  117 | 
  118 |     // ==================================================
  119 |     // VERIFY ORDER SUCCESS
  120 |     // ==================================================
  121 | 
  122 |     async verifyOrderSuccess() {
  123 | 
  124 |         await expect(this.orderConfirmation)
  125 |             .toBeVisible();
  126 |     }
  127 | }
  128 | 
  129 | module.exports = CheckoutPage;
```