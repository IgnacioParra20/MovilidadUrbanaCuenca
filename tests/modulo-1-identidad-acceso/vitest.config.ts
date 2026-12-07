import { defineConfig } from "vitest/config";

export default defineConfig({
  root: process.cwd(),
    test: {
    coverage: { reportsDirectory: '../tests/reportes/modulo-1-identidad-acceso/coverage' },
        include: ["../tests/modulo-1-identidad-acceso/pruebas/**/*.test.ts"],
        // Reemplaza Redis por un mock en memoria para que los tests no necesiten un Redis real.
        setupFiles: ["../tests/modulo-1-identidad-acceso/pruebas/setup.ts"]
    }
});
