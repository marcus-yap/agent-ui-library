import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';

const STATIC_IMPORT = /(?:\bfrom|\bimport)\s*["']\.\/([^"']+\.js)["']/g;
const MODULE_SCRIPT = /<script type="module" src="\/_astro\/([^"]+)"><\/script>/g;

/**
 * Add <link rel="modulepreload"> for the chunks each page script imports.
 * Astro links only the entry file, so the browser would find the rest one request later.
 */
export function modulePreload(): AstroIntegration {
  return {
    name: 'module-preload',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const root = fileURLToPath(dir);
        // The code samples of the library are strings in these files, and a sample can import a file too.
        const built = new Set(await readdir(path.join(root, '_astro')));
        const importsOf = new Map<string, Promise<string[]>>();
        const directImports = (file: string) => {
          let found = importsOf.get(file);
          if (!found) {
            found = readFile(path.join(root, '_astro', file), 'utf8').then((js) => [...js.matchAll(STATIC_IMPORT)].map((m) => m[1]).filter((name) => built.has(name)));
            importsOf.set(file, found);
          }
          return found;
        };
        const collect = async (file: string, seen: Set<string>) => {
          for (const dep of await directImports(file)) {
            if (seen.has(dep)) continue;
            seen.add(dep);
            await collect(dep, seen);
          }
        };

        const pages = (await readdir(root, { recursive: true })).filter((file) => file.endsWith('.html'));
        await Promise.all(
          pages.map(async (page) => {
            const file = path.join(root, page);
            const html = await readFile(file, 'utf8');
            const entries = [...html.matchAll(MODULE_SCRIPT)].map((m) => m[1]);
            const chunks = new Set<string>();
            for (const entry of entries) await collect(entry, chunks);
            for (const entry of entries) chunks.delete(entry);
            if (chunks.size === 0) return;
            const links = [...chunks].map((chunk) => `<link rel="modulepreload" href="/_astro/${chunk}">`).join('');
            await writeFile(file, html.replace('</head>', `${links}</head>`));
          }),
        );
      },
    },
  };
}
