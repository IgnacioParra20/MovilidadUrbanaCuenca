import { defineConfig, mergeConfig } from 'vitest/config';
import base from './vitest.config.js';
export default mergeConfig(
  base,
  defineConfig({
  root: process.cwd(),
    test: {
    coverage: { reportsDirectory: '../tests/reportes/modulo-9-reservas-programadas/coverage' },
      include: ['../tests/modulo-9-reservas-programadas/pruebas/**/*.test.ts', '../tests/modulo-9-reservas-programadas/pruebas/infrastructure/**/*.spec.ts'],
      exclude: ['../tests/modulo-9-reservas-programadas/pruebas/e2e/**'],
      testTimeout: 15000,
      hookTimeout: 15000,
    },
  }),
);
