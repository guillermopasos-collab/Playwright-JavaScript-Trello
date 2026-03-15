// @ts-check
import { defineConfig, devices } from '@playwright/test';
import  dotenv  from 'dotenv';

const testEnv = process.env.TEST_ENV || 'prod';
dotenv.config({path: `.env.${testEnv}` });

console.log('--------------------------------');
console.log('Running tests with configuration');
console.log('Environment:', process.env.TEST_ENV);
console.log('BASE_URL:', process.env.BASE_URL);
console.log('API_URL:', process.env.TRELLO_API_URL);
console.log('--------------------------------');


export default defineConfig({
  testDir: './tests',
  

  /* Timeouts */
  timeout: 30_000,
  expect: {
    timeout: 10_000
  },
  
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: 'html',

  use: {
    baseURL: process.env.BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10_000,
    navigationTimeout: 20_000,
    serviceWorkers: 'block', // Helps on the routing/intercept to not miss network events.
  },

  /* Configure projects for major browsers */
  projects: [
     {
      name: 'setup-auth',
      testMatch: /.*auth\.setup\.spec\.js/
    },

    {
      name: 'login-chromium',
      testMatch: /.*login\.spec\.js/,
      use: {
        ...devices['Desktop Chrome'],
        storageState: {cookies: [], origins: []},
        headless: false,
      },   
    },

    {
      name: 'chromium',
      testIgnore: [/.*login\.spec\.js/, /.*auth\.setup\.spec\.js/],
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'auth/user.json',
        headless: false,
      },   
    },

   

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://127.0.0.1:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

