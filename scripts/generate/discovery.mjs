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

// .well-known/agent-skills/index.json
export const agentSkillsManifest = {
  schemaVersion: '1.0',
  name: 'uimd',
  version: APP_VERSION,
  description: 'Cross-platform interactive UI craft, Apple HIG & platform guidelines, AI coding agent prompts, ecosystem directory, and anti-slop reference.',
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
    healthApi: `${SITE_URL}/api/health`,
    catalogJson: `${SITE_URL}/catalog.json`,
    dictionaryJson: `${SITE_URL}/dictionary.json`,
    soundsJson: `${SITE_URL}/sounds.json`,
    stylesJson: `${SITE_URL}/styles.json`,
    foundationsJson: `${SITE_URL}/foundations.json`,
    promptsJson: `${SITE_URL}/prompts.json`,
    websitesJson: `${SITE_URL}/websites.json`,
    industriesJson: `${SITE_URL}/industries.json`,
    ecosystemJson: `${SITE_URL}/ecosystem.json`,
    searchApi: `${SITE_URL}/api/search?q=<topic>&format=md`,
    packApi: `${SITE_URL}/api/pack?ids=<id1,id2>`,
    tokensApi: `${SITE_URL}/api/tokens?preset=apple-hig&format=css`,
    ogImage: `${SITE_URL}/api/og`,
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
};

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

// robots.txt
const robotsLines = [
  `# ui.md (uimd.dev) — Open Frontend Craft & HIG Reference`,
  `# LLMs index: ${SITE_URL}/llms.txt`,
  `# Full reference: ${SITE_URL}/llms-full.txt`,
  `# OpenAPI spec: ${SITE_URL}/openapi.json`,
  `# API catalog: ${SITE_URL}/.well-known/api-catalog`,
  `# Agent skills manifest: ${SITE_URL}/.well-known/agent-skills/index.json`,
  '',
  'User-agent: *',
  'Allow: /',
  '',
  'User-agent: OAI-SearchBot',
  'Allow: /',
  '',
  'User-agent: GPTBot',
  'Allow: /',
  '',
  'User-agent: ChatGPT-User',
  'Allow: /',
  '',
  'User-agent: ClaudeBot',
  'Allow: /',
  '',
  'User-agent: anthropic-ai',
  'Allow: /',
  '',
  'User-agent: PerplexityBot',
  'Allow: /',
  '',
  'User-agent: Google-Extended',
  'Allow: /',
  '',
  `Sitemap: ${SITE_URL}/sitemap.xml`,
  '',
];
export const robotsTxt = robotsLines.join('\n');

// sitemap.xml (HTML pages listed first for crawler sampling)
const sitemapUrls = [
  `${SITE_URL}/`,
  `${SITE_URL}/developers`,
  `${SITE_URL}/cli`,
  `${SITE_URL}/about`,
  `${SITE_URL}/contact`,
  `${SITE_URL}/accessibility`,
  `${SITE_URL}/privacy`,
  ...Object.values(SECTIONS).map((section) => `${SITE_URL}${section.path}`),
  ...items.map((item) => `${SITE_URL}/patterns/${item.id}`),
  ...dictionary.map((entry) => `${SITE_URL}/dictionary/${entry.id}`),
  ...foundations.map((chapter) => `${SITE_URL}/hig/${chapter.id}`),
  ...industries.map((item) => `${SITE_URL}/industries/${item.id}`),
  `${SITE_URL}/openapi.json`,
  `${SITE_URL}/.well-known/api-catalog`,
  `${SITE_URL}/llms.txt`,
  `${SITE_URL}/llms-full.txt`,
  `${SITE_URL}/catalog.json`,
  `${SITE_URL}/dictionary.json`,
  `${SITE_URL}/sounds.json`,
  `${SITE_URL}/styles.json`,
  `${SITE_URL}/foundations.json`,
  `${SITE_URL}/prompts.json`,
  `${SITE_URL}/websites.json`,
  `${SITE_URL}/industries.json`,
  `${SITE_URL}/ecosystem.json`,
  `${SITE_URL}/AGENTS.md`,
  `${SITE_URL}/CLAUDE.md`,
  `${SITE_URL}/ECOSYSTEM.md`,
  `${SITE_URL}/.well-known/agent-skills/index.json`,
  ...SKILLS.map((s) => `${SITE_URL}/${s.path}`),
];

const escapeXml = (str) => str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** @param {string} lastmod ISO date (YYYY-MM-DD) */
export const renderSitemap = (lastmod) => [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapUrls.map(
    (u) => `  <url><loc>${escapeXml(u)}</loc><lastmod>${lastmod}</lastmod></url>`,
  ),
  '</urlset>',
  '',
].join('\n');
