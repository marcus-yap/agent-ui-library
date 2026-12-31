import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const SITE_URL = (process.env.SITE_URL || 'https://agent-ui-library-three.vercel.app').replace(/\/$/, '');
const REPO_URL = 'https://github.com/marcus-yap/agent-ui-library';

async function importStripped(relPath, replacements = []) {
  const raw = fs.readFileSync(path.join(rootDir, relPath), 'utf8');
  let js = raw.replace(/import\s+type\s+\{[^}]+\}\s+from\s+'[^']+';\s*/g, '');
  for (const [pattern, target] of replacements) {
    js = js.replace(pattern, target);
  }
  const tmp = path.join(rootDir, `.tmp-gen-${path.basename(relPath).replace(/\.ts$/, '')}.mjs`);
  fs.writeFileSync(tmp, js, 'utf8');
  try {
    return await import(`file://${tmp.replace(/\\/g, '/')}`);
  } finally {
    fs.rmSync(tmp, { force: true });
  }
}

function writeBoth(relPath, content) {
  fs.writeFileSync(path.join(rootDir, relPath), content, 'utf8');
  const pubTarget = path.join(publicDir, relPath);
  fs.mkdirSync(path.dirname(pubTarget), { recursive: true });
  fs.writeFileSync(pubTarget, content, 'utf8');
}

function copyToPublic(relPath) {
  const src = path.join(rootDir, relPath);
  if (!fs.existsSync(src)) return;
  const dest = path.join(publicDir, relPath);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

const catMod = await importStripped('src/data/categories.ts', [
  [/:\s*CategoryMeta\[\]/g, ''],
  [/:\s*\{[^}]+\}\[\]/g, ''],
  [/\s+as\s+Record<[\s\S]*?>;/g, ';'],
]);
const categories = catMod.CATEGORIES;
const promptCategories = catMod.PROMPT_CATEGORIES;
const ecosystemCategories = catMod.ECOSYSTEM_CATEGORIES;
const websiteCategories = catMod.WEBSITE_CATEGORIES ?? [];

const itemFiles = [
  'microInteractions.ts',
  'spatialMotion.ts',
  'loadingFeedback.ts',
  'navigationErgonomics.ts',
  'typographyForms.ts',
  'mobilePatterns.ts',
  'desktopPatterns.ts',
  'antiPatterns.ts',
];

const rawItems = [];
for (const file of itemFiles) {
  const mod = await importStripped(`src/data/items/${file}`, [[/:\s*CatalogItem\[\]/g, '']]);
  const list = Object.values(mod)[0];
  if (Array.isArray(list)) rawItems.push(...list);
}

const enrichMod = await importStripped('src/data/patternEnrichment.ts', [
  [/:\s*Record<[\s\S]*?>\s*=/g, ' ='],
  [/\(item:\s*CatalogItem\):\s*Platform\[\]/g, '(item)'],
  [/\(item:\s*CatalogItem\):\s*UseCaseId\[\]/g, '(item)'],
  [/\(item:\s*CatalogItem\):\s*CatalogItem/g, '(item)'],
  [/\s+as\s+\[UseCaseId,\s*string\[\]\]\[\]/g, ''],
  [/new Set<Platform>/g, 'new Set'],
  [/new Set<UseCaseId>/g, 'new Set'],
]);
const items = rawItems.map(enrichMod.enrichPattern);

const foundMod = await importStripped('src/data/foundations.ts', [[/:\s*FoundationChapter\[\]/g, '']]);
const foundations = foundMod.FOUNDATION_CHAPTERS;

const promptMod = await importStripped('src/data/prompts.ts', [[/:\s*PromptEntry\[\]/g, '']]);
const prompts = promptMod.PROMPT_LIBRARY;

const ecoMod = await importStripped('src/data/ecosystem.ts', [[/:\s*EcosystemResource\[\]/g, '']]);
const ecosystem = ecoMod.ECOSYSTEM_RESOURCES;

const webMod = await importStripped('src/data/websites.ts', [[/:\s*WebsiteEntry\[\]/g, '']]);
const websites = webMod.WEBSITES_LIBRARY;

const SKILLS = [
  {
    name: 'ui-design-foundations',
    path: 'skills/ui-design-foundations/SKILL.md',
    description: 'Apple HIG & Liquid Glass, Material 3 Expressive, Fluent 2, Vercel Guidelines, Emil Kowalski laws, OKLCH dark mode, accent polarity, motion vocab, typography math, WCAG 2.2 AA, and Gestalt.',
  },
  {
    name: 'ui-craft-motion',
    path: 'skills/ui-craft-motion/SKILL.md',
    description: 'Web micro-interactions, easing curves, springs, and spatial motion patterns.',
  },
  {
    name: 'ui-mobile-desktop',
    path: 'skills/ui-mobile-desktop/SKILL.md',
    description: 'iOS, Android, macOS, and Windows native-feel patterns and ergonomics.',
  },
  {
    name: 'ui-product-polish',
    path: 'skills/ui-product-polish/SKILL.md',
    description: 'Perceived performance, SWR, optimistic UI, keyboard ergonomics, hit slop, typography, and forms.',
  },
  {
    name: 'ui-unslop',
    path: 'skills/ui-unslop/SKILL.md',
    description: '29 AI design slop anti-patterns, DESIGN.md gate, 3-step unslop workflow, and ASD-STE100 copy.',
  },
  {
    name: 'agent-prompts',
    path: 'skills/agent-prompts/SKILL.md',
    description: '36 proven AI coding agent prompts including ASD-STE100, ISO 24495-1, implicit state machines, root-bug-first, modern CSS audit, security audit, and HIG/WCAG/Vercel audits.',
  },
];

fs.mkdirSync(publicDir, { recursive: true });

// 1. catalog.json
writeBoth(
  'catalog.json',
  JSON.stringify(
    {
      name: 'agent-ui-library',
      version: '4.0.0',
      description: 'Cross-platform interactive UI craft, Foundations & HIGs, prompts, ecosystem directory, and anti-slop library for humans and AI coding agents.',
      homepage: SITE_URL,
      repository: REPO_URL,
      totalPatterns: items.length,
      categories,
      items,
    },
    null,
    2,
  ) + '\n',
);

// 2. foundations.json
writeBoth(
  'foundations.json',
  JSON.stringify(
    {
      name: 'agent-ui-library-foundations',
      version: '4.0.0',
      homepage: SITE_URL,
      totalChapters: foundations.length,
      chapters: foundations,
    },
    null,
    2,
  ) + '\n',
);

// 3. prompts.json
writeBoth(
  'prompts.json',
  JSON.stringify(
    {
      name: 'agent-ui-library-prompts',
      version: '4.0.0',
      homepage: SITE_URL,
      totalPrompts: prompts.length,
      categories: promptCategories,
      prompts,
    },
    null,
    2,
  ) + '\n',
);

// 4. ecosystem.json
writeBoth(
  'ecosystem.json',
  JSON.stringify(
    {
      name: 'agent-ui-library-ecosystem',
      version: '4.0.0',
      homepage: SITE_URL,
      totalResources: ecosystem.length,
      categories: ecosystemCategories,
      resources: ecosystem,
    },
    null,
    2,
  ) + '\n',
);

// 4b. websites.json
writeBoth(
  'websites.json',
  JSON.stringify(
    {
      name: 'agent-ui-library-websites',
      version: '4.0.0',
      homepage: SITE_URL,
      totalWebsites: websites.length,
      categories: websiteCategories,
      websites,
    },
    null,
    2,
  ) + '\n',
);

// 5. llms.txt (llmstxt.org compliant compact cross-agent index)
const llmsLines = [
  '# Agent UI Library',
  '',
  '> Cross-platform UI craft, Foundations & HIGs (Apple HIG & Liquid Glass, Material 3 Expressive, Fluent 2, WCAG 2.2 AA, OKLCH, Gestalt), mobile/desktop patterns, self-contained AI coding agent prompts, curated exemplar websites, ecosystem directory, and anti-slop reference.',
  '',
  `- Live Showcase (Vercel): ${SITE_URL}/`,
  `- Repository: ${REPO_URL}`,
  `- License: MIT`,
  `- Totals: ${items.length} patterns | ${foundations.length} foundation chapters | ${prompts.length} prompts | ${websites.length} websites | ${ecosystem.length} ecosystem resources`,
  '',
  '## How Coding Agents Should Use This Site',
  '',
  `1. Start with this compact index (\`${SITE_URL}/llms.txt\`) or send \`Accept: text/markdown\` to \`${SITE_URL}/\`.`,
  `2. Use \`${SITE_URL}/api/search?q=<topic>&format=md\` to fetch only the patterns, HIG rules, prompts, or reference sites needed.`,
  `3. Use \`${SITE_URL}/api/pack?ids=<id1,id2>\` to bundle selected IDs into one self-contained Markdown brief.`,
  `4. Use \`${SITE_URL}/api/tokens?preset=apple-hig|dark-ladder|motion|all&format=css|tailwind|json\` for starter tokens.`,
  '5. Fetch `/catalog.json`, `/foundations.json`, `/prompts.json`, `/websites.json`, or `/ecosystem.json` for full structured records.',
  '',
  '## Live Vercel API Endpoints',
  '',
  `- [Search API](${SITE_URL}/api/search?q=glass&format=md): Filter patterns, foundations, prompts, websites, and ecosystem resources (\`q\`, \`type\`, \`platform\`, \`format=json|md\`, \`limit\`).`,
  `- [Prompt Pack API](${SITE_URL}/api/pack?ids=liquid-glass-control-layer,overshoot-toggle): Bundle up to 40 IDs into one shareable Markdown or JSON spec.`,
  `- [Starter Token API](${SITE_URL}/api/tokens?preset=apple-hig&format=css): Download Apple HIG, dark-mode ladder, motion curve, or combined tokens (\`css\`, \`tailwind\`, \`json\`, \`download=1\`).`,
  `- [Website Preview API](${SITE_URL}/api/preview?id=linear): Allowlisted OG preview image proxy with palette-matched SVG fallback.`,
  `- [OpenGraph Image](${SITE_URL}/api/og): Dynamic 1200×630 showcase social card.`,
  '',
  '## Machine-Readable Endpoints',
  '',
  `- [LLMs Index](${SITE_URL}/llms.txt): Compact Markdown index following llmstxt.org.`,
  `- [Full LLM Reference](${SITE_URL}/llms-full.txt): Single-file verbose reference with full rules, prompts, websites, and CSS snippets.`,
  `- [Pattern Catalog JSON](${SITE_URL}/catalog.json): ${items.length} cross-platform UI patterns with specs, Do/Avoid rules, and code snippets.`,
  `- [Foundations & HIG JSON](${SITE_URL}/foundations.json): ${foundations.length} design system and accessibility foundation chapters.`,
  `- [Prompt Library JSON](${SITE_URL}/prompts.json): ${prompts.length} self-contained copy-ready AI coding agent prompts.`,
  `- [Curated Websites JSON](${SITE_URL}/websites.json): ${websites.length} exemplar production websites with style prompts and notable pattern IDs.`,
  `- [Ecosystem Directory JSON](${SITE_URL}/ecosystem.json): ${ecosystem.length} curated UI libraries, agent skills, motion guides, and HIG references.`,
  `- [Agent Routing Guide](${SITE_URL}/AGENTS.md): Quick task routing table and repo defaults.`,
  `- [Claude Guide](${SITE_URL}/CLAUDE.md): Skill pack index for Claude Code and compatible agents.`,
  `- [Ecosystem Guide](${SITE_URL}/ECOSYSTEM.md): Markdown overview of companion libraries and archives.`,
  `- [Agent Skills Manifest](${SITE_URL}/.well-known/agent-skills/index.json): Machine-readable skills discovery manifest.`,
  '',
  '## Agent Skills',
  '',
  ...SKILLS.map((s) => `- [${s.name}](${SITE_URL}/${s.path}): ${s.description}`),
  '',
  `## Design Foundations & HIGs (${foundations.length})`,
  '',
  ...foundations.map((f) => `- **${f.title}** (\`${f.id}\`, ${f.platforms.join('/')}): ${f.summary}`),
  '',
];

for (const cat of categories) {
  const catItems = items.filter((i) => i.category === cat.id);
  llmsLines.push(`## ${cat.title} (${catItems.length})`);
  llmsLines.push('');
  for (const item of catItems) {
    llmsLines.push(`- **${item.title}** (\`${item.id}\`, ${item.platforms.join('/')}, ${item.renderMode}): ${item.summary}`);
  }
  llmsLines.push('');
}

llmsLines.push(`## Prompt Library (${prompts.length})`);
llmsLines.push('');
for (const p of prompts) {
  llmsLines.push(`- **${p.title}** (\`${p.id}\`): ${p.summary}`);
}
llmsLines.push('');
llmsLines.push(`## Curated Exemplar Websites (${websites.length})`);
llmsLines.push('');
for (const w of websites) {
  llmsLines.push(`- **${w.name}** (\`${w.id}\`, ${w.domain}): ${w.summary}`);
}
llmsLines.push('');
writeBoth('llms.txt', llmsLines.join('\n'));

// 6. llms-full.txt (complete verbose reference)
const fullLines = [
  '# Agent UI Library — Full Verbose Reference',
  '',
  `Live showcase: ${SITE_URL}/ | Repository: ${REPO_URL}`,
  `Total patterns: ${items.length} | Foundation chapters: ${foundations.length} | Prompts: ${prompts.length} | Ecosystem resources: ${ecosystem.length}`,
  'All descriptions follow ASD-STE100 Simplified Technical English.',
  '',
  '## Design Foundations & Platform HIGs',
  '',
];

for (const f of foundations) {
  fullLines.push(`### ${f.title} (\`${f.id}\`)`);
  fullLines.push(`- Authority: ${f.authority} | Platforms: ${f.platforms.join(', ')}`);
  fullLines.push(`- Summary: ${f.summary}`);
  fullLines.push(`- Metrics: ${f.metrics.map((m) => `${m.label}: ${m.value}`).join(' | ')}`);
  fullLines.push(`- Pitfalls: ${f.pitfalls.join(' ')}`);
  fullLines.push('```markdown');
  fullLines.push(f.agentRules);
  fullLines.push('```', '');
}

for (const cat of categories) {
  const catItems = items.filter((i) => i.category === cat.id);
  fullLines.push(`## ${cat.title}`, '');
  for (const item of catItems) {
    fullLines.push(`### ${item.title} (\`${item.id}\`)`);
    fullLines.push(`- Platforms: ${item.platforms.join(', ')} | Use cases: ${item.useCases.join(', ')} | Render: ${item.renderMode} | Spec: ${item.timingSpec}`);
    fullLines.push(`- Summary: ${item.summary}`);
    fullLines.push(`- Use when: ${item.whenToUse}`);
    fullLines.push(`- Why it works: ${item.whyItWorks}`);
    fullLines.push(`- Seen in: ${item.realWorldExamples.join(', ')}`);
    fullLines.push(`- Cross-platform implementation: ${item.implementationGuide}`);
    fullLines.push(`- Accessibility: ${item.accessibilityNotes}`);
    fullLines.push(`- Quick prompt: ${item.prompt}`);
    fullLines.push(`- Do: ${item.dos.join(' ')}`);
    fullLines.push(`- Avoid: ${item.donts.join(' ')}`);
    fullLines.push('```css');
    fullLines.push(item.codeSnippet);
    fullLines.push('```', '');
  }
}

fullLines.push('## AI Coding Agent Prompt Library', '');
for (const p of prompts) {
  fullLines.push(`### ${p.title} (\`${p.id}\`)`);
  fullLines.push(`- Category: ${p.category} | When to use: ${p.whenToUse}`);
  fullLines.push(`- Summary: ${p.summary}`);
  fullLines.push(`- Why it works: ${p.whyItWorks}`);
  if (p.caseStudy) fullLines.push(`- Case study: ${p.caseStudy}`);
  if (p.pitfalls?.length) fullLines.push(`- Pitfalls: ${p.pitfalls.join(' ')}`);
  fullLines.push('```text');
  fullLines.push(p.prompt);
  fullLines.push('```', '');
}

fullLines.push('## Curated Exemplar Websites', '');
for (const w of websites) {
  fullLines.push(`### ${w.name} (\`${w.id}\` · ${w.domain})`);
  fullLines.push(`- Category: ${w.category} | URL: ${w.url}`);
  fullLines.push(`- Summary: ${w.summary}`);
  fullLines.push(`- What to study: ${w.whatToStudy.join(' ')}`);
  fullLines.push(`- Notable patterns: ${w.notablePatterns.join(', ')}`);
  fullLines.push('```text');
  fullLines.push(w.stylePrompt);
  fullLines.push('```', '');
}

fullLines.push('## Ecosystem & Inspiration Directory', '');
for (const r of ecosystem) {
  fullLines.push(`- **${r.name}** (${r.category}, ${r.platforms.join('/')}, ${r.pricing}): ${r.summary} Best for: ${r.bestFor} Agent usage: ${r.agentUsage} Ref: ${r.url}`);
}
fullLines.push('');
writeBoth('llms-full.txt', fullLines.join('\n'));

// 7. Mirror static agent docs & skill packs into public/
for (const docFile of ['AGENTS.md', 'CLAUDE.md', 'ECOSYSTEM.md']) {
  copyToPublic(docFile);
}
for (const skill of SKILLS) {
  copyToPublic(skill.path);
}

// 8. public/.well-known/agent-skills/index.json
const skillsManifestPath = path.join(publicDir, '.well-known', 'agent-skills', 'index.json');
fs.mkdirSync(path.dirname(skillsManifestPath), { recursive: true });
fs.writeFileSync(
  skillsManifestPath,
  JSON.stringify(
    {
      schemaVersion: '1.0',
      name: 'agent-ui-library',
      version: '4.0.0',
      description: 'Cross-platform interactive UI craft, Apple HIG & platform guidelines, AI coding agent prompts, ecosystem directory, and anti-slop reference.',
      homepage: `${SITE_URL}/`,
      repository: REPO_URL,
      license: 'MIT',
      totals: {
        patterns: items.length,
        foundations: foundations.length,
        prompts: prompts.length,
        websites: websites.length,
        ecosystem: ecosystem.length,
        skills: SKILLS.length,
      },
      endpoints: {
        llmsTxt: `${SITE_URL}/llms.txt`,
        llmsFullTxt: `${SITE_URL}/llms-full.txt`,
        catalogJson: `${SITE_URL}/catalog.json`,
        foundationsJson: `${SITE_URL}/foundations.json`,
        promptsJson: `${SITE_URL}/prompts.json`,
        websitesJson: `${SITE_URL}/websites.json`,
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
      skills: SKILLS.map((s) => ({
        name: s.name,
        description: s.description,
        url: `${SITE_URL}/${s.path}`,
      })),
    },
    null,
    2,
  ) + '\n',
  'utf8',
);

// 9. public/robots.txt
const robotsLines = [
  `# Agent UI Library — Open Frontend Craft & HIG Reference`,
  `# LLMs index: ${SITE_URL}/llms.txt`,
  `# Full reference: ${SITE_URL}/llms-full.txt`,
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
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsLines.join('\n'), 'utf8');

// 10. public/sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const sitemapUrls = [
  `${SITE_URL}/`,
  `${SITE_URL}/?tab=foundations`,
  `${SITE_URL}/?tab=prompts`,
  `${SITE_URL}/?tab=websites`,
  `${SITE_URL}/?tab=ecosystem`,
  `${SITE_URL}/?tab=playbook`,
  `${SITE_URL}/llms.txt`,
  `${SITE_URL}/llms-full.txt`,
  `${SITE_URL}/catalog.json`,
  `${SITE_URL}/foundations.json`,
  `${SITE_URL}/prompts.json`,
  `${SITE_URL}/websites.json`,
  `${SITE_URL}/ecosystem.json`,
  `${SITE_URL}/AGENTS.md`,
  `${SITE_URL}/CLAUDE.md`,
  `${SITE_URL}/ECOSYSTEM.md`,
  `${SITE_URL}/.well-known/agent-skills/index.json`,
  ...SKILLS.map((s) => `${SITE_URL}/${s.path}`),
];

const escapeXml = (str) => str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapUrls.map(
    (u) => `  <url><loc>${escapeXml(u)}</loc><lastmod>${today}</lastmod></url>`,
  ),
  '</urlset>',
  '',
].join('\n');
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');

console.log(
  `Generated catalog.json (${items.length}), foundations.json (${foundations.length}), prompts.json (${prompts.length}), websites.json (${websites.length}), ecosystem.json (${ecosystem.length}), llms.txt, llms-full.txt, public/ mirrors, robots.txt, sitemap.xml, and .well-known/agent-skills/index.json for ${SITE_URL}.`,
);
