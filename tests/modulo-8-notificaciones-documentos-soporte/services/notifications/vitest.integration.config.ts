import { existsSync } from "node:fs";
import { loadEnvFile } from "node:process";
import { resolve } from "node:path";

import { defineConfig } from "vitest/config";

const localEnvPath = resolve(__dirname, "../../../../modulo-8-notificaciones-documentos-soporte", ".env");
if (!existsSync(localEnvPath)) {
  throw new Error("Falta modulo-8-notificaciones-documentos-soporte/.env para las pruebas de integración.");
}

loadEnvFile(localEnvPath);

if (process.env.NOTIFICATIONS_TEST_DATABASE_URL === undefined) {
  const password = process.env.NOTIFICATIONS_DB_PASSWORD;
  if (!password || password.startsWith("replace-with-")) {
    throw new Error("Configurar NOTIFICATIONS_DB_PASSWORD en modulo-8-notificaciones-documentos-soporte/.env.");
  }
  const port = process.env.POSTGRES_HOST_PORT ?? "5432";
  const database = process.env.NOTIFICATIONS_TEST_DB_NAME ?? "m8_notifications_test";

  process.env.NOTIFICATIONS_TEST_DATABASE_URL =
    `postgres://m8_notifications:${encodeURIComponent(password)}@localhost:${port}/${database}`;
}

export default defineConfig({
  root: process.cwd(),
  test: {
    coverage: { reportsDirectory: '../../../tests/reportes/modulo-8-notificaciones-documentos-soporte/services/notifications/coverage' },
    include: ["../../../tests/modulo-8-notificaciones-documentos-soporte/services/notifications/pruebas/integration-db/**/*.test.ts"],
    fileParallelism: false,
  },
});
