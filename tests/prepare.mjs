import { existsSync, mkdirSync, readFileSync, symlinkSync, lstatSync, realpathSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// Las pruebas usan las dependencias de su módulo, sin duplicar instalaciones.
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const owners = JSON.parse(readFileSync(new URL('./rutas.json', import.meta.url), 'utf8'));
for (const [testPath, modulePath] of Object.entries(owners)) {
  const target = resolve(root, modulePath, 'node_modules');
  if (!existsSync(target)) continue;
  const link = resolve(root, testPath, 'node_modules');
  mkdirSync(dirname(link), { recursive: true });
  if (existsSync(link)) {
    if (realpathSync(link) !== realpathSync(target)) {
      throw new Error(`Dependencias inesperadas en ${link}; revisar antes de ejecutar pruebas.`);
    }
    continue;
  }
  try { lstatSync(link); throw new Error(`Enlace obsoleto en ${link}`); }
  catch (error) { if (error.code !== 'ENOENT') throw error; }
  symlinkSync(target, link, process.platform === 'win32' ? 'junction' : 'dir');
}
