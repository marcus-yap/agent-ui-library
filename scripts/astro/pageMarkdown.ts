import { execFile } from 'node:child_process';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import type { AstroIntegration } from 'astro';
import { API_SUMMARIES, QUERY, type ApiSlug, type QueryParam } from '../../api/_contract';
import { SITE_PAGES } from '../../src/site';
import { htmlToMarkdown } from './htmlToMarkdown';

const CLI_PATH = path.resolve('packages/cli/bin/uimd.mjs');

/** Accepted values of every query parameter. The pages only name the parameters, to stay short. */
function parameterReference(): string {
  const describe = ([name, param]: [string, QueryParam]) => {
    const { enum: values, default: fallback } = param.schema;
    const allowed = values ? ` Values: ${values.map((v) => `\`${v}\``).join(', ')}.` : '';
    const initial = fallback ? ` Default: \`${fallback}\`.` : '';
    return `- \`${name}\`${param.required ? ' (required)' : ''}: ${param.description}${allowed}${initial}`;
  };
  return Object.entries<Record<string, QueryParam>>(QUERY)
    .map(([slug, params]) =>
      [`### \`GET /api/v1/${slug}\``, `${API_SUMMARIES[slug as ApiSlug]}.`, Object.entries(params).map(describe).join('\n')].join('\n\n'),
    )
    .join('\n\n');
}

/** Details that the web page leaves out, because they are long or live elsewhere. */
const extras: Record<string, () => Promise<string>> = {
  '/developers': async () => `\n## Query parameters\n\n${parameterReference()}\n`,
  '/cli': async () => {
    const { stdout } = await promisify(execFile)(process.execPath, [CLI_PATH, '--help']);
    return `\n## uimd --help\n\n\`\`\`\n${stdout.trim()}\n\`\`\`\n`;
  },
};

/** Folders with one page for each library entry, such as patterns/hit-slop.html. */
const ENTRY_FOLDERS = ['patterns', 'dictionary', 'hig', 'industries'];

/**
 * Write a Markdown version next to each site page and entry page, such as about.md and patterns/hit-slop.md.
 * proxy.ts serves it for Accept: text/markdown.
 */
export function pageMarkdown(): AstroIntegration {
  return {
    name: 'page-markdown',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const root = fileURLToPath(dir);
        const links = ['[Home](/)', ...SITE_PAGES.map((page) => `[${page.label}](${page.path})`)].join(' | ');
        await Promise.all(
          SITE_PAGES.map(async ({ path: route }) => {
            const html = await readFile(path.join(root, `${route}.html`), 'utf8');
            const markdown = htmlToMarkdown(html, 'doc') + ((await extras[route]?.()) ?? '');
            await writeFile(path.join(root, `${route}.md`), `${markdown}\n${links}\n`);
          }),
        );
        for (const folder of ENTRY_FOLDERS) {
          const pages = (await readdir(path.join(root, folder))).filter((name) => name.endsWith('.html'));
          await Promise.all(
            pages.map(async (name) => {
              const file = path.join(root, folder, name);
              const markdown = htmlToMarkdown(await readFile(file, 'utf8'), 'doc');
              await writeFile(file.replace(/\.html$/, '.md'), markdown);
            }),
          );
        }
      },
    },
  };
}
