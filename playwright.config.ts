
import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';
import { defineBddConfig } from 'playwright-bdd';

console.log('BASE_URL:', process.env.BASE_URL);

const bddTestDir = defineBddConfig({
  features: 'tests/features/**/*.feature',
  steps: [
    'tests/steps/**/*.ts',
    'fixtures/test-fixtures.ts'
  ],
});

export default defineConfig({
  /* Run tests in files in parallel */
  fullyParallel: true,

  /* Fail the build on CI if test.only is accidentally used */
  forbidOnly: !!process.env.CI,

  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,

  /* Use one worker on CI */
  workers: process.env.CI ? 1 : undefined,

  /* HTML test report */
  reporter: 'html',

  /* Shared settings */
  use: {
    baseURL: process.env.BASE_URL,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },

  /* Browser projects */
  projects: [
    // BDD tests
    {
      name: 'bdd-chromium',
      testDir: bddTestDir,
      testMatch: '**/*.spec.js',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'bdd-firefox',
      testDir: bddTestDir,
      testMatch: '**/*.spec.js',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'bdd-webkit',
      testDir: bddTestDir,
      testMatch: '**/*.spec.js',
      use: { ...devices['Desktop Safari'] },
    },

    // Native UI and API tests
    {
      name: 'chromium',
      testDir: './tests',
      testMatch: '**/*.spec.ts',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      testDir: './tests',
      testMatch: '**/*.spec.ts',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      testDir: './tests',
      testMatch: '**/*.spec.ts',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
