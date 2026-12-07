import { defineConfig } from 'vitest/config';

export default defineConfig({
  root: process.cwd(),
  test: {
    coverage: { reportsDirectory: '../tests/reportes/modulo-9-reservas-programadas/coverage' },
    environment: 'node',
    include: ['../tests/modulo-9-reservas-programadas/pruebas/infrastructure/**/*.spec.ts'],
    maxWorkers: 1,
    testTimeout: 15_000,
    hookTimeout: 15_000,
  },
});
