import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { modulePreload } from './scripts/astro/modulePreload';
import { pageMarkdown } from './scripts/astro/pageMarkdown';

// Serve local previews with the production security headers so CSP problems show up in tests.
const vercelConfig = JSON.parse(readFileSync(new URL('./vercel.json', import.meta.url), 'utf8')) as {
  headers: { source: string; headers: { key: string; value: string }[] }[];
};
const securityHeaders = Object.fromEntries(
  vercelConfig.headers
    .filter((rule) => rule.source === '/(.*)')
    .flatMap((rule) => rule.headers.map(({ key, value }) => [key, value])),
);
const isPreview = process.argv.includes('preview');

export default defineConfig({
  site: 'https://uimd.dev',
  trailingSlash: 'never',
  // about.html, not about/index.html: vercel.json sets cleanUrls.
  build: { format: 'file' },
  // The dev server needs inline scripts, which the production policy blocks.
  server: { port: isPreview ? 4173 : 5173, headers: isPreview ? securityHeaders : {} },
  devToolbar: { enabled: false },
  integrations: [modulePreload(), pageMarkdown()],
  vite: {
    plugins: [tailwindcss()],
    build: {
      // The CSP allows scripts from this origin only, so never inline one.
      assetsInlineLimit: 0,
      // Safari 17 and older need -webkit-backdrop-filter. The CSS minifier adds it only when a target needs it.
      cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'],
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react';
            if (id.includes('node_modules/lucide-react/')) return 'icons';
          },
        },
      },
    },
  },
});
