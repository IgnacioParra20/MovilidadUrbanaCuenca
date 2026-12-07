export default {
  rootDir: process.cwd(),
  coverageDirectory: '../../tests/reportes/modulo-3-conductores-vehiculos/m3-vehiculos/coverage',
  roots: [process.cwd(), __dirname],
  testEnvironment: "node",
  extensionsToTreatAsEsm: [".ts"],
  testMatch: ["<rootDir>/../../tests/modulo-3-conductores-vehiculos/m3-vehiculos/pruebas/**/*.test.ts"],
  moduleNameMapper: {
    "^(\\.{1,2}/.*)\\.js$": "$1",
  },
  transform: {
    "^.+\\.ts$": ["@swc/jest"],
  },
};
