import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 30_000,
  use: { baseURL: 'http://127.0.0.1:3100', trace: 'retain-on-failure' },
  webServer: {
    command: 'npm run build && npm run start -- --port 3100',
    url: 'http://127.0.0.1:3100/en',
    reuseExistingServer: false,
    timeout: 120_000,
    env: { ADMIN_PASSWORD: 'test-password-123', ADMIN_SESSION_SECRET: '0123456789abcdef0123456789abcdef', ADMIN_STORAGE: 'local' },
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
