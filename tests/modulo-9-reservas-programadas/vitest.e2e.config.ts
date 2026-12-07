import { defineConfig } from 'vitest/config';

export default defineConfig({
  root: process.cwd(),
  test: {
    coverage: { reportsDirectory: '../tests/reportes/modulo-9-reservas-programadas/coverage' },
    environment: 'node',
    include: ['../tests/modulo-9-reservas-programadas/pruebas/e2e/**/*.test.ts'],
    maxWorkers: 1,
    testTimeout: 30_000,
    hookTimeout: 15_000,
  },
});
