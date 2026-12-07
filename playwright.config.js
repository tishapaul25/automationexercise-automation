// playwright.config.js : the "settings file" for all tests
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',               // where Playwright looks for *.spec.js files
  timeout: 60000,                   // max 60 seconds for one test
  expect: { timeout: 10000 },       // max 10 seconds for each expect(...) to become true
  retries: 1,                       // re-run a failed test once (public sites can be slow)
  workers: 1,                       // run one test at a time (shared website, shared data)
  reporter: [['list'], ['html', { open: 'never' }]], // console list + HTML report
  use: {
    baseURL: process.env.BASE_URL || 'https://automationexercise.com',
    headless: true,                 // set to false to WATCH the browser
    screenshot: 'only-on-failure',  // screenshot when a test fails
    video: 'retain-on-failure',     // video when a test fails
    trace: 'on-first-retry',        // detailed trace on the retry
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});