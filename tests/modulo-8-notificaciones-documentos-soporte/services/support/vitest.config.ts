import { defineConfig } from 'vitest/config';

// Tests unitarios: no necesitan Docker ni servicios externos.
export default defineConfig({
  root: process.cwd(),
  test: {
    coverage: { reportsDirectory: '../../../tests/reportes/modulo-8-notificaciones-documentos-soporte/services/support/coverage' },
    include: ['../../../tests/modulo-8-notificaciones-documentos-soporte/services/support/unit/**/*.test.ts'],
  },
});
