import { defineConfig } from 'vitest/config';

export default defineConfig({
  root: process.cwd(),
  test: {
    environment: 'node',
    include: ['../tests/modulo-9-reservas-programadas/pruebas/**/*.test.ts'],
    exclude: ['../tests/modulo-9-reservas-programadas/pruebas/e2e/**/*.test.ts'],
    maxWorkers: 1,
    coverage: {
      provider: 'v8',
      reportsDirectory: '../tests/reportes/modulo-9-reservas-programadas/coverage',
      reporter: ['text', 'html', 'json-summary'],
      include: ['src/**/*.ts'],
      exclude: ['src/stubs/**', 'src/server.ts'],
      thresholds: {
        statements: 80,
        branches: 75,
        functions: 80,
        lines: 80,
      },
    },
  },
});
