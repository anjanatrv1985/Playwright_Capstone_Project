// @ts-check
import { defineConfig, devices } from '@playwright/test';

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


/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    
    trace: 'on-first-retry',
  },
  

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    }

  ]   
});

