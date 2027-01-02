import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { loadTs } from '../_loadTs.mjs';
import { SITE_URL, REPO_URL, APP_VERSION, rootDir } from './config.mjs';
import {
  items,
  foundations,
  prompts,
  ecosystem,
  dictionary,
  websites,
  industries,
  sounds,
  styleKits,
  layoutBlueprints,
  fontPairings,
  SKILLS,
} from './data.mjs';

const { SECTIONS } = await loadTs('src/collections.ts');

/** .well-known/agent-skills/index.json. A function, because the digests must come from the synced skill files. */
export const agentSkillsManifest = () => ({
  schemaVersion: '1.0',
  name: 'uimd',
  version: APP_VERSION,
  description: 'Cross-platform interactive UI craft, Apple HIG & platform guidelines, UI/UX dictionary, Web Audio sounds, brand style kits, AI coding agent prompts, industry website templates, ecosystem directory, and anti-slop reference.',
  homepage: `${SITE_URL}/`,
  repository: REPO_URL,
  license: 'MIT',
  totals: {
    patterns: items.length,
    dictionary: dictionary.length,
    sounds: sounds.length,
    styleKits: styleKits.length,
    fonts: fontPairings.length,
    blueprints: layoutBlueprints.length,
    foundations: foundations.length,
    prompts: prompts.length,
    websites: websites.length,
    industries: industries.length,
    ecosystem: ecosystem.length,
    skills: SKILLS.length,
  },
  endpoints: {
    llmsTxt: `${SITE_URL}/llms.txt`,
    llmsFullTxt: `${SITE_URL}/llms-full.txt`,
    openapiJson: `${SITE_URL}/openapi.json`,
    apiCatalog: `${SITE_URL}/.well-known/api-catalog`,
    developerPortal: `${SITE_URL}/developers`,
    cliDocs: `${SITE_URL}/cli`,
    healthApi: `${SITE_URL}/api/v1/health`,
    catalogJson: `${SITE_URL}/catalog.json`,
    dictionaryJson: `${SITE_URL}/dictionary.json`,
    soundsJson: `${SITE_URL}/sounds.json`,
    stylesJson: `${SITE_URL}/styles.json`,
    foundationsJson: `${SITE_URL}/foundations.json`,
    promptsJson: `${SITE_URL}/prompts.json`,
    websitesJson: `${SITE_URL}/websites.json`,
    industriesJson: `${SITE_URL}/industries.json`,
    ecosystemJson: `${SITE_URL}/ecosystem.json`,
    searchApi: `${SITE_URL}/api/v1/search?q=<topic>&format=md`,
    packApi: `${SITE_URL}/api/v1/pack?ids=<id1,id2>`,
    tokensApi: `${SITE_URL}/api/v1/tokens?preset=apple-hig&format=css`,
    ogImage: `${SITE_URL}/api/v1/og`,
    agentsMd: `${SITE_URL}/AGENTS.md`,
    claudeMd: `${SITE_URL}/CLAUDE.md`,
    ecosystemMd: `${SITE_URL}/ECOSYSTEM.md`,
    sitemapXml: `${SITE_URL}/sitemap.xml`,
  },
  skills: SKILLS.map((s) => {
    const bytes = fs.readFileSync(path.join(rootDir, s.path));
    const digest = `sha256-${crypto.createHash('sha256').update(bytes).digest('hex')}`;
    return {
      name: s.name,
      description: s.description,
      url: `${SITE_URL}/${s.path}`,
      digest,
    };
  }),
});

// .well-known/api-catalog (RFC 9727 linkset+json)
export const apiCatalog = {
  linkset: [
    {
      anchor: `${SITE_URL}/api`,
      'service-desc': [
        {
          href: `${SITE_URL}/openapi.json`,
          type: 'application/openapi+json',
        },
      ],
      'service-doc': [
        {
          href: `${SITE_URL}/developers`,
          type: 'text/html',
        },
        {
          href: `${SITE_URL}/cli`,
          type: 'text/html',
        },
        {
          href: `${SITE_URL}/llms.txt`,
          type: 'text/markdown',
        },
      ],
      status: [
        {
          href: `${SITE_URL}/api/v1/health`,
          type: 'application/json',
        },
        {
          href: `${SITE_URL}/api/health`,
          type: 'application/json',
        },
      ],
    },
  ],
};

/** Crawlers for AI search, live answers, and training. Each name is the one its owner documents. */
const AI_CRAWLERS = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  'Claude-SearchBot',
  'Claude-User',
  'ClaudeBot',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
];

// robots.txt
const robotsLines = [
  `# ui.md (uimd.dev) — Open Frontend Craft & HIG Reference`,
  `# LLMs index: ${SITE_URL}/llms.txt`,
  `# Full reference: ${SITE_URL}/llms-full.txt`,
  `# OpenAPI spec: ${SITE_URL}/openapi.json`,
  `# API catalog: ${SITE_URL}/.well-known/api-catalog`,
  `# Agent skills manifest: ${SITE_URL}/.well-known/agent-skills/index.json`,
  '',
  // One group for everyone. `*` already covers the AI crawlers; their names say that this is on purpose.
  'User-agent: *',
  ...AI_CRAWLERS.map((name) => `User-agent: ${name}`),
  'Allow: /',
  '',
  `Sitemap: ${SITE_URL}/sitemap.xml`,
  '',
];
export const robotsTxt = robotsLines.join('\n');

const sourceOf = (file) => fs.readFileSync(path.join(rootDir, file), 'utf8');
const entryPages = (folder, list) => list.map((entry) => [`${folder}/${entry.id}`, entry]);
/** What a section page lists, so its date moves when an entry is added, removed, or renamed. */
const listing = (...lists) => lists.flat().map((entry) => [entry.id, entry.title ?? entry.term ?? entry.name, entry.summary ?? entry.shortDef]);
const SECTION_CONTENT = {
  patterns: listing(items),
  dictionary: listing(dictionary),
  sound: sounds,
  styles: [styleKits, fontPairings, layoutBlueprints],
  guidelines: listing(foundations),
  prompts,
  explore: listing(industries, websites, ecosystem),
};

/** Every page with the content that decides its date, in sitemap order: HTML first, for crawlers that sample. */
const sitemapPages = [
  ['/', sourceOf('src/pages/index.astro')],
  ...['/developers', '/cli', '/about', '/contact', '/accessibility', '/privacy'].map((page) => [page, sourceOf(`src/pages${page}.astro`)]),
  ...Object.entries(SECTIONS).map(([id, section]) => [section.path, SECTION_CONTENT[id]]),
  ...entryPages('/patterns', items),
  ...entryPages('/dictionary', dictionary),
  ...entryPages('/hig', foundations),
  ...entryPages('/industries', industries),
];

/** Machine-readable files. The generator writes them before the sitemap. */
const sitemapFiles = [
  'openapi.json',
  '.well-known/api-catalog',
  'llms.txt',
  'llms-full.txt',
  'catalog.json',
  'dictionary.json',
  'sounds.json',
  'styles.json',
  'foundations.json',
  'prompts.json',
  'websites.json',
  'industries.json',
  'ecosystem.json',
  'AGENTS.md',
  'CLAUDE.md',
  'ECOSYSTEM.md',
  '.well-known/agent-skills/index.json',
  ...SKILLS.map((s) => s.path),
];

/**
 * The date each page last changed. A date moves only when the content behind that page does,
 * because search engines ignore `lastmod` on a site where every page claims the same day.
 * @param {Record<string, { hash: string, date: string }>} previous The committed dates.
 * @param {string} today ISO date (YYYY-MM-DD)
 */
export function datePages(previous, today) {
  const contents = [...sitemapPages, ...sitemapFiles.map((file) => [`/${file}`, sourceOf(`public/${file}`)])];
  return Object.fromEntries(
    contents.map(([page, content]) => {
      const text = (typeof content === 'string' ? content : JSON.stringify(content)).replaceAll('\r\n', '\n');
      const hash = crypto.createHash('sha256').update(text).digest('hex').slice(0, 12);
      return [page, previous[page]?.hash === hash ? previous[page] : { hash, date: today }];
    }),
  );
}

const escapeXml = (str) => str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** sitemap.xml from the result of datePages(). */
export const renderSitemap = (pageDates) => [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...Object.entries(pageDates).map(
    ([page, { date }]) => `  <url><loc>${escapeXml(SITE_URL + page)}</loc><lastmod>${date}</lastmod></url>`,
  ),
  '</urlset>',
  '',
].join('\n');
