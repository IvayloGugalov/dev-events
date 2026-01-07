import { defineConfig, devices } from '@playwright/test'

/**
 * Playwright configuration for e2e testing
 */
export default defineConfig({
  testDir: './src/tests/e2e',
  testMatch: '**/*.test.ts',
  fullyParallel: false, // Run sequentially for debugging
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 1, // Single worker for debugging
  reporter: 'html',
  timeout: 60000, // Increase timeout to 60 seconds

  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    actionTimeout: 10000, // Increase action timeout
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // Disable firefox and webkit for now to debug
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],

  // Run local dev server before starting the tests
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
})
