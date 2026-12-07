import { defineConfig } from "@playwright/test";

export default defineConfig({
  outputDir: "../../reportes/modulo-7-tarifas-pagos-liquidaciones/M7-cargo-cancelacion/test-results",
  testDir: "./pruebas",
  testIgnore: "../../../modulo-7-tarifas-pagos-liquidaciones/M7-cargo-cancelacion/**/dist/**",
  use: {
    baseURL: process.env.BASE_URL ?? "http://127.0.0.1:3007",
  },
  reporter: "list",
});