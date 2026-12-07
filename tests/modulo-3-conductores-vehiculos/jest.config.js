export default {
  rootDir: process.cwd(),
  coverageDirectory: '../tests/reportes/modulo-3-conductores-vehiculos/coverage',
  roots: [process.cwd(), __dirname],
  testEnvironment: "node",
  extensionsToTreatAsEsm: [".ts"],
  testMatch: ["<rootDir>/../tests/modulo-3-conductores-vehiculos/pruebas/vehiculo/**/*.test.ts"],
  moduleNameMapper: {
    "^(\.{1,2}/.*)\.js$": "$1",
  },
  transform: {
    "^.+\.ts$": [
      "ts-jest",
      {
        useESM: true,
        diagnostics: false,
        tsconfig: {
          module: "esnext",
          target: "es2022",
          moduleResolution: "bundler",
          esModuleInterop: true,
          isolatedModules: true,
        },
      },
    ],
  },
};
