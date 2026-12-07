import type { Config } from 'jest';

const config: Config = {
  rootDir: process.cwd(),
  coverageDirectory: '../tests/reportes/modulo-5-solicitud-despacho/coverage',
  roots: [process.cwd(), __dirname],
  projects: [
    {
      rootDir: process.cwd(),
      roots: [process.cwd(), __dirname],
      displayName: 'unit',
      preset: 'ts-jest',
      testEnvironment: 'node',
      testMatch: ['<rootDir>/../tests/modulo-5-solicitud-despacho/pruebas/unit/**/*.unit.test.ts'],
      moduleFileExtensions: ['ts', 'js', 'json'],
    },
    {
      rootDir: process.cwd(),
      roots: [process.cwd(), __dirname],
      displayName: 'integration',
      preset: 'ts-jest',
      testEnvironment: 'node',
      testMatch: ['<rootDir>/../tests/modulo-5-solicitud-despacho/pruebas/integration/**/*.integration.test.ts'],
      setupFiles: ['<rootDir>/../tests/modulo-5-solicitud-despacho/pruebas/setup-auth-simulated.ts'],
      moduleFileExtensions: ['ts', 'js', 'json'],
    },
  ],
};

export default config;
