import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  use: {
    baseURL: 'http://127.0.0.1:5173',
    headless: true,
    viewport: { width: 1440, height: 1000 },
    launchOptions: {
      ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}),
      args: ['--no-sandbox'],
    },
  },
  webServer: [
    {
      command: 'node --import tsx e2e/server.ts',
      env: { DATABASE_PATH: ':memory:' },
      url: 'http://127.0.0.1:3001/health/ready',
      reuseExistingServer: false,
      timeout: 60000,
    },
    {
      command: 'npm run dev -w @uappa/web -- --host 127.0.0.1',
      url: 'http://127.0.0.1:5173',
      reuseExistingServer: false,
      timeout: 60000,
    },
  ],
});
