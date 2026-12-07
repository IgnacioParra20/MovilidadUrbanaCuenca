import { defineConfig } from "@playwright/test";

export default defineConfig({
  outputDir: "../reportes/modulo-7-tarifas-pagos-liquidaciones/test-results",
  testDir: "./pruebas",
  testMatch: "../../modulo-7-tarifas-pagos-liquidaciones/**/*.spec.ts",
  timeout: 30000,
  use: {
    baseURL: process.env.BASE_URL ?? "http://localhost:3000",
  },
  reporter: "list",
});
