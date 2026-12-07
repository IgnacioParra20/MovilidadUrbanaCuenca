import { defineConfig } from '@playwright/test';

export default defineConfig({
  outputDir: "../reportes/modulo-5-solicitud-despacho/test-results",
  testDir: './pruebas/e2e',
  testMatch: '../../modulo-5-solicitud-despacho/**/*.e2e.test.ts',
  fullyParallel: false,
  retries: 0,
  timeout: 30_000,
  use: {
    baseURL: 'http://localhost:3055',
    headless: true,
    screenshot: 'only-on-failure',
  },
  webServer: {
    cwd: process.cwd(),
    command: 'npx ts-node src/index.ts',
    port: 3055,
    timeout: 15_000,
    reuseExistingServer: true,
    env: {
      PORT: '3055',
    },
  },
});
