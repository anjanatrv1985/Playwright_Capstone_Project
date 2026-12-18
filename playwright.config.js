// @ts-check
const { defineConfig } = require('@playwright/test');

require('dotenv').config();

if (!process.env.BASE_URL) {
    throw new Error('BASE_URL is missing from .env');
}

module.exports = defineConfig({
 
    testDir: './tests',
 
    timeout: 30000,
 
    expect: {
        timeout: 5000
    },
 
    fullyParallel: false,
 
    workers: 1,
 
    retries: 0,
 
    reporter: [
 
        ['list'],
 
        ['html', {
            outputFolder: 'playwright-report',
            open: 'never'
        }],
 
        ['allure-playwright', {
            resultsDir: 'allure-results'
        }]
    ],
 
    outputDir: 'test-results',
 
    use: {
 
        baseURL: process.env.BASE_URL,
 
        browserName: 'chromium',
 
        headless: true,
 
        // Automatic screenshots on test failure
        screenshot: 'only-on-failure',
 
        // Keep videos for failed tests
        video: 'retain-on-failure',
 
        // Keep traces for failed tests
        trace: 'retain-on-failure'
    }
 
});

