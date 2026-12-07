import { defineConfig } from "vitest/config";

export default defineConfig({
  root: process.cwd(),
  test: {
    coverage: { reportsDirectory: '../../../tests/reportes/modulo-8-notificaciones-documentos-soporte/services/notifications/coverage' }, include: ["../../../tests/modulo-8-notificaciones-documentos-soporte/services/notifications/pruebas/unit/**/*.test.ts", "../../../tests/modulo-8-notificaciones-documentos-soporte/services/notifications/pruebas/integration/**/*.test.ts"] },
});
