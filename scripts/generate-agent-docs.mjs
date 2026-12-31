import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const SITE_URL = (process.env.SITE_URL || 'https://agent-ui-library-three.vercel.app').replace(/\/$/, '');
const REPO_URL = 'https://github.com/marcus-yap/agent-ui-library';
const CONTACT_EMAIL = 'marcus-yap@users.noreply.github.com';
const ORG_ID = `${SITE_URL}/#organization`;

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
const soundCategories = catMod.SOUND_CATEGORIES ?? [];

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

const soundMod = await importStripped('src/data/sounds.ts', [[/:\s*SoundEntry\[\]/g, '']]);
const sounds = soundMod.SOUND_LIBRARY;
const soundPrinciples = soundMod.SOUND_PRINCIPLES ?? [];

const styleMod = await importStripped('src/data/styles.ts', [
  [/:\s*StyleKit\[\]/g, ''],
  [/:\s*LayoutBlueprint\[\]/g, ''],
]);
const styleKits = styleMod.STYLE_KITS;
const layoutBlueprints = styleMod.LAYOUT_BLUEPRINTS;

const fontMod = await importStripped('src/data/fonts.ts', [[/:\s*FontPairing\[\]/g, '']]);
const fontPairings = fontMod.FONT_PAIRINGS ?? [];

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
      version: '4.1.0',
      homepage: SITE_URL,
      totalWebsites: websites.length,
      categories: websiteCategories,
      websites,
    },
    null,
    2,
  ) + '\n',
);

// 4c. sounds.json
writeBoth(
  'sounds.json',
  JSON.stringify(
    {
      name: 'agent-ui-library-sounds',
      version: '4.1.0',
      homepage: SITE_URL,
      totalSounds: sounds.length,
      categories: soundCategories,
      principles: soundPrinciples,
      sounds,
    },
    null,
    2,
  ) + '\n',
);

// 4d. styles.json
writeBoth(
  'styles.json',
  JSON.stringify(
    {
      name: 'agent-ui-library-styles',
      version: '5.0.0',
      homepage: SITE_URL,
      totalStyleKits: styleKits.length,
      totalFonts: fontPairings.length,
      totalBlueprints: layoutBlueprints.length,
      styleKits,
      fontPairings,
      layoutBlueprints,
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
  `- Totals: ${items.length} patterns | ${sounds.length} UI sounds | ${styleKits.length} style kits | ${fontPairings.length} font pairings | ${layoutBlueprints.length} blueprints | ${foundations.length} guidelines | ${prompts.length} prompts | ${websites.length} websites | ${ecosystem.length} ecosystem resources`,
  '',
  '## How Coding Agents Should Use This Site',
  '',
  `1. Start with this compact index (\`${SITE_URL}/llms.txt\`) or send \`Accept: text/markdown\` to \`${SITE_URL}/\`.`,
  `2. Use \`${SITE_URL}/api/search?q=<topic>&format=md\` to fetch only the patterns, HIG rules, prompts, or reference sites needed.`,
  `3. Use \`${SITE_URL}/api/pack?ids=<id1,id2>\` to bundle selected IDs into one self-contained Markdown brief.`,
  `4. Use \`${SITE_URL}/api/tokens?preset=apple-hig|dark-ladder|motion|all&format=css|tailwind|json\` for starter tokens.`,
  '5. Fetch `/catalog.json`, `/foundations.json`, `/prompts.json`, `/websites.json`, or `/ecosystem.json` for full structured records.',
  '',
  '## Site Information',
  '',
  `- [About Agent UI Library](${SITE_URL}/about): Purpose, craft methodology, MIT maintenance, and catalog totals.`,
  `- [Contact](${SITE_URL}/contact): Maintainer email (${CONTACT_EMAIL}), GitHub Issues, security reports, and content removal requests.`,
  `- [Privacy Policy](${SITE_URL}/privacy): Zero accounts, zero tracking cookies, local theme preference only, and preview proxy disclosure.`,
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
  `- [UI Sounds JSON](${SITE_URL}/sounds.json): ${sounds.length} procedural Web Audio UI sound specs with envelopes, frequencies, and haptic pairings.`,
  `- [Styles & Blueprints JSON](${SITE_URL}/styles.json): ${styleKits.length} brand aesthetic kits and ${layoutBlueprints.length} responsive page layout blueprints.`,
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
llmsLines.push(`## UI Sound Engineering (${sounds.length})`);
llmsLines.push('');
for (const s of sounds) {
  llmsLines.push(`- **${s.title}** (\`${s.id}\`, ${s.timingSpec}): ${s.summary}`);
}
llmsLines.push('');
llmsLines.push(`## Brand Style Kits (${styleKits.length})`);
llmsLines.push('');
for (const st of styleKits) {
  llmsLines.push(`- **${st.name}** (\`${st.id}\`, ${st.vibe}): ${st.summary}`);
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

fullLines.push('## UI Sound Engineering (Procedural Web Audio)', '');
for (const s of sounds) {
  fullLines.push(`### ${s.title} (\`${s.id}\`)`);
  fullLines.push(`- Spec: ${s.timingSpec} | ${s.frequencySpec} | Haptics: ${s.hapticPairing}`);
  fullLines.push(`- Summary: ${s.summary}`);
  fullLines.push('```text');
  fullLines.push(s.prompt);
  fullLines.push('```', '');
}

fullLines.push('## Brand Style Kits & Layout Blueprints', '');
for (const st of styleKits) {
  fullLines.push(`### ${st.name} (\`${st.id}\` · ${st.vibe})`);
  fullLines.push(`- Fonts: ${st.fontPair} | Radii: ${st.radiusSpec} | Motion: ${st.motionSpec}`);
  fullLines.push('```text');
  fullLines.push(st.designMdPrompt);
  fullLines.push('```', '');
}

fullLines.push('## Font Pairings (Web + Apple SF / SwiftUI)', '');
for (const fn of fontPairings) {
  fullLines.push(`### ${fn.name} (\`${fn.id}\`)`);
  fullLines.push(`- Display: ${fn.displayFont} | Body: ${fn.bodyFont} | Tracking: ${fn.trackingSpec}`);
  fullLines.push('```text');
  fullLines.push(fn.prompt);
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
        sounds: sounds.length,
        styleKits: styleKits.length,
        fonts: fontPairings.length,
        blueprints: layoutBlueprints.length,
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
        soundsJson: `${SITE_URL}/sounds.json`,
        stylesJson: `${SITE_URL}/styles.json`,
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

// 10. Static trust anchor HTML pages (public/about.html, public/contact.html, public/privacy.html)
const escapeAttr = (str) =>
  String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function renderTrustPage({ slug, title, description, heading, lead, sections, jsonLd }) {
  const canonicalUrl = `${SITE_URL}/${slug}`;
  const navActive = (name) => (name === slug ? ' aria-current="page" class="active"' : '');
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <title>${escapeAttr(title)} — Agent UI Library</title>
    <meta name="description" content="${escapeAttr(description)}" />
    <link rel="canonical" href="${escapeAttr(canonicalUrl)}" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${escapeAttr(title)} — Agent UI Library" />
    <meta property="og:description" content="${escapeAttr(description)}" />
    <meta property="og:url" content="${escapeAttr(canonicalUrl)}" />
    <meta property="og:site_name" content="Agent UI Library" />
    <meta property="og:image" content="${SITE_URL}/api/og" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeAttr(title)} — Agent UI Library" />
    <meta name="twitter:description" content="${escapeAttr(description)}" />
    <meta name="twitter:image" content="${SITE_URL}/api/og" />
    <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
    </script>
    <script>
      (function () {
        try {
          var saved = localStorage.getItem('agent-ui-theme');
          var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
          if (saved === 'dark' || (!saved && prefersDark)) {
            document.documentElement.classList.add('dark');
          }
        } catch (e) {}
      })();
    </script>
    <style>
      :root {
        --bg: #ffffff;
        --surface-subtle: #f5f5f7;
        --ink: #1d1d1f;
        --ink-muted: #515154;
        --ink-subtle: #6e6e73;
        --accent: #0071e3;
        --accent-text: #0066cc;
        --ring: rgba(0, 0, 0, 0.08);
      }
      html.dark {
        --bg: #161617;
        --surface-subtle: #1d1d1f;
        --ink: #f5f5f7;
        --ink-muted: #c7c7cc;
        --ink-subtle: #98989d;
        --accent: #2997ff;
        --accent-text: #64b5ff;
        --ring: rgba(255, 255, 255, 0.1);
      }
      * { box-sizing: border-box; }
      html, body {
        margin: 0;
        padding: 0;
        background: var(--bg);
        color: var(--ink);
        font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", system-ui, sans-serif;
        -webkit-font-smoothing: antialiased;
        line-height: 1.55;
      }
      a { color: var(--accent-text); text-decoration: none; }
      a:hover { text-decoration: underline; }
      a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 4px; }
      header {
        position: sticky;
        top: 0;
        z-index: 10;
        height: 48px;
        border-bottom: 1px solid var(--ring);
        background: color-mix(in srgb, var(--bg) 90%, transparent);
        backdrop-filter: saturate(180%) blur(20px);
        -webkit-backdrop-filter: saturate(180%) blur(20px);
      }
      .bar {
        max-width: 960px;
        margin: 0 auto;
        height: 100%;
        padding: 0 24px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
      }
      .brand {
        font-size: 15px;
        font-weight: 600;
        letter-spacing: -0.02em;
        color: var(--ink);
      }
      .brand:hover { color: var(--accent-text); text-decoration: none; }
      .nav-links {
        display: flex;
        align-items: center;
        gap: 16px;
        font-size: 13px;
      }
      .nav-links a { color: var(--ink-muted); }
      .nav-links a.active { color: var(--ink); font-weight: 600; }
      main {
        max-width: 720px;
        margin: 0 auto;
        padding: 56px 24px 72px;
      }
      h1 {
        margin: 0;
        font-size: clamp(30px, 4vw, 40px);
        font-weight: 600;
        letter-spacing: -0.032em;
        line-height: 1.1;
      }
      .lead {
        margin: 14px 0 0;
        font-size: 17px;
        color: var(--ink-muted);
        line-height: 1.47;
      }
      .meta-strip {
        margin-top: 28px;
        padding: 18px 20px;
        border-radius: 16px;
        background: var(--surface-subtle);
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
        gap: 12px;
      }
      .meta-label { font-size: 11px; color: var(--ink-subtle); }
      .meta-value { font-size: 18px; font-weight: 600; font-variant-numeric: tabular-nums; margin-top: 2px; }
      section {
        margin-top: 36px;
        padding-top: 24px;
        border-top: 1px solid var(--ring);
      }
      h2 {
        margin: 0 0 10px;
        font-size: 20px;
        font-weight: 600;
        letter-spacing: -0.02em;
        line-height: 1.25;
      }
      p { margin: 0 0 12px; font-size: 15px; color: var(--ink-muted); }
      ul { margin: 0 0 12px; padding-left: 20px; color: var(--ink-muted); font-size: 15px; }
      li { margin-bottom: 6px; }
      code {
        font-family: "SF Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 13px;
        padding: 2px 6px;
        border-radius: 6px;
        background: var(--surface-subtle);
        color: var(--ink);
      }
      footer {
        border-top: 1px solid var(--ring);
        padding: 28px 24px;
        font-size: 12.5px;
        color: var(--ink-subtle);
      }
      .footer-inner {
        max-width: 960px;
        margin: 0 auto;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      .footer-links { display: flex; flex-wrap: wrap; gap: 16px; }
      .footer-links a { color: var(--ink-subtle); }
      .footer-links a:hover { color: var(--ink); }
      @media (max-width: 520px) {
        .bar { padding: 0 16px; }
        .nav-links { gap: 12px; font-size: 12px; }
        main { padding: 36px 16px 56px; }
      }
    </style>
  </head>
  <body>
    <header>
      <div class="bar">
        <a href="/" class="brand">Agent UI Library</a>
        <nav class="nav-links" aria-label="Site navigation">
          <a href="/about"${navActive('about')}>About</a>
          <a href="/contact"${navActive('contact')}>Contact</a>
          <a href="/privacy"${navActive('privacy')}>Privacy</a>
          <a href="${REPO_URL}" target="_blank" rel="noreferrer">GitHub</a>
        </nav>
      </div>
    </header>
    <main>
      <h1>${heading}</h1>
      <p class="lead">${lead}</p>
${sections}
    </main>
    <footer>
      <div class="footer-inner">
        <span>Agent UI Library · Open-source MIT reference maintained in Singapore</span>
        <nav class="footer-links" aria-label="Footer links">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
          <a href="/privacy">Privacy</a>
          <a href="${REPO_URL}" target="_blank" rel="noreferrer">GitHub</a>
        </nav>
      </div>
    </footer>
  </body>
</html>
`;
}

const orgSchema = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'Agent UI Library',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/api/og`,
  email: CONTACT_EMAIL,
  sameAs: [REPO_URL, 'https://github.com/marcus-yap'],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'technical support',
    email: CONTACT_EMAIL,
    url: `${SITE_URL}/contact`,
    availableLanguage: ['English'],
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Singapore',
    addressCountry: 'SG',
  },
};

fs.writeFileSync(
  path.join(publicDir, 'about.html'),
  renderTrustPage({
    slug: 'about',
    title: 'About',
    description: 'About Agent UI Library: open-source cross-platform UI craft patterns, HIG foundations, self-contained agent prompts, and MIT maintenance in Singapore.',
    heading: 'About Agent UI Library',
    lead: 'An open-source reference that helps designers, frontend engineers, and AI coding agents build calm, accessible, high-craft interfaces across Web, Mobile, and Desktop.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'AboutPage',
          name: 'About Agent UI Library',
          url: `${SITE_URL}/about`,
          description: 'Mission, methodology, catalog coverage, and open-source maintenance for Agent UI Library.',
          mainEntity: orgSchema,
        },
      ],
    },
    sections: `      <div class="meta-strip" aria-label="Catalog summary">
        <div><div class="meta-label">Live Patterns</div><div class="meta-value">${items.length}</div></div>
        <div><div class="meta-label">UI Sounds</div><div class="meta-value">${sounds.length}</div></div>
        <div><div class="meta-label">Style Kits</div><div class="meta-value">${styleKits.length}</div></div>
        <div><div class="meta-label">Font Pairings</div><div class="meta-value">${fontPairings.length}</div></div>
        <div><div class="meta-label">HIG Chapters</div><div class="meta-value">${foundations.length}</div></div>
        <div><div class="meta-label">Agent Prompts</div><div class="meta-value">${prompts.length}</div></div>
      </div>
      <section>
        <h2>Why this library exists</h2>
        <p>Default AI-generated interfaces often converge on the same predictable clichés: purple neon glows, nested borders, vague buzzword copy, and cramped touch targets. Agent UI Library collects concrete, working examples alongside exact timing curves, platform rules, and anti-slop checklists so builders can inspect real behavior and give coding agents precise direction.</p>
        <p>Every resource is free to browse and released under the MIT license. The entire site is structured for both human inspection and direct machine consumption through clean semantic HTML, Markdown responses, and structured JSON endpoints.</p>
      </section>
      <section>
        <h2>Craft methodology</h2>
        <ul>
          <li><strong>Live code over static video:</strong> Almost every pattern ships as live HTML, CSS, and minimal JavaScript so developers and agents can inspect and adapt real compositor-safe motion.</li>
          <li><strong>Cross-platform foundations:</strong> Guidance spans Apple Human Interface Guidelines and Liquid Glass, Google Material 3 Expressive, Microsoft Fluent 2, Vercel Web Interface Guidelines, OKLCH color physics, and WCAG 2.2 AA accessibility.</li>
          <li><strong>Self-contained copy-ready prompts:</strong> Every prompt works cleanly when pasted into Claude Code, Cursor, Codex, Antigravity, or Copilot with zero broken local file paths.</li>
          <li><strong>Clear plain language:</strong> Documentation follows ASD-STE100 and ISO 24495-1 plain-language principles for short, direct instructions.</li>
        </ul>
      </section>
      <section>
        <h2>Maintenance and ownership</h2>
        <p>Agent UI Library is created and maintained by Marcus Yap in Singapore as an independent open-source project. Source code, catalog updates, and issue tracking live in the public GitHub repository at <a href="${REPO_URL}" target="_blank" rel="noreferrer">github.com/marcus-yap/agent-ui-library</a>.</p>
        <p>For questions, corrections, or site-entry requests, visit the <a href="/contact">Contact page</a>. To understand how the site handles browser storage and server requests, read the <a href="/privacy">Privacy Policy</a>. Return to the <a href="/">main interactive library</a> to explore all patterns and prompts.</p>
      </section>`,
  }),
  'utf8',
);

fs.writeFileSync(
  path.join(publicDir, 'contact.html'),
  renderTrustPage({
    slug: 'contact',
    title: 'Contact',
    description: 'Contact the Agent UI Library maintainer for bug reports, pattern contributions, security disclosures, and content removal requests.',
    heading: 'Contact',
    lead: 'Reach the maintainer of Agent UI Library for technical support, pattern submissions, corrections, or removal requests.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ContactPage',
          name: 'Contact Agent UI Library',
          url: `${SITE_URL}/contact`,
          description: 'Maintainer email, GitHub Issues, security disclosure instructions, and location for Agent UI Library.',
          mainEntity: orgSchema,
        },
      ],
    },
    sections: `      <section>
        <h2>Direct maintainer email</h2>
        <p>For general questions, copyright notices, or private inquiries, email the maintainer directly at <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.</p>
        <p>Maintainer location: <strong>Singapore (SG)</strong>. Support language: English. Because Agent UI Library is an independent open-source project, expect email replies within a few business days.</p>
      </section>
      <section>
        <h2>Bugs, suggestions, and pattern requests</h2>
        <p>The fastest way to report a broken demo, propose a new UI pattern, suggest a website for the Great Websites directory, or submit an accessibility fix is through public GitHub Issues:</p>
        <ul>
          <li><strong>GitHub Issues:</strong> <a href="${REPO_URL}/issues" target="_blank" rel="noreferrer">github.com/marcus-yap/agent-ui-library/issues</a></li>
          <li><strong>Source repository:</strong> <a href="${REPO_URL}" target="_blank" rel="noreferrer">github.com/marcus-yap/agent-ui-library</a></li>
          <li><strong>Pull requests:</strong> Run <code>npm run check</code> locally to validate catalog entries, TypeScript types, agent docs, and the production build before opening a pull request.</li>
        </ul>
      </section>
      <section>
        <h2>Security disclosures and removal requests</h2>
        <p>If you find a security issue in any hosted endpoint or preview handler, or if you represent a website listed in the Great Websites directory and want its entry or preview image updated or removed, email <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a> with the relevant URL and details. Verified removal requests are processed promptly.</p>
        <p>Learn more about the project on the <a href="/about">About page</a> or review data handling on the <a href="/privacy">Privacy Policy</a>.</p>
      </section>`,
  }),
  'utf8',
);

fs.writeFileSync(
  path.join(publicDir, 'privacy.html'),
  renderTrustPage({
    slug: 'privacy',
    title: 'Privacy Policy',
    description: 'Privacy Policy for Agent UI Library: no accounts, no tracking cookies, no analytics scripts, local theme preference only, and transparent hosting disclosures.',
    heading: 'Privacy Policy',
    lead: 'Agent UI Library is built to respect visitor privacy. We do not require accounts, do not run advertising or analytics trackers, and do not sell personal data.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          name: 'Privacy Policy — Agent UI Library',
          url: `${SITE_URL}/privacy`,
          description: 'Transparent privacy practices for the Agent UI Library static showcase and API endpoints.',
          isPartOf: { '@type': 'WebSite', name: 'Agent UI Library', url: `${SITE_URL}/` },
          publisher: orgSchema,
        },
      ],
    },
    sections: `      <section>
        <h2>Information we do not collect</h2>
        <p>Agent UI Library requires no sign-in, no forms, and no payment details. The site sets zero tracking cookies, uses zero third-party advertising pixels, and loads zero external behavioral analytics or font-tracking scripts.</p>
        <p>All search, filtering, and prompt-pack assembly in the browser run locally on your device using static catalog bundles shipped with the page.</p>
      </section>
      <section>
        <h2>Browser local storage</h2>
        <p>The interface stores two optional keys in your browser's <code>localStorage</code>:</p>
        <ul>
          <li><code>agent-ui-theme</code> — Remembers whether you prefer <code>light</code> or <code>dark</code> appearance across visits.</li>
          <li><code>agent-ui-brand-bag-v1</code> — Remembers items you add to the Build Your Brand checkout drawer locally on your device.</li>
        </ul>
        <p>You can clear these keys at any time through your browser settings. Specimen font previews load selected open-source typefaces from Google Fonts.</p>
      </section>
      <section>
        <h2>Hosting logs and preview requests</h2>
        <p>This site is hosted on Vercel. Like any public web host, Vercel may temporarily process standard HTTP request metadata (such as IP address, user agent, timestamp, and requested path) strictly to serve content, protect against abuse, and maintain reliability.</p>
        <p>When viewing the Great Websites tab, our <code>/api/preview</code> endpoint fetches public <code>og:image</code> metadata from a strict allowlist of curated websites on the server side. Visitor IP addresses, cookies, and personal headers are never forwarded to those upstream sites.</p>
      </section>
      <section>
        <h2>External links and contact</h2>
        <p>Pages in this library link out to external resources including GitHub, official platform documentation, and curated exemplar websites. Those sites maintain their own privacy policies and data practices outside our control.</p>
        <p>If you have questions about this policy or want to request removal of a listed entry, email <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a> or visit the <a href="/contact">Contact page</a>. Effective date: December 31, 2026.</p>
      </section>`,
  }),
  'utf8',
);

// 11. public/sitemap.xml (HTML pages listed first for crawler sampling)
const today = new Date().toISOString().slice(0, 10);
const sitemapUrls = [
  `${SITE_URL}/`,
  `${SITE_URL}/about`,
  `${SITE_URL}/contact`,
  `${SITE_URL}/privacy`,
  `${SITE_URL}/?tab=sound`,
  `${SITE_URL}/?tab=styles`,
  `${SITE_URL}/?tab=guidelines`,
  `${SITE_URL}/?tab=prompts`,
  `${SITE_URL}/?tab=explore`,
  `${SITE_URL}/llms.txt`,
  `${SITE_URL}/llms-full.txt`,
  `${SITE_URL}/catalog.json`,
  `${SITE_URL}/sounds.json`,
  `${SITE_URL}/styles.json`,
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
  `Generated catalog.json (${items.length}), foundations.json (${foundations.length}), prompts.json (${prompts.length}), websites.json (${websites.length}), ecosystem.json (${ecosystem.length}), llms.txt, llms-full.txt, about/contact/privacy HTML pages, public/ mirrors, robots.txt, sitemap.xml, and .well-known/agent-skills/index.json for ${SITE_URL}.`,
);
