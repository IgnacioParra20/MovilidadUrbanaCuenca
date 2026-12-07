import { defineConfig } from "vitest/config";

export default defineConfig({
  root: process.cwd(),
  test: {
    include: ["../tests/modulo-7-tarifas-pagos-liquidaciones/unit/**/*.test.ts", "../tests/modulo-7-tarifas-pagos-liquidaciones/M7-cargo-cancelacion/pruebas/**/*.spec.ts"],
    env: {
      DATABASE_URL: "postgresql://test:test@localhost:5432/test",
      REDIS_URL: "redis://localhost:6379",
      RABBITMQ_URL: "amqp://guest:guest@localhost:5672",
      CARGO_CANCELACION_URL: "http://localhost:3007",
      M7_API_KEY: "clave-de-prueba",
      SUPABASE_URL: "https://test.supabase.co",
      SUPABASE_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.test",
      MP_ACCESS_TOKEN: "TEST-token-de-prueba",
    },
    exclude: [
      "node_modules",
      "dist",
      "../tests/modulo-7-tarifas-pagos-liquidaciones/unit/E2E",
      "../tests/modulo-7-tarifas-pagos-liquidaciones/pruebas",
    ],
    coverage: {
      reportsDirectory: '../tests/reportes/modulo-7-tarifas-pagos-liquidaciones/coverage',
      provider: "v8",
      include: ["src/**/*.ts"],
      exclude: [
        "../tests/modulo-7-tarifas-pagos-liquidaciones/unit/**",
        "src/index.ts",
        "src/infraestructura/**",
        "src/mock/**",
        "src/**/I*.ts",
      ],
    },
  },
});