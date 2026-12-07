import { defineConfig } from "vitest/config";

export default defineConfig({
  root: process.cwd(),
  test: {
    coverage: { reportsDirectory: '../../../tests/reportes/modulo-8-notificaciones-documentos-soporte/services/qr/coverage' },
    include: ["../../../tests/modulo-8-notificaciones-documentos-soporte/services/qr/pruebas/unit/**/*.test.ts", "../../../tests/modulo-8-notificaciones-documentos-soporte/services/qr/pruebas/integration/**/*.test.ts"],
    // Los logs JSON del servicio sólo se muestran en las pruebas que fallan.
    silent: "passed-only",
  },
});
