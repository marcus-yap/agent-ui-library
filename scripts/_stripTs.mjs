import * as nodeModule from 'node:module';
import { createRequire } from 'node:module';

/**
 * Strip TypeScript annotations to ESM JS without relying on TypeScript's
 * legacy JS compiler API (which is absent in TypeScript 7).
 * Prefers Node.js built-in stripTypeScriptTypes (Node 22.13+), with esbuild
 * and TypeScript 5.x fallbacks for older Node runtimes.
 */
export function stripTsToEsm(raw, fileName) {
  if (typeof nodeModule.stripTypeScriptTypes === 'function') {
    return nodeModule.stripTypeScriptTypes(raw, { mode: 'strip' });
  }
  const require = createRequire(import.meta.url);
  try {
    const esbuild = require('esbuild');
    return esbuild.transformSync(raw, {
      loader: 'ts',
      format: 'esm',
      target: 'es2022',
      sourcefile: fileName,
    }).code;
  } catch {
    const ts = require('typescript');
    return ts.transpileModule(raw, {
      compilerOptions: {
        module: ts.ModuleKind.ESNext,
        target: ts.ScriptTarget.ES2022,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
      },
      fileName,
    }).outputText;
  }
}
