import { defineConfig, devices } from '@playwright/test';

/**
 * Unit tests: Node.js puro (sin browser).
 * E2E: Chromium contra el frontend/API.
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  outputDir: "../../reportes/modulo-3-conductores-vehiculos/M3-Conductor/test-results",
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: [['list'], ['html', { outputFolder: process.cwd() + '/../../tests/reportes/modulo-3-conductores-vehiculos/M3-Conductor/playwright-report', open: 'never' }]],
  projects: [
    {
      name: 'unit',
      testDir: './pruebas',
      testMatch: /.*\.test\.js/,
      testIgnore: [/helpers/],
    },
    {
      name: 'e2e',
      testDir: './e2e',
      use: {
        ...devices['Desktop Chrome'],
        trace: 'on-first-retry',
      },
    },
  ],
});
