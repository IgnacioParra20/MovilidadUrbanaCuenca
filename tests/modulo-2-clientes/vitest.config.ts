import { defineConfig } from 'vitest/config';

export default defineConfig({
  root: process.cwd(),
  test: {
    coverage: { reportsDirectory: '../tests/reportes/modulo-2-clientes/coverage' },
    include: ['../tests/modulo-2-clientes/pruebas/unit/**/*.test.ts', '../tests/modulo-2-clientes/pruebas/integration/**/*.test.ts'],
    exclude: ['../tests/modulo-2-clientes/pruebas/e2e/**', 'node_modules/**'],
    setupFiles: ['../tests/modulo-2-clientes/pruebas/setup/m1-profile.ts']
  }
});
