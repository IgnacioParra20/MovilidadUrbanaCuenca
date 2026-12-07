import { defineConfig } from 'vitest/config';

// Tests de integración: requieren el PostgreSQL de modulo8 levantado
// (docker compose up -d postgres). Cada archivo trabaja en un schema efímero.
export default defineConfig({
  root: process.cwd(),
  test: {
    coverage: { reportsDirectory: '../../../tests/reportes/modulo-8-notificaciones-documentos-soporte/services/support/coverage' },
    include: ['../../../tests/modulo-8-notificaciones-documentos-soporte/services/support/pruebas/integration/**/*.test.ts'],
    testTimeout: 30000,
    hookTimeout: 30000,
  },
});
