import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runnerImport } from 'vite';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/**
 * Import a project TypeScript module (and its imports) from a Node script.
 * Packages from node_modules load natively. The runner closes after the import,
 * so a module must not call `import()` later; see `_allDemos.ts`.
 * @param {string} relPath Path relative to the repository root.
 */
export async function loadTs(relPath) {
  const { module } = await runnerImport(path.join(rootDir, relPath), {
    root: rootDir,
    configFile: false,
    logLevel: 'error',
  });
  return module;
}
