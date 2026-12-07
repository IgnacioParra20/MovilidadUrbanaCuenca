# Pruebas del proyecto

Todas las fuentes de pruebas, configuraciones de runners, scripts de carga,
Compose de prueba y evidencias están reunidos en esta carpeta.

Instalar primero las dependencias de cada módulo con su gestor y lockfile
original. Desde la raíz ejecutar `node tests/prepare.mjs`; luego ejecutar
`npm test` o `npm run test:...` desde el módulo o servicio correspondiente.
Para M8 con pnpm, ejecutar la preparación también antes de usar pnpm.

`rutas.json` relaciona cada conjunto de pruebas con el módulo dueño de sus
dependencias. `prepare.mjs` crea enlaces locales de `node_modules` (junctions
en Windows y enlaces de directorio en Linux/macOS), ignorados por Git. Los
`package.json` locales conservan el modo CommonJS/ESM original de las pruebas.
No contienen una segunda instalación ni versiones distintas.

Los subdirectorios `pruebas/`, `unit/`, `tests-e2e/`, `k6/`, `load/` y
`performance/` conservan las suites existentes. Los archivos Compose que son
overrides deben usarse junto al Compose base indicado en sus comentarios:
las rutas internas se resuelven desde el primer archivo de la lista.

Los resultados generados se guardan bajo `reportes/` o en los directorios de
resultados de carga, ignorados por Git. Las evidencias previamente versionadas
se conservan; no equivalen a una ejecución actual de las pruebas.
