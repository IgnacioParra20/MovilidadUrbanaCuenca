import { defineConfig } from 'vitest/config';

export default defineConfig({
  root: process.cwd(),
  test: {
    coverage: { reportsDirectory: '../tests/reportes/modulo-6-viajes-ciclo-vida/coverage' },
    environment: 'node',
    globals: true,
    fileParallelism: false,
    include: [
      '../tests/modulo-6-viajes-ciclo-vida/pruebas/**/*.test.ts',
    ],
    exclude: ['../tests/modulo-6-viajes-ciclo-vida/tests-e2e/**'],
  },
});