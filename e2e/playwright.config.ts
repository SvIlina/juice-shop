import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  retries: 0,
  use: {
    baseURL: 'http://localhost:3000',
    headless: true,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },
  // Start Juice Shop for tests (uses the repo's start script)
  webServer: {
    command: 'npm start',
    port: 3000,
    reuseExistingServer: true,
    timeout: 120_000
  },
  // If you want to run in all 3 browsers, uncomment:
  // projects: [
  //   { name: 'chromium', use: { browserName: 'chromium' } },
  //   { name: 'firefox',  use: { browserName: 'firefox'  } },
  //   { name: 'webkit',   use: { browserName: 'webkit'   } }
  // ],
});