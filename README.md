# Playwright Capstone Project

Automated UI tests for the QA Brains practice shop
(https://practice.qabrains.com/ecommerce) using Playwright and JavaScript.

## Tech stack
Playwright Test, JavaScript (CommonJS), dotenv, Allure reporter, Chromium.

## Project structure
tests/      spec files (login, products, favourites, checkout)
pages/      page objects, one class per screen
fixtures/   custom fixtures (auto login, page objects, failure screenshot)
utils/      JsonReader, LoginHelper, ScreenshotHelper
testData/   testData.json (users, checkout details, product positions)

## Setup
1. npm install
2. npx playwright install chromium
3. Create a file named .env containing: BASE_URL=https://practice.qabrains.com

## Run the tests
npx playwright test                       (all tests)
npx playwright test --grep @smoke         (smoke tests only)
npx playwright test --headed              (watch the browser)

## Reports
npx playwright show-report                (Playwright HTML report)
Allure results are written to allure-results.

## Test coverage
Login (valid, invalid, empty fields), products (display, cart, sorting,
favourites, logout, access without login), favourites page, checkout.