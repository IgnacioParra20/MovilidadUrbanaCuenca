import { defineConfig } from 'vitest/config';

export default defineConfig({
  root: process.cwd(),
  test: {
    coverage: { reportsDirectory: '../tests/reportes/modulo-4-ubicacion-disponibilidad/coverage' },
    globals: true,
    environment: 'node',
    include: ['../tests/modulo-4-ubicacion-disponibilidad/pruebas/**/*.test.ts']
  }
});
