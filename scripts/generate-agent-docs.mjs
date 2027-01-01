import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const SITE_URL = (process.env.SITE_URL || 'https://uimd.dev').replace(/\/$/, '');
const REPO_URL = 'https://github.com/marcus-yap/agent-ui-library';
const ISSUES_URL = `${REPO_URL}/issues`;
const SECURITY_REPORT_URL = `${REPO_URL}/security/advisories/new`;
// package.json is the only place the version is set; the API, OpenAPI spec, and JSON-LD follow it.
const APP_VERSION = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8')).version;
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

// Tracks whether this run changed any output, so an unchanged run keeps the sitemap dates
// and CI can compare regenerated files with the committed ones.
let outputChanged = false;

function writeGenerated(filePath, content) {
  const previous = fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf8') : null;
  if (previous === content) return;
  outputChanged = true;
  fs.writeFileSync(filePath, content, 'utf8');
}

function writeBoth(relPath, content) {
  writeGenerated(path.join(rootDir, relPath), content);
  const pubTarget = path.join(publicDir, relPath);
  fs.mkdirSync(path.dirname(pubTarget), { recursive: true });
  writeGenerated(pubTarget, content);
}

function copyToPublic(relPath) {
  const src = path.join(rootDir, relPath);
  if (!fs.existsSync(src)) return;
  const dest = path.join(publicDir, relPath);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  writeGenerated(dest, fs.readFileSync(src, 'utf8'));
}

function syncMarkedBlock(relPath, marker, replacement) {
  const fullPath = path.join(rootDir, relPath);
  const src = fs.readFileSync(fullPath, 'utf8');
  const startTag = `<!-- AUTO:${marker}:START -->`;
  const endTag = `<!-- AUTO:${marker}:END -->`;
  const startIdx = src.indexOf(startTag);
  const endIdx = src.indexOf(endTag);
  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    throw new Error(`Missing auto-sync marker "${marker}" in ${relPath}`);
  }
  const before = src.slice(0, startIdx + startTag.length);
  const after = src.slice(endIdx);
  writeGenerated(fullPath, `${before}\n${replacement}\n${after}`);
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

const dictMod = await importStripped('src/data/dictionary.ts', [
  [/:\s*\{[^}]+\}\[\]/g, ''],
  [/:\s*DictionaryEntry\[\]/g, ''],
]);
const dictionary = dictMod.DICTIONARY_ENTRIES ?? [];
const dictionaryCategories = dictMod.DICTIONARY_CATEGORIES ?? [];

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

const antiPatternCount = items.filter((i) => i.category === 'anti-patterns').length;
const canvasItems = items.filter((i) => i.renderMode === 'canvas');
const cssCount = items.length - canvasItems.length;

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
    description: `${antiPatternCount} AI design slop anti-patterns, DESIGN.md gate, 3-step unslop workflow, and ASD-STE100 copy.`,
  },
  {
    name: 'agent-prompts',
    path: 'skills/agent-prompts/SKILL.md',
    description: `${prompts.length} self-contained frontend & design prompts including ASD-STE100, DESIGN.md gate, 3-step unslop, modern CSS audit, and HIG/WCAG/Vercel audits.`,
  },
];

fs.mkdirSync(publicDir, { recursive: true });

// 1. catalog.json
writeBoth(
  'catalog.json',
  JSON.stringify(
    {
      name: 'uimd',
      version: '5.0.0',
      description: 'ui.md (uimd.dev) — Cross-platform interactive UI craft, Foundations & HIGs, prompts, ecosystem directory, and anti-slop library for humans and AI coding agents.',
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

// 1b. dictionary.json
writeBoth(
  'dictionary.json',
  JSON.stringify(
    {
      name: 'uimd-dictionary',
      version: APP_VERSION,
      homepage: SITE_URL,
      totalTerms: dictionary.length,
      categories: dictionaryCategories,
      terms: dictionary,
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
      name: 'uimd-foundations',
      version: '5.0.0',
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
      name: 'uimd-prompts',
      version: '5.0.0',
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
      name: 'uimd-ecosystem',
      version: '5.0.0',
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
      name: 'uimd-websites',
      version: '5.0.0',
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
      name: 'uimd-sounds',
      version: '5.0.0',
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
      name: 'uimd-styles',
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
  '# ui.md',
  '',
  '> Cross-platform UI craft, Web Audio sound recipes, brand style kits, font pairings, Foundations & HIGs (Apple HIG & Liquid Glass, Material 3 Expressive, Fluent 2, WCAG 2.2 AA, OKLCH, Gestalt), self-contained AI coding agent prompts, curated exemplar websites, and anti-slop reference — curated by Marcus.',
  '',
  `- Live Showcase: ${SITE_URL}/`,
  `- Repository: ${REPO_URL}`,
  `- Curated by: Marcus Yap · MIT License`,
  `- Totals: ${items.length} patterns | ${dictionary.length} dictionary terms | ${sounds.length} UI sounds | ${styleKits.length} style kits | ${fontPairings.length} font pairings | ${layoutBlueprints.length} blueprints | ${foundations.length} guidelines | ${prompts.length} prompts | ${websites.length} websites | ${ecosystem.length} ecosystem resources`,
  '',
  '## How Coding Agents Should Use This Site',
  '',
  `1. Start with this compact index (\`${SITE_URL}/llms.txt\`), OpenAPI spec (\`${SITE_URL}/openapi.json\`), or send \`Accept: text/markdown\` to \`${SITE_URL}/\`.`,
  `2. Use \`${SITE_URL}/api/v1/search?q=<topic>&format=md\` to fetch only the patterns, HIG rules, prompts, or reference sites needed.`,
  `3. Use \`${SITE_URL}/api/v1/pack?ids=<id1,id2>\` to bundle selected IDs into one self-contained Markdown brief.`,
  `4. Use \`${SITE_URL}/api/v1/tokens?preset=apple-hig|dark-ladder|motion|all&format=css|tailwind|json\` for starter tokens.`,
  '5. Fetch `/catalog.json`, `/foundations.json`, `/prompts.json`, `/websites.json`, or `/ecosystem.json` for full structured records.',
  '6. Versioned `/api/v1/*` paths are canonical (optional `X-API-Version: v1` or `2026-01-01`); unversioned `/api/*` paths remain live aliases. See `/developers#versioning` for rate-limit headers (`RateLimit-Policy`, `RateLimit`, `Retry-After`) and the 180-day `Deprecation`/`Sunset` policy.',
  '',
  '## Developer Portal, OpenAPI & CLI',
  '',
  `- [ui.md API & Developer Portal](${SITE_URL}/developers): API documentation, auth model, quickstarts (curl, TypeScript, Python, CLI, LLM function calling), error schema, and live interactive API sandbox.`,
  `- [ui.md CLI (\`uimd\`)](${SITE_URL}/cli): Zero-dependency Node.js CLI (\`npx uimd-dev\` or \`npm install -g uimd-dev\`) for terminal and coding-agent workflows.`,
  `- [OpenAPI 3.1.0 Specification](${SITE_URL}/openapi.json): Machine-readable API spec with unique \`operationId\`s, typed parameters, response schemas, and RFC 9457 error definitions.`,
  `- [RFC 9727 API Catalog](${SITE_URL}/.well-known/api-catalog): Linkset JSON linking \`service-desc\`, \`service-doc\`, and \`status\`.`,
  `- [GitHub Organization](https://github.com/marcus-yap): Maintainer profile and open-source repositories.`,
  '',
  '## Site Information',
  '',
  `- [About ui.md](${SITE_URL}/about): Purpose, craft methodology, MIT maintenance, and catalog totals.`,
  `- [Contact](${SITE_URL}/contact): GitHub Issues, private security reports, and content removal requests.`,
  `- [Privacy Policy](${SITE_URL}/privacy): Zero accounts, zero tracking cookies, local theme preference only, and preview proxy disclosure.`,
  '',
  '## Live Vercel API Endpoints (Canonical `/api/v1/*`)',
  '',
  'Unversioned `/api/*` paths remain active as backward-compatible aliases to `v1`.',
  '',
  `- [Health API](${SITE_URL}/api/v1/health): Service status, API version, rate limits, and live catalog counts.`,
  `- [Search API](${SITE_URL}/api/v1/search?q=glass&format=md): Filter patterns, foundations, prompts, websites, and ecosystem resources (\`q\`, \`type\`, \`platform\`, \`render\`, \`format=json|md\`, \`limit\`).`,
  `- [Prompt Pack API](${SITE_URL}/api/v1/pack?ids=liquid-glass-control-layer,overshoot-toggle): Bundle up to 40 IDs into one shareable Markdown or JSON spec.`,
  `- [Starter Token API](${SITE_URL}/api/v1/tokens?preset=apple-hig&format=css): Download Apple HIG, dark-mode ladder, motion curve, or combined tokens (\`css\`, \`tailwind\`, \`json\`, \`download=1\`).`,
  `- [Website Preview API](${SITE_URL}/api/v1/preview?id=linear): Allowlisted OG preview image proxy with palette-matched SVG fallback.`,
  `- [Markdown Index API](${SITE_URL}/api/v1/md): Serves \`llms.txt\` with \`Content-Type: text/markdown\`.`,
  `- [OpenGraph Image](${SITE_URL}/api/v1/og): Dynamic 1200×630 showcase social card.`,
  '',
  '## Machine-Readable Endpoints',
  '',
  `- [LLMs Index](${SITE_URL}/llms.txt): Compact Markdown index following llmstxt.org.`,
  `- [Full LLM Reference](${SITE_URL}/llms-full.txt): Single-file verbose reference with full rules, prompts, websites, and CSS snippets.`,
  `- [Pattern Catalog JSON](${SITE_URL}/catalog.json): ${items.length} cross-platform UI patterns with specs, Do/Avoid rules, and code snippets.`,
  `- [UI/UX Dictionary JSON](${SITE_URL}/dictionary.json): ${dictionary.length} interactive UI/UX dictionary terms mapping vague prompts to precise agent specs.`,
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

llmsLines.push(`## UI/UX Dictionary (${dictionary.length})`);
llmsLines.push('');
for (const d of dictionary) {
  llmsLines.push(`- **${d.term}** (\`${d.id}\`, replaces "${d.vaguePrompt}"): ${d.shortDef}`);
}
llmsLines.push('');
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
llmsLines.push(`## Font Pairings (${fontPairings.length})`);
llmsLines.push('');
for (const fn of fontPairings) {
  llmsLines.push(`- **${fn.name}** (\`${fn.id}\`, ${fn.category}): ${fn.displayFont} + ${fn.bodyFont}`);
}
llmsLines.push('');
llmsLines.push(`## Layout Blueprints (${layoutBlueprints.length})`);
llmsLines.push('');
for (const bp of layoutBlueprints) {
  llmsLines.push(`- **${bp.name}** (\`${bp.id}\`): ${bp.summary}`);
}
llmsLines.push('');
writeBoth('llms.txt', llmsLines.join('\n'));

// 6. llms-full.txt (complete verbose reference)
const fullLines = [
  '# ui.md — Full Verbose Reference',
  '',
  `Live showcase: ${SITE_URL}/ | Curated by Marcus Yap | Repository: ${REPO_URL}`,
  `API Portal: ${SITE_URL}/developers | CLI: ${SITE_URL}/cli | OpenAPI 3.1: ${SITE_URL}/openapi.json | API Catalog: ${SITE_URL}/.well-known/api-catalog`,
  `Total patterns: ${items.length} | Dictionary terms: ${dictionary.length} | Sounds: ${sounds.length} | Style kits: ${styleKits.length} | Fonts: ${fontPairings.length} | Blueprints: ${layoutBlueprints.length} | Foundation chapters: ${foundations.length} | Prompts: ${prompts.length} | Websites: ${websites.length} | Ecosystem resources: ${ecosystem.length}`,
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
    fullLines.push('```');
    if (item.swiftUiSnippet) {
      fullLines.push('```swift');
      fullLines.push(item.swiftUiSnippet);
      fullLines.push('```');
    }
    fullLines.push('');
  }
}

fullLines.push('## UI/UX Dictionary', '');
for (const d of dictionary) {
  fullLines.push(`### ${d.term} (\`${d.id}\`)`);
  fullLines.push(`- Replaces vague prompt: "${d.vaguePrompt}" | Category: ${d.category}`);
  fullLines.push(`- Summary: ${d.shortDef}`);
  fullLines.push(`- Avoid: ${d.badLabel} | Use: ${d.goodLabel}`);
  fullLines.push('```text');
  fullLines.push(d.prompt);
  fullLines.push('```', '');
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
  if (w.breakdown) {
    fullLines.push(`- Typography: ${w.breakdown.typography}`);
    fullLines.push(`- Surfaces: ${w.breakdown.surfaces}`);
    fullLines.push(`- Signature detail: ${w.breakdown.signatureDetail}`);
    fullLines.push(`- Avoid copying: ${w.breakdown.avoidCopying}`);
  }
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
for (const skill of SKILLS) {
  copyToPublic(skill.path);
}

// 8. public/.well-known/agent-skills/index.json
const skillsManifestPath = path.join(publicDir, '.well-known', 'agent-skills', 'index.json');
fs.mkdirSync(path.dirname(skillsManifestPath), { recursive: true });
writeGenerated(
  skillsManifestPath,
  JSON.stringify(
    {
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
    },
    null,
    2,
  ) + '\n',
);

// 8b. openapi.json & public/openapi.json (OpenAPI 3.1.0)
const apiVersionParam = () => ({
  name: 'X-API-Version',
  in: 'header',
  required: false,
  description: 'Optional API version selector. Defaults to stable v1 (`2026-01-01`).',
  schema: { type: 'string', enum: ['v1', '2026-01-01'], default: '2026-01-01' },
  example: '2026-01-01',
});

const ifNoneMatchParam = () => ({
  name: 'If-None-Match',
  in: 'header',
  required: false,
  description: 'Optional ETag value for conditional caching (returns HTTP 304 Not Modified when unchanged).',
  schema: { type: 'string', maxLength: 128 },
});

const standardApiHeaders = {
  'API-Version': { $ref: '#/components/headers/API-Version' },
  'X-API-Version': { $ref: '#/components/headers/X-API-Version' },
  'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
  'RateLimit': { $ref: '#/components/headers/RateLimit' },
};

const problemResponses = (statuses) => {
  const map = {};
  const desc = {
    400: 'Invalid or missing request parameter (RFC 9457 Problem Details JSON).',
    404: 'Requested resource or endpoint was not found (RFC 9457 Problem Details JSON).',
    405: 'HTTP method not allowed; API is public and read-only (RFC 9457 Problem Details JSON).',
    429: 'Rate limit exceeded (RFC 9457 Problem Details JSON with Retry-After header).',
    500: 'Unexpected server error (RFC 9457 Problem Details JSON).',
  };
  for (const code of statuses) {
    map[String(code)] = {
      description: desc[code],
      ...(code === 429
        ? {
            headers: {
              ...standardApiHeaders,
              'Retry-After': { $ref: '#/components/headers/Retry-After' },
            },
          }
        : {}),
      content: {
        'application/problem+json': {
          schema: { $ref: '#/components/schemas/ProblemError' },
        },
      },
    };
  }
  return map;
};

const openApiSpec = {
  openapi: '3.1.0',
  info: {
    title: 'ui.md API',
    version: APP_VERSION,
    summary: 'Versioned (/api/v1/*) read-only REST API for UI craft patterns, Apple HIG foundations, Web Audio sounds, style kits, fonts, prompts, exemplar websites, and design tokens.',
    description:
      'Public, zero-authentication, read-only REST API for humans and AI coding agents. Canonical routes live under `/api/v1/*` (unversioned `/api/*` paths remain live as backward-compatible aliases to `v1`). Accepts optional `X-API-Version` (`v1` or `2026-01-01`). Breaking changes ship only under `/api/v2/*` with at least 180 days notice via RFC 9745 `Deprecation` and RFC 8594 `Sunset` headers. Returns JSON or Markdown (`Accept: text/markdown` or `format=md`), emits IETF `RateLimit-Policy` / `RateLimit` headers (`120` requests per `60s` per IP, `Retry-After` on `429`), enables CORS (`*`), and returns RFC 9457 `application/problem+json` error payloads.',
    termsOfService: `${SITE_URL}/privacy`,
    contact: {
      name: 'Marcus Yap (ui.md)',
      url: `${SITE_URL}/contact`,
    },
    license: {
      name: 'MIT',
      identifier: 'MIT',
      url: 'https://opensource.org/licenses/MIT',
    },
    'x-api-versioning': {
      strategy: 'url-path-and-header',
      currentVersion: 'v1',
      versionDate: '2026-01-01',
      pathPrefix: '/api/v1',
      headerName: 'X-API-Version',
      supportedVersions: ['v1', '2026-01-01'],
      unversionedAlias: '/api',
    },
    'x-deprecation-policy': {
      noticePeriodDays: 180,
      headers: ['Deprecation', 'Sunset', 'Link'],
      standards: ['RFC 9745', 'RFC 8594'],
      policyUrl: `${SITE_URL}/developers#versioning`,
    },
    'x-rate-limit': {
      requestsPerMinute: 120,
      windowSeconds: 60,
      scope: 'ip',
      authentication: 'none',
      policyHeader: '"default";q=120;w=60',
      headers: [
        'RateLimit-Policy',
        'RateLimit',
        'Retry-After',
        'X-RateLimit-Limit',
        'X-RateLimit-Remaining',
        'X-RateLimit-Reset',
      ],
    },
  },
  servers: [
    {
      url: SITE_URL,
      description: 'Production Vercel deployment',
    },
  ],
  externalDocs: {
    description: 'ui.md API Documentation & Developer Portal',
    url: `${SITE_URL}/developers`,
  },
  tags: [
    { name: 'Discovery', description: 'Service status, OpenAPI metadata, and Markdown index.' },
    { name: 'Search', description: 'Cross-catalog keyword, synonym, and fuzzy search.' },
    { name: 'Bundles', description: 'Self-contained prompt pack and AGENTS.md/CLAUDE.md builder.' },
    { name: 'Tokens', description: 'Downloadable CSS, Tailwind v4, and JSON design tokens.' },
    { name: 'Media', description: 'Allowlisted website OG previews and OpenGraph social card.' },
    { name: 'Static Feeds', description: 'Complete cached JSON datasets for offline or bulk ingestion.' },
  ],
  paths: {
    '/api/v1/health': {
      get: {
        operationId: 'get_api_health',
        tags: ['Discovery'],
        summary: 'Check API health, versioning, and catalog totals',
        description: 'Returns service health, API version (`v1` / `2026-01-01`), rate-limit configuration, discovery URLs, canonical `/api/v1/*` endpoints, unversioned aliases, and current record counts across all library collections.',
        security: [],
        parameters: [apiVersionParam()],
        responses: {
          '200': {
            description: 'Service is healthy.',
            headers: standardApiHeaders,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/HealthResponse' },
              },
            },
          },
          ...problemResponses([400, 405, 429, 500]),
        },
      },
    },
    '/api/v1/search': {
      get: {
        operationId: 'search_ui_library',
        tags: ['Search'],
        summary: 'Search patterns, sounds, styles, fonts, guidelines, prompts, websites, and tools',
        description: 'Runs synonym-aware, fuzzy-ranked search across all ui.md collections. Ideal for LLM function calling when looking up concrete UI patterns, Apple HIG rules, prompts, or design references.',
        security: [],
        parameters: [
          apiVersionParam(),
          {
            name: 'q',
            in: 'query',
            required: false,
            description: 'Search query (max 120 chars; e.g. "apple hig", "click sound", "liquid glass", "sf pro").',
            schema: { type: 'string', maxLength: 120, default: '' },
            example: 'apple hig',
          },
          {
            name: 'type',
            in: 'query',
            required: false,
            description: 'Restrict search to a single collection or search all.',
            schema: {
              type: 'string',
              enum: ['all', 'pattern', 'dictionary', 'sound', 'style', 'font', 'foundation', 'prompt', 'website', 'ecosystem'],
              default: 'all',
            },
            example: 'pattern',
          },
          {
            name: 'platform',
            in: 'query',
            required: false,
            description: 'Filter results that target a specific platform.',
            schema: { type: 'string', enum: ['web', 'mobile', 'desktop'] },
            example: 'web',
          },
          {
            name: 'render',
            in: 'query',
            required: false,
            description: 'Filter UI patterns by render mode.',
            schema: { type: 'string', enum: ['all', 'css', 'canvas'], default: 'all' },
            example: 'css',
          },
          {
            name: 'limit',
            in: 'query',
            required: false,
            description: 'Maximum number of ranked results to return (1 to 50).',
            schema: { type: 'integer', minimum: 1, maximum: 50, default: 15 },
            example: 5,
          },
          {
            name: 'format',
            in: 'query',
            required: false,
            description: 'Output format override (`json` or `md` / `markdown`). Honors `Accept: text/markdown` when omitted.',
            schema: { type: 'string', enum: ['json', 'md', 'markdown'] },
            example: 'json',
          },
        ],
        responses: {
          '200': {
            description: 'Ranked search results in JSON or Markdown.',
            headers: standardApiHeaders,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/SearchResponse' },
              },
              'text/markdown': {
                schema: { type: 'string', description: 'Token-efficient Markdown search summary.' },
              },
            },
          },
          ...problemResponses([400, 405, 429, 500]),
        },
      },
    },
    '/api/v1/pack': {
      get: {
        operationId: 'build_prompt_pack',
        tags: ['Bundles'],
        summary: 'Bundle selected IDs into a self-contained spec',
        description: 'Combines up to 40 IDs from patterns, sounds, style kits, font pairings, blueprints, guidelines, prompts, websites, and ecosystem tools into one self-contained `DESIGN.md`, `CLAUDE.md`, `AGENTS.md`, `.cursorrules`, or JSON bundle. Omit `ids` to receive usage instructions.',
        security: [],
        parameters: [
          apiVersionParam(),
          {
            name: 'ids',
            in: 'query',
            required: false,
            description: 'Comma-separated list of up to 40 unique item IDs.',
            schema: { type: 'string', maxLength: 1600 },
            example: 'liquid-glass-control-layer,overshoot-toggle',
          },
          {
            name: 'export',
            in: 'query',
            required: false,
            description: 'Markdown heading format preset.',
            schema: { type: 'string', enum: ['design', 'claude', 'agents', 'cursorrules'], default: 'design' },
            example: 'design',
          },
          {
            name: 'name',
            in: 'query',
            required: false,
            description: 'Optional project name included in the generated spec title.',
            schema: { type: 'string', maxLength: 120 },
            example: 'Acme Workspace',
          },
          {
            name: 'platform',
            in: 'query',
            required: false,
            description: 'Optional target platform metadata label.',
            schema: { type: 'string', maxLength: 60 },
            example: 'web',
          },
          {
            name: 'mode',
            in: 'query',
            required: false,
            description: 'Optional color mode metadata label.',
            schema: { type: 'string', maxLength: 40 },
            example: 'light-and-dark',
          },
          {
            name: 'accent',
            in: 'query',
            required: false,
            description: 'Optional brand accent hex override metadata label (#RGB, #RGBA, #RRGGBB, or #RRGGBBAA).',
            schema: { type: 'string', maxLength: 9, pattern: '^#([0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$' },
            example: '#0071e3',
          },
          {
            name: 'format',
            in: 'query',
            required: false,
            description: 'Output format (`md`, `markdown`, or `json`).',
            schema: { type: 'string', enum: ['md', 'markdown', 'json'] },
            example: 'json',
          },
        ],
        responses: {
          '200': {
            description: 'Assembled prompt pack or usage guide when `ids` is omitted.',
            headers: standardApiHeaders,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/PromptPackResponse' },
              },
              'text/markdown': {
                schema: { type: 'string', description: 'Self-contained Markdown build brief.' },
              },
            },
          },
          ...problemResponses([400, 404, 405, 429, 500]),
        },
      },
    },
    '/api/v1/tokens': {
      get: {
        operationId: 'get_design_tokens',
        tags: ['Tokens'],
        summary: 'Export starter design tokens',
        description: 'Returns Apple HIG surface/ink/accent tokens, dark-mode elevation ladder tokens, compositor-safe motion curves, or all combined in CSS custom properties, Tailwind v4 `@theme`, or JSON.',
        security: [],
        parameters: [
          apiVersionParam(),
          {
            name: 'preset',
            in: 'query',
            required: false,
            description: 'Token preset to export.',
            schema: { type: 'string', enum: ['apple-hig', 'dark-ladder', 'motion', 'all'], default: 'apple-hig' },
            example: 'apple-hig',
          },
          {
            name: 'format',
            in: 'query',
            required: false,
            description: 'Serialization format.',
            schema: { type: 'string', enum: ['css', 'tailwind', 'json'], default: 'css' },
            example: 'json',
          },
          {
            name: 'download',
            in: 'query',
            required: false,
            description: 'Set to `1` or `true` to include `Content-Disposition: attachment`.',
            schema: { type: 'string', enum: ['0', '1', 'true', 'false'], default: '0' },
            example: '0',
          },
        ],
        responses: {
          '200': {
            description: 'Design token payload.',
            headers: standardApiHeaders,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/TokenPresetJsonResponse' },
              },
              'text/css': {
                schema: { type: 'string', description: 'CSS custom properties or Tailwind v4 `@theme` block.' },
              },
            },
          },
          ...problemResponses([400, 405, 429, 500]),
        },
      },
    },
    '/api/v1/preview': {
      get: {
        operationId: 'get_website_preview',
        tags: ['Media'],
        summary: 'Fetch allowlisted website OG preview image',
        description: 'Retrieves the public OpenGraph preview image for an allowlisted website ID from `/websites.json`, falling back to a palette-matched SVG card.',
        security: [],
        parameters: [
          apiVersionParam(),
          {
            name: 'id',
            in: 'query',
            required: true,
            description: 'Allowlisted website ID from `/websites.json` (e.g. `linear`, `stripe`, `apple`).',
            schema: { type: 'string', minLength: 1, maxLength: 80 },
            example: 'linear',
          },
        ],
        responses: {
          '200': {
            description: 'Preview image bytes (PNG, JPEG, WebP, AVIF, or palette SVG fallback).',
            headers: standardApiHeaders,
            content: {
              'image/svg+xml': { schema: { type: 'string' } },
              'image/png': { schema: { type: 'string', format: 'binary' } },
              'image/jpeg': { schema: { type: 'string', format: 'binary' } },
              'image/webp': { schema: { type: 'string', format: 'binary' } },
            },
          },
          ...problemResponses([400, 404, 405, 429, 500]),
        },
      },
    },
    '/api/v1/md': {
      get: {
        operationId: 'get_markdown_index',
        tags: ['Discovery'],
        summary: 'Retrieve compact llms.txt Markdown index',
        description: 'Serves the compact llmstxt.org Markdown index with `Content-Type: text/markdown; charset=utf-8` and `Vary: Accept`.',
        security: [],
        parameters: [
          apiVersionParam(),
          {
            name: 'Accept',
            in: 'header',
            required: false,
            description: 'Preferred media type for the compact index.',
            schema: { type: 'string', enum: ['text/markdown', 'text/plain'], default: 'text/markdown' },
          },
        ],
        responses: {
          '200': {
            description: 'Compact Markdown index.',
            headers: standardApiHeaders,
            content: {
              'text/markdown': { schema: { type: 'string' } },
            },
          },
          ...problemResponses([400, 405, 429, 500]),
        },
      },
    },
    '/api/v1/og': {
      get: {
        operationId: 'get_opengraph_card',
        tags: ['Media'],
        summary: 'Render showcase OpenGraph social card',
        description: 'Returns the 1200×630 showcase OpenGraph preview image (PNG, with SVG fallback).',
        security: [],
        parameters: [apiVersionParam()],
        responses: {
          '200': {
            description: 'OpenGraph image.',
            headers: standardApiHeaders,
            content: {
              'image/png': { schema: { type: 'string', format: 'binary' } },
              'image/svg+xml': { schema: { type: 'string' } },
            },
          },
          ...problemResponses([400, 405, 429, 500]),
        },
      },
    },
    '/catalog.json': {
      get: {
        operationId: 'list_ui_patterns',
        tags: ['Static Feeds'],
        summary: 'List all UI craft patterns',
        description: `Returns the complete static catalog of ${items.length} cross-platform UI patterns, timing specs, accessibility notes, Do/Avoid rules, and code snippets.`,
        security: [],
        parameters: [ifNoneMatchParam()],
        responses: {
          '200': {
            description: 'Complete UI pattern catalog.',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/CatalogFeedResponse' },
              },
            },
          },
        },
      },
    },
    '/dictionary.json': {
      get: {
        operationId: 'list_uiux_dictionary',
        tags: ['Static Feeds'],
        summary: 'List all interactive UI/UX dictionary terms',
        description: `Returns all ${dictionary.length} UI/UX dictionary terms mapping vague prompts (such as "make it pop") to exact terminology, Bad/Good labels, and copy-ready prompts.`,
        security: [],
        parameters: [ifNoneMatchParam()],
        responses: {
          '200': {
            description: 'UI/UX dictionary JSON feed.',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/DictionaryFeedResponse' },
              },
            },
          },
        },
      },
    },
    '/foundations.json': {
      get: {
        operationId: 'list_design_foundations',
        tags: ['Static Feeds'],
        summary: 'List all Foundations and HIG chapters',
        description: `Returns all ${foundations.length} chapters covering Apple HIG, Material 3 Expressive, Fluent 2, Vercel guidelines, motion laws, OKLCH color, typography, WCAG 2.2 AA, and Gestalt.`,
        security: [],
        parameters: [ifNoneMatchParam()],
        responses: {
          '200': {
            description: 'Foundations and HIG JSON feed.',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/FoundationsFeedResponse' },
              },
            },
          },
        },
      },
    },
    '/prompts.json': {
      get: {
        operationId: 'list_agent_prompts',
        tags: ['Static Feeds'],
        summary: 'List all self-contained AI coding agent prompts',
        description: `Returns all ${prompts.length} copy-ready prompts with zero external local file path dependencies.`,
        security: [],
        parameters: [ifNoneMatchParam()],
        responses: {
          '200': {
            description: 'Agent prompt library JSON feed.',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/PromptsFeedResponse' },
              },
            },
          },
        },
      },
    },
    '/websites.json': {
      get: {
        operationId: 'list_exemplar_websites',
        tags: ['Static Feeds'],
        summary: 'List all curated exemplar websites',
        description: `Returns all ${websites.length} production websites with study notes, palettes, notable pattern IDs, and style prompts.`,
        security: [],
        parameters: [ifNoneMatchParam()],
        responses: {
          '200': {
            description: 'Curated websites JSON feed.',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/WebsitesFeedResponse' },
              },
            },
          },
        },
      },
    },
    '/sounds.json': {
      get: {
        operationId: 'list_ui_sounds',
        tags: ['Static Feeds'],
        summary: 'List all procedural Web Audio UI sound recipes',
        description: `Returns all ${sounds.length} UI sound recipes with timing specs, frequencies, haptic pairings, and Web Audio prompts.`,
        security: [],
        parameters: [ifNoneMatchParam()],
        responses: {
          '200': {
            description: 'UI sounds JSON feed.',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/SoundsFeedResponse' },
              },
            },
          },
        },
      },
    },
    '/styles.json': {
      get: {
        operationId: 'list_styles_and_fonts',
        tags: ['Static Feeds'],
        summary: 'List all brand style kits, font pairings, and layout blueprints',
        description: `Returns ${styleKits.length} brand style kits, ${fontPairings.length} font pairings (including Apple SF SwiftUI pairings), and ${layoutBlueprints.length} responsive layout blueprints.`,
        security: [],
        parameters: [ifNoneMatchParam()],
        responses: {
          '200': {
            description: 'Styles, fonts, and blueprints JSON feed.',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/StylesFeedResponse' },
              },
            },
          },
        },
      },
    },
    '/ecosystem.json': {
      get: {
        operationId: 'list_ecosystem_resources',
        tags: ['Static Feeds'],
        summary: 'List all curated UI ecosystem resources',
        description: `Returns ${ecosystem.length} component libraries, agent skills, motion guides, platform HIGs, and inspiration archives.`,
        security: [],
        parameters: [ifNoneMatchParam()],
        responses: {
          '200': {
            description: 'Ecosystem resources JSON feed.',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/EcosystemFeedResponse' },
              },
            },
          },
        },
      },
    },
  },
  components: {
    headers: {
      'API-Version': {
        description: 'Dated API version serving this response (`2026-01-01`).',
        schema: { type: 'string', example: '2026-01-01' },
      },
      'X-API-Version': {
        description: 'Major API version serving this response (`v1`).',
        schema: { type: 'string', example: 'v1' },
      },
      'RateLimit-Policy': {
        description: 'IETF HTTP RateLimit policy (`draft-ietf-httpapi-ratelimit-headers`).',
        schema: { type: 'string', example: '"default";q=120;w=60' },
      },
      'RateLimit': {
        description: 'IETF HTTP RateLimit remaining quota and window reset seconds.',
        schema: { type: 'string', example: '"default";r=119;t=60' },
      },
      'Retry-After': {
        description: 'Seconds to wait before retrying after HTTP 429 Too Many Requests.',
        schema: { type: 'integer', example: 60 },
      },
      Deprecation: {
        description: 'RFC 9745 deprecation signal emitted when an endpoint enters its 180-day sunset window.',
        schema: { type: 'string', example: 'true' },
      },
      Sunset: {
        description: 'RFC 8594 HTTP-date after which a deprecated endpoint will be removed.',
        schema: { type: 'string', example: 'Sat, 01 Jul 2027 00:00:00 GMT' },
      },
    },
    schemas: {
      CategoryMetaItem: {
        type: 'object',
        required: ['id'],
        properties: {
          id: { type: 'string' },
          title: { type: 'string' },
          shortTitle: { type: 'string' },
          description: { type: 'string' },
          label: { type: 'string' },
        },
      },
      ProblemError: {
        type: 'object',
        description: 'RFC 9457 Problem Details JSON error returned on all API 4xx and 5xx responses.',
        required: ['type', 'title', 'status', 'code', 'error', 'message', 'detail', 'resolution'],
        properties: {
          type: { type: 'string', format: 'uri', description: 'Stable URI referencing documentation for this error code.' },
          title: { type: 'string', description: 'Short human-readable summary of the error.' },
          status: { type: 'integer', description: 'HTTP status code.' },
          code: {
            type: 'string',
            description: 'Stable machine-readable error code.',
            enum: [
              'missing_parameter',
              'invalid_parameter',
              'too_many_ids',
              'items_not_found',
              'website_not_found',
              'endpoint_not_found',
              'method_not_allowed',
              'rate_limit_exceeded',
              'internal_error',
            ],
          },
          error: { type: 'string', description: 'Alias of `code` for compatibility with simple clients.' },
          message: { type: 'string', description: 'Alias of `detail` describing what went wrong.' },
          detail: { type: 'string', description: 'Specific explanation of the failure.' },
          resolution: { type: 'string', description: 'Actionable instruction for fixing the request.' },
          docs_url: { type: 'string', format: 'uri', description: 'Developer portal error reference URL.' },
          openapi_url: { type: 'string', format: 'uri', description: 'OpenAPI 3.1.0 specification URL.' },
        },
      },
      HealthResponse: {
        type: 'object',
        additionalProperties: false,
        required: ['status', 'service', 'version', 'api_version', 'api_version_date', 'versioning_policy_url', 'rate_limit', 'timestamp', 'docs_url', 'cli_url', 'openapi_url', 'api_catalog_url', 'totals', 'endpoints', 'unversioned_aliases'],
        properties: {
          status: { type: 'string', enum: ['ok'] },
          service: { type: 'string' },
          brand: { type: 'string' },
          version: { type: 'string' },
          api_version: { type: 'string', enum: ['v1'] },
          api_version_date: { type: 'string', example: '2026-01-01' },
          versioning_policy_url: { type: 'string', format: 'uri' },
          rate_limit: {
            type: 'object',
            additionalProperties: false,
            required: ['requests_per_minute', 'window_seconds', 'scope'],
            properties: {
              requests_per_minute: { type: 'integer' },
              window_seconds: { type: 'integer' },
              scope: { type: 'string' },
            },
          },
          timestamp: { type: 'string', format: 'date-time' },
          docs_url: { type: 'string', format: 'uri' },
          cli_url: { type: 'string', format: 'uri' },
          openapi_url: { type: 'string', format: 'uri' },
          api_catalog_url: { type: 'string', format: 'uri' },
          totals: {
            type: 'object',
            additionalProperties: false,
            required: ['patterns', 'dictionary', 'sounds', 'styleKits', 'fonts', 'foundations', 'prompts', 'websites', 'ecosystem'],
            properties: {
              patterns: { type: 'integer' },
              dictionary: { type: 'integer' },
              sounds: { type: 'integer' },
              styleKits: { type: 'integer' },
              fonts: { type: 'integer' },
              foundations: { type: 'integer' },
              prompts: { type: 'integer' },
              websites: { type: 'integer' },
              ecosystem: { type: 'integer' },
            },
          },
          endpoints: { type: 'array', items: { type: 'string' } },
          unversioned_aliases: { type: 'array', items: { type: 'string' } },
        },
      },
      SearchResultItem: {
        type: 'object',
        required: ['type', 'id', 'title', 'summary', 'category', 'matchedIn', 'matchedVia'],
        properties: {
          type: { type: 'string', enum: ['pattern', 'dictionary', 'sound', 'style', 'font', 'foundation', 'prompt', 'website', 'ecosystem'] },
          id: { type: 'string' },
          title: { type: 'string' },
          summary: { type: 'string' },
          category: { type: 'string' },
          platforms: { type: 'array', items: { type: 'string' } },
          renderMode: { type: 'string' },
          spec: { type: 'string' },
          url: { type: 'string', format: 'uri' },
          prompt: { type: 'string' },
          matchedIn: { type: ['string', 'null'] },
          matchedVia: { type: ['string', 'null'], enum: ['exact', 'synonym', 'fuzzy', null] },
        },
      },
      SearchResponse: {
        type: 'object',
        additionalProperties: false,
        required: ['query', 'type', 'platform', 'render', 'totalMatches', 'returned', 'results'],
        properties: {
          query: { type: 'string' },
          type: { type: 'string' },
          platform: { type: ['string', 'null'] },
          render: { type: ['string', 'null'] },
          totalMatches: { type: 'integer' },
          returned: { type: 'integer' },
          results: { type: 'array', items: { $ref: '#/components/schemas/SearchResultItem' } },
        },
      },
      PromptPackResponse: {
        type: 'object',
        required: ['requestedCount', 'matchedCount', 'missingIds', 'exportMode', 'foundations', 'patterns', 'dictionary', 'sounds', 'styles', 'fonts', 'blueprints', 'prompts', 'websites', 'ecosystem'],
        properties: {
          requestedCount: { type: 'integer' },
          matchedCount: { type: 'integer' },
          missingIds: { type: 'array', items: { type: 'string' } },
          projectName: { type: ['string', 'null'] },
          targetPlatform: { type: ['string', 'null'] },
          colorMode: { type: ['string', 'null'] },
          accentOverride: { type: ['string', 'null'] },
          exportMode: { type: 'string', enum: ['design', 'claude', 'agents', 'cursorrules'] },
          foundations: { type: 'array', items: { $ref: '#/components/schemas/FoundationChapterItem' } },
          patterns: { type: 'array', items: { $ref: '#/components/schemas/CatalogPatternItem' } },
          dictionary: { type: 'array', items: { $ref: '#/components/schemas/DictionaryTermItem' } },
          sounds: { type: 'array', items: { $ref: '#/components/schemas/SoundItem' } },
          styles: { type: 'array', items: { $ref: '#/components/schemas/StyleKitItem' } },
          fonts: { type: 'array', items: { $ref: '#/components/schemas/FontPairingItem' } },
          blueprints: { type: 'array', items: { $ref: '#/components/schemas/LayoutBlueprintItem' } },
          prompts: { type: 'array', items: { $ref: '#/components/schemas/PromptItem' } },
          websites: { type: 'array', items: { $ref: '#/components/schemas/WebsiteItem' } },
          ecosystem: { type: 'array', items: { $ref: '#/components/schemas/EcosystemResourceItem' } },
        },
      },
      TokenPresetJsonResponse: {
        type: 'object',
        required: ['preset'],
        properties: {
          preset: { type: 'string', enum: ['apple-hig', 'dark-ladder', 'motion', 'all'] },
          tokens: { type: 'object', additionalProperties: true },
          appleHig: { type: 'object', additionalProperties: true },
          darkLadder: { type: 'object', additionalProperties: true },
          motion: { type: 'object', additionalProperties: true },
        },
      },
      CatalogPatternItem: {
        type: 'object',
        required: ['id', 'title', 'category', 'renderMode', 'summary', 'timingSpec', 'prompt'],
        properties: {
          id: { type: 'string' },
          title: { type: 'string' },
          category: { type: 'string' },
          renderMode: { type: 'string', enum: ['css', 'canvas'] },
          summary: { type: 'string' },
          whenToUse: { type: 'string' },
          timingSpec: { type: 'string' },
          prompt: { type: 'string' },
          dos: { type: 'array', items: { type: 'string' } },
          donts: { type: 'array', items: { type: 'string' } },
          codeSnippet: { type: 'string' },
          platforms: { type: 'array', items: { type: 'string' } },
          tags: { type: 'array', items: { type: 'string' } },
        },
      },
      DictionaryTermItem: {
        type: 'object',
        required: ['id', 'term', 'category', 'vaguePrompt', 'shortDef', 'prompt', 'badLabel', 'goodLabel'],
        properties: {
          id: { type: 'string' },
          term: { type: 'string' },
          category: { type: 'string' },
          vaguePrompt: { type: 'string' },
          shortDef: { type: 'string' },
          prompt: { type: 'string' },
          badLabel: { type: 'string' },
          goodLabel: { type: 'string' },
          relatedPatternId: { type: 'string' },
          relatedFoundationId: { type: 'string' },
          tags: { type: 'array', items: { type: 'string' } },
        },
      },
      DictionaryFeedResponse: {
        type: 'object',
        required: ['name', 'version', 'totalTerms', 'terms'],
        properties: {
          name: { type: 'string' },
          version: { type: 'string' },
          homepage: { type: 'string', format: 'uri' },
          totalTerms: { type: 'integer' },
          categories: { type: 'array', items: { $ref: '#/components/schemas/CategoryMetaItem' } },
          terms: { type: 'array', items: { $ref: '#/components/schemas/DictionaryTermItem' } },
        },
      },
      CatalogFeedResponse: {
        type: 'object',
        required: ['name', 'version', 'totalPatterns', 'items'],
        properties: {
          name: { type: 'string' },
          version: { type: 'string' },
          homepage: { type: 'string', format: 'uri' },
          totalPatterns: { type: 'integer' },
          categories: { type: 'array', items: { $ref: '#/components/schemas/CategoryMetaItem' } },
          items: { type: 'array', items: { $ref: '#/components/schemas/CatalogPatternItem' } },
        },
      },
      FoundationChapterItem: {
        type: 'object',
        required: ['id', 'title', 'category', 'platforms', 'summary', 'agentRules'],
        properties: {
          id: { type: 'string' },
          title: { type: 'string' },
          shortTitle: { type: 'string' },
          category: { type: 'string' },
          platforms: { type: 'array', items: { type: 'string' } },
          authority: { type: 'string' },
          summary: { type: 'string' },
          agentRules: { type: 'string' },
          tags: { type: 'array', items: { type: 'string' } },
        },
      },
      FoundationsFeedResponse: {
        type: 'object',
        required: ['name', 'version', 'totalChapters', 'chapters'],
        properties: {
          name: { type: 'string' },
          version: { type: 'string' },
          totalChapters: { type: 'integer' },
          chapters: { type: 'array', items: { $ref: '#/components/schemas/FoundationChapterItem' } },
        },
      },
      PromptItem: {
        type: 'object',
        required: ['id', 'title', 'category', 'summary', 'prompt'],
        properties: {
          id: { type: 'string' },
          title: { type: 'string' },
          category: { type: 'string' },
          summary: { type: 'string' },
          whenToUse: { type: 'string' },
          prompt: { type: 'string' },
          whyItWorks: { type: 'string' },
          tags: { type: 'array', items: { type: 'string' } },
        },
      },
      PromptsFeedResponse: {
        type: 'object',
        required: ['name', 'version', 'totalPrompts', 'prompts'],
        properties: {
          name: { type: 'string' },
          version: { type: 'string' },
          totalPrompts: { type: 'integer' },
          prompts: { type: 'array', items: { $ref: '#/components/schemas/PromptItem' } },
        },
      },
      WebsiteItem: {
        type: 'object',
        required: ['id', 'name', 'domain', 'url', 'category', 'summary', 'stylePrompt'],
        properties: {
          id: { type: 'string' },
          name: { type: 'string' },
          domain: { type: 'string' },
          url: { type: 'string', format: 'uri' },
          category: { type: 'string' },
          summary: { type: 'string' },
          whatToStudy: { type: 'array', items: { type: 'string' } },
          notablePatterns: { type: 'array', items: { type: 'string' } },
          palette: { type: 'object', additionalProperties: { type: 'string' } },
          stylePrompt: { type: 'string' },
          tags: { type: 'array', items: { type: 'string' } },
        },
      },
      WebsitesFeedResponse: {
        type: 'object',
        required: ['name', 'version', 'totalWebsites', 'websites'],
        properties: {
          name: { type: 'string' },
          version: { type: 'string' },
          totalWebsites: { type: 'integer' },
          websites: { type: 'array', items: { $ref: '#/components/schemas/WebsiteItem' } },
        },
      },
      SoundItem: {
        type: 'object',
        required: ['id', 'title', 'category', 'summary', 'timingSpec', 'frequencySpec', 'prompt'],
        properties: {
          id: { type: 'string' },
          title: { type: 'string' },
          category: { type: 'string' },
          preset: { type: 'string' },
          summary: { type: 'string' },
          timingSpec: { type: 'string' },
          frequencySpec: { type: 'string' },
          hapticPairing: { type: 'string' },
          prompt: { type: 'string' },
          tags: { type: 'array', items: { type: 'string' } },
        },
      },
      SoundsFeedResponse: {
        type: 'object',
        required: ['name', 'version', 'totalSounds', 'sounds'],
        properties: {
          name: { type: 'string' },
          version: { type: 'string' },
          totalSounds: { type: 'integer' },
          sounds: { type: 'array', items: { $ref: '#/components/schemas/SoundItem' } },
        },
      },
      StyleKitItem: {
        type: 'object',
        required: ['id', 'name', 'vibe', 'summary', 'fontPair', 'radiusSpec', 'motionSpec', 'designMdPrompt'],
        properties: {
          id: { type: 'string' },
          name: { type: 'string' },
          vibe: { type: 'string' },
          summary: { type: 'string' },
          fontPair: { type: 'string' },
          radiusSpec: { type: 'string' },
          motionSpec: { type: 'string' },
          designMdPrompt: { type: 'string' },
          cssTokens: { type: 'string' },
          tags: { type: 'array', items: { type: 'string' } },
        },
      },
      FontPairingItem: {
        type: 'object',
        required: ['id', 'name', 'category', 'summary', 'displayFont', 'bodyFont', 'prompt'],
        properties: {
          id: { type: 'string' },
          name: { type: 'string' },
          category: { type: 'string' },
          summary: { type: 'string' },
          displayFont: { type: 'string' },
          bodyFont: { type: 'string' },
          trackingSpec: { type: 'string' },
          leadingSpec: { type: 'string' },
          swiftUiSnippet: { type: 'string' },
          prompt: { type: 'string' },
          tags: { type: 'array', items: { type: 'string' } },
        },
      },
      LayoutBlueprintItem: {
        type: 'object',
        required: ['id', 'name', 'bestFor', 'summary', 'gridSpec', 'prompt'],
        properties: {
          id: { type: 'string' },
          name: { type: 'string' },
          bestFor: { type: 'string' },
          summary: { type: 'string' },
          gridSpec: { type: 'string' },
          kind: { type: 'string' },
          prompt: { type: 'string' },
          tailwindSnippet: { type: 'string' },
          tags: { type: 'array', items: { type: 'string' } },
        },
      },
      StylesFeedResponse: {
        type: 'object',
        required: ['name', 'version', 'totalStyleKits', 'styleKits', 'fontPairings', 'layoutBlueprints'],
        properties: {
          name: { type: 'string' },
          version: { type: 'string' },
          totalStyleKits: { type: 'integer' },
          totalFonts: { type: 'integer' },
          totalBlueprints: { type: 'integer' },
          styleKits: { type: 'array', items: { $ref: '#/components/schemas/StyleKitItem' } },
          fontPairings: { type: 'array', items: { $ref: '#/components/schemas/FontPairingItem' } },
          layoutBlueprints: { type: 'array', items: { $ref: '#/components/schemas/LayoutBlueprintItem' } },
        },
      },
      EcosystemResourceItem: {
        type: 'object',
        required: ['id', 'name', 'category', 'platforms', 'summary', 'url'],
        properties: {
          id: { type: 'string' },
          name: { type: 'string' },
          category: { type: 'string' },
          platforms: { type: 'array', items: { type: 'string' } },
          summary: { type: 'string' },
          bestFor: { type: 'string' },
          agentUsage: { type: 'string' },
          url: { type: 'string', format: 'uri' },
          pricing: { type: 'string' },
          tags: { type: 'array', items: { type: 'string' } },
        },
      },
      EcosystemFeedResponse: {
        type: 'object',
        required: ['name', 'version', 'totalResources', 'resources'],
        properties: {
          name: { type: 'string' },
          version: { type: 'string' },
          totalResources: { type: 'integer' },
          resources: { type: 'array', items: { $ref: '#/components/schemas/EcosystemResourceItem' } },
        },
      },
    },
  },
};

writeBoth('openapi.json', JSON.stringify(openApiSpec, null, 2) + '\n');

// 8c. public/.well-known/api-catalog (RFC 9727 linkset+json)
const apiCatalogPath = path.join(publicDir, '.well-known', 'api-catalog');
fs.mkdirSync(path.dirname(apiCatalogPath), { recursive: true });
writeGenerated(
  apiCatalogPath,
  JSON.stringify(
    {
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
    },
    null,
    2,
  ) + '\n',
);

// 9. public/robots.txt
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
writeGenerated(path.join(publicDir, 'robots.txt'), robotsLines.join('\n'));

// 10. Static trust anchor HTML pages (public/about.html, public/contact.html, public/privacy.html)
const escapeAttr = (str) =>
  String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function renderTrustPage({ slug, title, fullTitle, description, heading, lead, sections, jsonLd, indexed = true, maxWidth = 720, extraStyles = '', extraScripts = '' }) {
  const canonicalUrl = `${SITE_URL}/${slug}`;
  const docTitle = fullTitle || `${title} — ui.md`;
  const navActive = (name) => (name === slug ? ' aria-current="page" class="active"' : '');
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <title>${escapeAttr(docTitle)}</title>
    <link rel="icon" href="/favicon.ico" sizes="32x32" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="icon" href="/favicon-32x32.png" type="image/png" sizes="32x32" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
    <meta name="theme-color" content="#f7f7f9" media="(prefers-color-scheme: light)" />
    <meta name="theme-color" content="#18181b" media="(prefers-color-scheme: dark)" />
    <meta name="description" content="${escapeAttr(description)}" />
    ${indexed ? `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />` : '<meta name="robots" content="noindex" />'}
    <link rel="service-desc" type="application/openapi+json" href="/openapi.json" />
    <link rel="api-catalog" type="application/linkset+json" href="/.well-known/api-catalog" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${escapeAttr(docTitle)}" />
    <meta property="og:description" content="${escapeAttr(description)}" />
    <meta property="og:url" content="${escapeAttr(canonicalUrl)}" />
    <meta property="og:site_name" content="ui.md" />
    <meta property="og:image" content="${SITE_URL}/api/og" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeAttr(docTitle)}" />
    <meta name="twitter:description" content="${escapeAttr(description)}" />
    <meta name="twitter:image" content="${SITE_URL}/api/og" />
    <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
    </script>
    <script src="/theme-init.js"></script>
    <style>
      :root {
        --bg: #ffffff;
        --surface-subtle: #f5f5f7;
        --ink: #1d1d1f;
        --ink-muted: #515154;
        --ink-subtle: #6e6e73;
        --accent: #0071e3;
        --accent-text: #0066cc;
        --on-accent: #ffffff;
        --ok: #166534;
        --err: #991b1b;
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
        --on-accent: #18181b;
        --ok: #86efac;
        --err: #fca5a5;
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
      a:hover, main :is(p, li, td, dd) a { text-decoration: underline; text-underline-offset: 2px; }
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
      .brand:hover { opacity: 0.8; text-decoration: none; }
      .brand-dot { color: var(--accent-text); }
      .nav-links {
        display: flex;
        align-items: center;
        gap: 16px;
        font-size: 13px;
      }
      .nav-links a { color: var(--ink-muted); }
      .nav-links a.active { color: var(--ink); font-weight: 600; }
      main {
        max-width: ${maxWidth}px;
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
      }${extraStyles ? `\n${extraStyles}` : ''}
    </style>
  </head>
  <body>
    <header>
      <div class="bar">
        <a href="/" class="brand">ui<span class="brand-dot">.md</span></a>
        <nav class="nav-links" aria-label="Site navigation">
          <a href="/developers"${navActive('developers')}>Developers</a>
          <a href="/cli"${navActive('cli')}>CLI</a>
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
        <span>ui.md · Curated by Marcus · Open-source MIT reference</span>
        <nav class="footer-links" aria-label="Footer links">
          <a href="/">Home</a>
          <a href="/developers">Developers</a>
          <a href="/cli">CLI</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
          <a href="/privacy">Privacy</a>
          <a href="${REPO_URL}" target="_blank" rel="noreferrer">GitHub</a>
        </nav>
      </div>
    </footer>${extraScripts ? `\n${extraScripts}` : ''}
  </body>
</html>
`;
}

const orgSchema = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'ui.md',
  alternateName: 'uimd',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/api/og`,
  founder: {
    '@type': 'Person',
    name: 'Marcus Yap',
    url: 'https://github.com/marcus-yap',
  },
  sameAs: [REPO_URL, 'https://github.com/marcus-yap'],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'technical support',
    url: `${SITE_URL}/contact`,
    availableLanguage: ['English'],
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Singapore',
    addressCountry: 'SG',
  },
};

writeGenerated(
  path.join(publicDir, 'about.html'),
  renderTrustPage({
    slug: 'about',
    title: 'About',
    description: 'About ui.md (uimd.dev): open-source cross-platform UI craft patterns, Web Audio sounds, HIG foundations, self-contained agent prompts, curated by Marcus in Singapore.',
    heading: 'About ui.md',
    lead: 'An open-source reference at uimd.dev, curated by Marcus, that helps designers, frontend engineers, and AI coding agents build calm, accessible, high-craft interfaces across Web, Mobile, and Desktop.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'AboutPage',
          name: 'About ui.md',
          url: `${SITE_URL}/about`,
          description: 'Mission, methodology, catalog coverage, and open-source maintenance for ui.md.',
          mainEntity: orgSchema,
        },
      ],
    },
    sections: `      <div class="meta-strip" aria-label="Catalog summary">
        <div><div class="meta-label">Live Patterns</div><div class="meta-value">${items.length}</div></div>
        <div><div class="meta-label">Dictionary</div><div class="meta-value">${dictionary.length}</div></div>
        <div><div class="meta-label">UI Sounds</div><div class="meta-value">${sounds.length}</div></div>
        <div><div class="meta-label">Style Kits</div><div class="meta-value">${styleKits.length}</div></div>
        <div><div class="meta-label">Font Pairings</div><div class="meta-value">${fontPairings.length}</div></div>
        <div><div class="meta-label">HIG Chapters</div><div class="meta-value">${foundations.length}</div></div>
        <div><div class="meta-label">Agent Prompts</div><div class="meta-value">${prompts.length}</div></div>
      </div>
      <section>
        <h2>Why this library exists</h2>
        <p>Default AI-generated interfaces often converge on the same predictable clichés: purple neon glows, nested borders, vague buzzword copy, and cramped touch targets. ui.md collects concrete, working examples alongside exact timing curves, platform rules, and anti-slop checklists so builders can inspect real behavior and give coding agents precise direction.</p>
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
        <p>ui.md is created and curated by Marcus Yap in Singapore as an independent open-source project. Source code, catalog updates, and issue tracking live in the public GitHub repository at <a href="${REPO_URL}" target="_blank" rel="noreferrer">github.com/marcus-yap/agent-ui-library</a>.</p>
        <p>For questions, corrections, or site-entry requests, visit the <a href="/contact">Contact page</a>. To understand how the site handles browser storage and server requests, read the <a href="/privacy">Privacy Policy</a>. Return to the <a href="/">main interactive library</a> to explore all patterns and prompts.</p>
      </section>`,
  }),
);

writeGenerated(
  path.join(publicDir, 'contact.html'),
  renderTrustPage({
    slug: 'contact',
    title: 'Contact',
    description: 'Contact the ui.md maintainer for bug reports, pattern contributions, security disclosures, and content removal requests.',
    heading: 'Contact',
    lead: 'Reach Marcus, maintainer of ui.md (uimd.dev), for technical support, pattern submissions, corrections, or removal requests.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ContactPage',
          name: 'Contact ui.md',
          url: `${SITE_URL}/contact`,
          description: 'GitHub Issues, private security reporting, and location for ui.md.',
          mainEntity: orgSchema,
        },
      ],
    },
    sections: `      <section>
        <h2>Contact the maintainer</h2>
        <p>For general questions, copyright notices, and removal requests, open a <a href="${ISSUES_URL}" target="_blank" rel="noreferrer">GitHub issue</a>. Issues are public, so do not include private information.</p>
        <p>Maintainer location: <strong>Singapore (SG)</strong>. Support language: English. Because ui.md is an independent open-source project, expect replies within a few business days.</p>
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
        <p>If you find a security issue in any hosted endpoint or preview handler, <a href="${SECURITY_REPORT_URL}" target="_blank" rel="noreferrer">report it privately on GitHub</a>. Do not open a public issue.</p>
        <p>If you represent a website listed in the Great Websites directory and want its entry or preview image updated or removed, open a <a href="${ISSUES_URL}" target="_blank" rel="noreferrer">GitHub issue</a> with the relevant URL and details. Verified removal requests are processed promptly.</p>
        <p>Learn more about the project on the <a href="/about">About page</a> or review data handling on the <a href="/privacy">Privacy Policy</a>.</p>
      </section>`,
  }),
);

writeGenerated(
  path.join(publicDir, 'privacy.html'),
  renderTrustPage({
    slug: 'privacy',
    title: 'Privacy Policy',
    description: 'Privacy Policy for ui.md (uimd.dev): no accounts, no tracking cookies, cookieless Vercel Web Analytics, local preferences only, and transparent hosting disclosures.',
    heading: 'Privacy Policy',
    lead: 'ui.md is built to respect visitor privacy. We do not require accounts, do not run advertising trackers, and do not sell personal data.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          name: 'Privacy Policy — ui.md',
          url: `${SITE_URL}/privacy`,
          description: 'Transparent privacy practices for the ui.md static showcase and API endpoints.',
          isPartOf: { '@type': 'WebSite', name: 'ui.md', url: `${SITE_URL}/` },
          publisher: orgSchema,
        },
      ],
    },
    sections: `      <section>
        <h2>Information we do not collect</h2>
        <p>ui.md requires no sign-in, no forms, and no payment details. The site sets zero tracking cookies, uses zero advertising pixels, and performs zero cross-site profiling.</p>
        <p>All search, filtering, and prompt-pack assembly in the browser run locally on your device using static catalog bundles shipped with the page.</p>
      </section>
      <section>
        <h2>Analytics and fonts</h2>
        <ul>
          <li><strong>Vercel Web Analytics:</strong> Cookieless aggregate pageview metrics may be collected on <code>uimd.dev</code> via <code>/_vercel/insights</code> without cookies or personal identifiers.</li>
          <li><strong>Google Fonts CDN:</strong> Font specimen previews (the Styles tab, search, and the brand bag) request selected open-source typefaces when you open them, from <code>fonts.googleapis.com</code> and <code>fonts.gstatic.com</code>.</li>
        </ul>
      </section>
      <section>
        <h2>Browser local storage</h2>
        <p>The interface stores three optional keys in your browser's <code>localStorage</code>:</p>
        <ul>
          <li><code>agent-ui-theme</code> — Remembers whether you prefer <code>light</code> or <code>dark</code> appearance across visits.</li>
          <li><code>agent-ui-brand-bag-v1</code> — Remembers items you add to the Build Your Brand checkout drawer locally on your device.</li>
          <li><code>agent-ui-sound-enabled</code> — Remembers your optional opt-in subtle UI sound toggle (<code>0</code> or <code>1</code>, default off).</li>
        </ul>
        <p>You can clear these keys at any time through your browser settings.</p>
      </section>
      <section>
        <h2>Hosting logs and preview requests</h2>
        <p>This site is hosted on Vercel. Like any public web host, Vercel may temporarily process standard HTTP request metadata (such as IP address, user agent, timestamp, and requested path) strictly to serve content, protect against abuse, and maintain reliability.</p>
        <p>When viewing the Great Websites tab, our <code>/api/preview</code> endpoint fetches public <code>og:image</code> metadata from a strict allowlist of curated websites on the server side. Visitor IP addresses, cookies, and personal headers are never forwarded to those upstream sites.</p>
      </section>
      <section>
        <h2>External links and contact</h2>
        <p>Pages in this library link out to external resources including GitHub, official platform documentation, and curated exemplar websites. Those sites maintain their own privacy policies and data practices outside our control.</p>
        <p>If you have questions about this policy or want to request removal of a listed entry, open a <a href="${ISSUES_URL}" target="_blank" rel="noreferrer">GitHub issue</a> or visit the <a href="/contact">Contact page</a>. Effective date: January 1, 2027.</p>
      </section>`,
  }),
);

// 10b. public/developers.html (Developer Portal with OpenAPI, Quickstarts, Error Reference & Live Sandbox)
const devExtraStyles = `
      pre {
        margin: 10px 0 16px;
        padding: 14px 16px;
        border-radius: 12px;
        background: var(--surface-subtle);
        border: 1px solid var(--ring);
        overflow-x: auto;
        font-family: "SF Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 12.5px;
        line-height: 1.5;
        color: var(--ink);
      }
      pre code { padding: 0; background: transparent; font-size: inherit; }
      table { width: 100%; border-collapse: collapse; margin: 12px 0 16px; font-size: 13.5px; }
      th, td { text-align: left; padding: 9px 10px; border-bottom: 1px solid var(--ring); vertical-align: top; }
      th { font-size: 11.5px; text-transform: uppercase; letter-spacing: 0.04em; color: var(--ink-subtle); }
      td { color: var(--ink-muted); }
      .spec-grid {
        margin-top: 24px;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        gap: 10px;
      }
      .spec-card {
        display: block;
        padding: 14px 16px;
        border-radius: 14px;
        background: var(--surface-subtle);
        border: 1px solid var(--ring);
        color: var(--ink);
      }
      .spec-card:hover { text-decoration: none; border-color: var(--accent); }
      .spec-kicker { font-size: 11px; color: var(--ink-subtle); }
      .spec-title { font-size: 14px; font-weight: 600; margin-top: 2px; color: var(--accent-text); }
      .sandbox {
        padding: 18px;
        border-radius: 16px;
        background: var(--surface-subtle);
        border: 1px solid var(--ring);
      }
      .sandbox-controls {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 10px;
      }
      .sandbox select, .sandbox input {
        height: 36px;
        padding: 0 10px;
        border-radius: 8px;
        border: 1px solid var(--ring);
        background: var(--bg);
        color: var(--ink);
        font-family: "SF Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 12.5px;
      }
      .sandbox input { flex: 1 1 260px; min-width: 180px; }
      .sandbox button {
        height: 36px;
        padding: 0 16px;
        border-radius: 8px;
        border: 0;
        background: var(--accent);
        color: var(--on-accent);
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
      }
      .sandbox button:hover { opacity: 0.92; }
      .sandbox-meta {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 10px;
        font-size: 12px;
        color: var(--ink-subtle);
        margin-bottom: 8px;
        font-family: "SF Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
      }
      .status-pill {
        display: inline-block;
        padding: 2px 8px;
        border-radius: 999px;
        font-weight: 600;
        background: rgba(0, 113, 227, 0.12);
        color: var(--accent-text);
      }
      .status-pill.ok { background: rgba(22, 163, 74, 0.14); color: var(--ok); }
      .status-pill.err { background: rgba(220, 38, 38, 0.14); color: var(--err); }
      .sandbox pre { margin: 0; max-height: 340px; background: var(--bg); }
      .err-list dt { font-family: "SF Mono", ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 13px; font-weight: 600; color: var(--ink); margin-top: 12px; }
      .err-list dd { margin: 2px 0 0; font-size: 14px; color: var(--ink-muted); }
      .table-wrap { overflow-x: auto; }`;

const devSandboxScript = `    <script>
      (function () {
        var presetEl = document.getElementById('sandbox-preset');
        var pathEl = document.getElementById('sandbox-path');
        var acceptEl = document.getElementById('sandbox-accept');
        var runBtn = document.getElementById('sandbox-run');
        var statusEl = document.getElementById('sandbox-status');
        var ctEl = document.getElementById('sandbox-ct');
        var timeEl = document.getElementById('sandbox-time');
        var outEl = document.getElementById('sandbox-output');
        if (!presetEl || !pathEl || !acceptEl || !runBtn || !outEl) return;

        presetEl.addEventListener('change', function () {
          var val = presetEl.value;
          pathEl.value = val;
          if (val.indexOf('format=md') !== -1) {
            acceptEl.value = 'text/markdown';
          } else {
            acceptEl.value = 'application/json';
          }
        });

        async function runRequest() {
          var rawPath = (pathEl.value || '/api/health').trim();
          if (rawPath.charAt(0) !== '/') rawPath = '/' + rawPath;
          if (rawPath.indexOf('//') === 0) rawPath = '/api/health';
          runBtn.disabled = true;
          runBtn.textContent = 'Running...';
          statusEl.className = 'status-pill';
          statusEl.textContent = '...';
          ctEl.textContent = '';
          timeEl.textContent = '';
          var t0 = performance.now();
          try {
            var res = await fetch(rawPath, {
              method: 'GET',
              headers: { Accept: acceptEl.value },
            });
            var ms = Math.round(performance.now() - t0);
            var ct = res.headers.get('content-type') || 'unknown';
            var text = await res.text();
            statusEl.textContent = res.status + ' ' + res.statusText;
            statusEl.className = 'status-pill ' + (res.ok ? 'ok' : 'err');
            ctEl.textContent = ct;
            timeEl.textContent = ms + ' ms';
            if (ct.indexOf('json') !== -1) {
              try {
                outEl.textContent = JSON.stringify(JSON.parse(text), null, 2);
              } catch (e) {
                outEl.textContent = text;
              }
            } else {
              outEl.textContent = text.slice(0, 8000);
            }
          } catch (err) {
            statusEl.textContent = 'Network Error';
            statusEl.className = 'status-pill err';
            outEl.textContent = String(err);
          } finally {
            runBtn.disabled = false;
            runBtn.textContent = 'Run Request';
          }
        }

        runBtn.addEventListener('click', runRequest);
        runRequest();
      })();
    </script>`;

writeGenerated(
  path.join(publicDir, 'developers.html'),
  renderTrustPage({
    slug: 'developers',
    title: 'API Docs & Developer Portal',
    fullTitle: 'ui.md API Docs & Developer Portal',
    description: 'Official ui.md API docs, OpenAPI 3.1.0 spec, RFC 9727 api-catalog, URL/header versioning (/api/v1/*), IETF RateLimit headers, deprecation/sunset policy, quickstarts, RFC 9457 errors, and live API sandbox.',
    heading: 'ui.md API Documentation &amp; Developer Portal',
    lead: 'Public, zero-auth, versioned REST API (/api/v1/*) and tooling for searching UI craft patterns, bundling prompt packs, exporting Apple HIG &amp; motion tokens, and integrating ui.md into AI coding agents.',
    maxWidth: 880,
    extraStyles: devExtraStyles,
    extraScripts: '    <script src="/developers-sandbox.js" defer></script>',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebAPI',
          name: 'ui.md API',
          url: `${SITE_URL}/api`,
          documentation: `${SITE_URL}/developers`,
          description: 'Public read-only REST API with OpenAPI 3.1.0 specification, RFC 9727 API catalog, RFC 9457 JSON errors, and official uimd CLI.',
          provider: orgSchema,
        },
        {
          '@type': 'TechArticle',
          headline: 'ui.md API Documentation & Developer Portal',
          url: `${SITE_URL}/developers`,
          author: orgSchema,
          publisher: orgSchema,
        },
      ],
    },
    sections: `      <div class="spec-grid" aria-label="Developer resources">
        <a class="spec-card" href="/openapi.json"><div class="spec-kicker">OpenAPI 3.1.0</div><div class="spec-title">/openapi.json</div></a>
        <a class="spec-card" href="/.well-known/api-catalog"><div class="spec-kicker">RFC 9727 Linkset</div><div class="spec-title">/.well-known/api-catalog</div></a>
        <a class="spec-card" href="/api/v1/health"><div class="spec-kicker">Health &amp; Totals</div><div class="spec-title">/api/v1/health</div></a>
        <a class="spec-card" href="/cli"><div class="spec-kicker">Official Tool</div><div class="spec-title">uimd CLI</div></a>
        <a class="spec-card" href="/llms.txt"><div class="spec-kicker">LLM Index</div><div class="spec-title">/llms.txt</div></a>
        <a class="spec-card" href="https://github.com/marcus-yap" target="_blank" rel="noreferrer"><div class="spec-kicker">GitHub Org</div><div class="spec-title">github.com/marcus-yap</div></a>
      </div>
      <section id="auth">
        <h2>API keys and authentication</h2>
        <p>ui.md requires <strong>no API key, no OAuth token, and no account</strong>. Every endpoint is public, read-only (<code>GET</code>, <code>HEAD</code>, <code>OPTIONS</code>), CORS-enabled (<code>Access-Control-Allow-Origin: *</code>), and cached at the Vercel edge.</p>
        <ul>
          <li><strong>Rate limit:</strong> <code>120</code> requests per <code>60s</code> per IP (see <a href="#versioning">Versioning &amp; rate limits</a> below).</li>
          <li><strong>Content negotiation:</strong> Request <code>Accept: application/json</code> for typed JSON or <code>Accept: text/markdown</code> for compact Markdown responses.</li>
          <li><strong>Function calling:</strong> All 15 operations in <a href="/openapi.json">/openapi.json</a> expose unique snake_case <code>operationId</code>s and explicit typed parameter schemas compatible with OpenAI, Gemini, and Anthropic tool calling.</li>
        </ul>
      </section>
      <section id="versioning">
        <h2>Versioning, rate limits, and deprecation policy</h2>
        <p>Canonical endpoints are versioned in the URL path under <code>/api/v1/*</code>. Existing unversioned <code>/api/*</code> paths remain live as backward-compatible aliases pointing to <code>v1</code>.</p>
        <ul>
          <li><strong>Version header:</strong> Clients may pass optional <code>X-API-Version: v1</code> or <code>X-API-Version: 2026-01-01</code>. Unsupported values return RFC 9457 <code>400 invalid_parameter</code>. Every API response returns <code>API-Version: 2026-01-01</code> and <code>X-API-Version: v1</code>.</li>
          <li><strong>Deprecation &amp; Sunset:</strong> Breaking changes ship only under a new path version (<code>/api/v2/*</code>). Any deprecated endpoint receives at least <strong>180 days</strong> notice via RFC 9745 <code>Deprecation</code>, RFC 8594 <code>Sunset</code>, and <code>Link; rel=&quot;sunset&quot;</code> headers plus an updated OpenAPI entry.</li>
          <li><strong>Rate-limit response headers:</strong> <code>proxy.ts</code> enforces live per-IP fixed-window counters (<code>120</code> req/<code>60s</code> per regional instance) and emits IETF <code>RateLimit-Policy: &quot;default&quot;;q=120;w=60</code>, dynamic <code>RateLimit: &quot;default&quot;;r=&lt;remaining&gt;;t=&lt;reset_seconds&gt;</code>, and classic <code>X-RateLimit-Limit</code>, <code>X-RateLimit-Remaining</code>, and <code>X-RateLimit-Reset</code> countdown headers. Exceeding quota returns HTTP <code>429</code> with <code>Retry-After</code> (seconds) and an RFC 9457 <code>rate_limit_exceeded</code> body.</li>
        </ul>
      </section>
      <section id="sandbox">
        <h2>Interactive API sandbox</h2>
        <p>Run live <code>GET</code> requests directly against this deployment, including structured RFC 9457 error examples.</p>
        <div class="sandbox">
          <div class="sandbox-controls">
            <select id="sandbox-preset" aria-label="Preset API request">
              <option value="/api/v1/health">Health Check (200 JSON)</option>
              <option value="/api/v1/search?q=apple+hig&amp;limit=3">Search: apple hig (200 JSON)</option>
              <option value="/api/v1/search?type=dictionary&amp;q=make+it+pop">Search Dictionary: make it pop (200 JSON)</option>
              <option value="/api/v1/search?q=click+sound&amp;limit=2&amp;format=md">Search: click sound (200 Markdown)</option>
              <option value="/api/v1/pack?ids=liquid-glass-control-layer,overshoot-toggle&amp;format=json">Prompt Pack (200 JSON)</option>
              <option value="/api/v1/tokens?preset=apple-hig&amp;format=json">Tokens: apple-hig (200 JSON)</option>
              <option value="/api/v1/search?type=invalid">Error: 400 Invalid Parameter</option>
              <option value="/api/v1/nonexistent">Error: 404 Unknown Endpoint</option>
            </select>
            <input id="sandbox-path" type="text" value="/api/v1/health" aria-label="API path and query" />
            <select id="sandbox-accept" aria-label="Accept header">
              <option value="application/json">Accept: application/json</option>
              <option value="text/markdown">Accept: text/markdown</option>
            </select>
            <button id="sandbox-run" type="button">Run Request</button>
          </div>
          <div class="sandbox-meta">
            <span id="sandbox-status" class="status-pill">Ready</span>
            <span id="sandbox-ct"></span>
            <span id="sandbox-time"></span>
          </div>
          <pre tabindex="0"><code id="sandbox-output">Click Run Request to call the live API.</code></pre>
        </div>
      </section>
      <section id="quickstart">
        <h2>Quickstart guides</h2>
        <p><strong>curl</strong></p>
        <pre tabindex="0"><code>curl -sS "${SITE_URL}/api/v1/search?q=liquid+glass&amp;limit=3"</code></pre>
        <p><strong>TypeScript / Node.js 18+</strong></p>
        <pre tabindex="0"><code>const res = await fetch('${SITE_URL}/api/v1/search?q=apple+hig&amp;limit=3', {
  headers: { 'X-API-Version': '2026-01-01' },
});
const data = await res.json();
console.log(data.results.map((r) =&gt; r.id));</code></pre>
        <p><strong>Python</strong></p>
        <pre tabindex="0"><code>import json, urllib.request
with urllib.request.urlopen('${SITE_URL}/api/v1/tokens?preset=apple-hig&amp;format=json') as resp:
    tokens = json.loads(resp.read().decode())
print(tokens['tokens']['light']['--accent'])</code></pre>
        <p><strong>Official CLI</strong> (see <a href="/cli">/cli</a> for full options)</p>
        <pre tabindex="0"><code>npx uimd-dev search "sf pro" --limit 3 --json
npx uimd-dev pack liquid-glass-control-layer,overshoot-toggle --export design</code></pre>
      </section>
      <section id="endpoints">
        <h2>API endpoints reference</h2>
        <p>Canonical paths live under <code>/api/v1/*</code>; unversioned <code>/api/*</code> aliases remain supported for backward compatibility.</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Method &amp; Path</th><th>operationId</th><th>Key Parameters</th><th>Responses</th></tr>
            </thead>
            <tbody>
              <tr><td><code>GET /api/v1/health</code></td><td><code>get_api_health</code></td><td>Optional <code>X-API-Version</code></td><td><code>200</code> JSON health &amp; counts</td></tr>
              <tr><td><code>GET /api/v1/search</code></td><td><code>search_ui_library</code></td><td><code>q</code> (max 120 chars), <code>type</code> (incl. <code>dictionary</code>), <code>platform</code>, <code>render</code>, <code>limit</code> (1–50), <code>format</code></td><td><code>200</code> JSON/MD, <code>400</code>/<code>429</code> Problem</td></tr>
              <tr><td><code>GET /api/v1/pack</code></td><td><code>build_prompt_pack</code></td><td><code>ids</code> (max 40 / 1600 chars), <code>export</code>, <code>name</code>, <code>platform</code>, <code>mode</code>, <code>accent</code> (hex), <code>format</code></td><td><code>200</code> MD/JSON, <code>400</code>/<code>404</code>/<code>429</code> Problem</td></tr>
              <tr><td><code>GET /api/v1/tokens</code></td><td><code>get_design_tokens</code></td><td><code>preset</code>, <code>format</code> (<code>css</code>/<code>tailwind</code>/<code>json</code>), <code>download</code></td><td><code>200</code> CSS/JSON, <code>400</code>/<code>429</code> Problem</td></tr>
              <tr><td><code>GET /api/v1/preview</code></td><td><code>get_website_preview</code></td><td><code>id</code> (required, from <code>/websites.json</code>)</td><td><code>200</code> Image/SVG, <code>400</code>/<code>404</code>/<code>429</code> Problem</td></tr>
              <tr><td><code>GET /api/v1/md</code></td><td><code>get_markdown_index</code></td><td>Optional <code>X-API-Version</code>, <code>Accept</code></td><td><code>200</code> <code>text/markdown</code></td></tr>
              <tr><td><code>GET /api/v1/og</code></td><td><code>get_opengraph_card</code></td><td>Optional <code>X-API-Version</code></td><td><code>200</code> 1200×630 PNG/SVG</td></tr>
            </tbody>
          </table>
        </div>
        <p>Bulk cached JSON feeds are also documented in <a href="/openapi.json">/openapi.json</a>: <code>/catalog.json</code> (${items.length} patterns), <code>/dictionary.json</code> (${dictionary.length} terms), <code>/sounds.json</code> (${sounds.length}), <code>/styles.json</code> (${styleKits.length} kits, ${fontPairings.length} fonts), <code>/foundations.json</code> (${foundations.length}), <code>/prompts.json</code> (${prompts.length}), <code>/websites.json</code> (${websites.length}), and <code>/ecosystem.json</code> (${ecosystem.length}).</p>
      </section>
      <section id="errors">
        <h2>Structured JSON error responses (RFC 9457)</h2>
        <p>Every API <code>4xx</code> and <code>5xx</code> failure — including unknown <code>/api/*</code> paths and unsupported HTTP methods — returns <code>Content-Type: application/problem+json; charset=utf-8</code> with deterministic error codes and remediation hints:</p>
        <pre tabindex="0"><code>{
  "type": "${SITE_URL}/developers#error-invalid_parameter",
  "title": "Invalid Query Parameter",
  "status": 400,
  "code": "invalid_parameter",
  "error": "invalid_parameter",
  "message": "Parameter \\"type\\" value \\"invalid\\" is not supported.",
  "detail": "Parameter \\"type\\" value \\"invalid\\" is not supported.",
  "resolution": "Pass one of: all, pattern, dictionary, sound, style, font, foundation, prompt, website, ecosystem.",
  "docs_url": "${SITE_URL}/developers#errors",
  "openapi_url": "${SITE_URL}/openapi.json"
}</code></pre>
        <dl class="err-list">
          <dt id="error-missing_parameter">missing_parameter (400)</dt>
          <dd>A required query parameter such as <code>id</code> on <code>/api/preview</code> was omitted.</dd>
          <dt id="error-invalid_parameter">invalid_parameter (400)</dt>
          <dd>A query parameter value is outside its allowed enum or integer range (<code>allowed</code> field lists valid values).</dd>
          <dt id="error-too_many_ids">too_many_ids (400)</dt>
          <dd><code>/api/pack</code> received more than 40 unique comma-separated IDs.</dd>
          <dt id="error-items_not_found">items_not_found (404)</dt>
          <dd>None of the IDs passed to <code>/api/pack</code> matched any item in the catalog.</dd>
          <dt id="error-website_not_found">website_not_found (404)</dt>
          <dd>The requested website <code>id</code> on <code>/api/preview</code> is not in the curated allowlist.</dd>
          <dt id="error-endpoint_not_found">endpoint_not_found (404)</dt>
          <dd>No endpoint exists at the requested <code>/api/*</code> path (<code>available_endpoints</code> lists valid routes).</dd>
          <dt id="error-method_not_allowed">method_not_allowed (405)</dt>
          <dd>An unsupported HTTP method was sent to a read-only API endpoint (<code>Allow: GET, HEAD, OPTIONS</code>).</dd>
          <dt id="error-rate_limit_exceeded">rate_limit_exceeded (429)</dt>
          <dd>More than 120 requests per 60 seconds were sent from the same IP. Wait for the duration in <code>Retry-After</code> before retrying.</dd>
          <dt id="error-internal_error">internal_error (500)</dt>
          <dd>An unexpected runtime failure occurred while loading static data or rendering output.</dd>
        </dl>
      </section>`,
  }),
);

// 10c. public/cli.html (Official CLI Documentation)
writeGenerated(
  path.join(publicDir, 'cli.html'),
  renderTrustPage({
    slug: 'cli',
    title: 'CLI',
    fullTitle: 'ui.md CLI (uimd) — Official Command-Line Tool',
    description: 'Official zero-dependency Node.js CLI for ui.md (uimd.dev). Search UI patterns, bundle DESIGN.md/CLAUDE.md/AGENTS.md prompt packs, export tokens, and inspect OpenAPI from your terminal.',
    heading: 'ui.md CLI',
    lead: 'A zero-dependency Node.js 18+ command-line tool (<code>uimd</code>) for querying patterns, generating self-contained agent specs, and exporting design tokens directly from your terminal or CI pipeline.',
    maxWidth: 820,
    extraStyles: devExtraStyles,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SoftwareApplication',
          name: 'ui.md CLI',
          alternateName: 'uimd',
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'macOS, Linux, Windows',
          softwareRequirements: 'Node.js 18+',
          url: `${SITE_URL}/cli`,
          codeRepository: REPO_URL,
          license: 'https://opensource.org/licenses/MIT',
          author: orgSchema,
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        },
      ],
    },
    sections: `      <section>
        <h2>Install and run immediately</h2>
        <p>The CLI ships in the official npm package <code>uimd-dev</code> and GitHub repository at <code>bin/uimd.mjs</code> (with <code>bin/agent-ui-library.mjs</code> as an alias) with zero runtime dependencies. Run it directly via <code>npx</code> or install globally to use the <code>uimd</code> command:</p>
        <pre tabindex="0"><code>npx uimd-dev --help
npm install -g uimd-dev
uimd health --json
uimd search "apple hig" --limit 5 --json</code></pre>
        <p>Or run straight from GitHub without npm:</p>
        <pre tabindex="0"><code>npx github:marcus-yap/agent-ui-library search "sf pro" --limit 3 --json</code></pre>
      </section>
      <section>
        <h2>Commands and flags</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Command</th><th>Description</th><th>Key Flags</th></tr>
            </thead>
            <tbody>
              <tr><td><code>health</code></td><td>Check API availability and live collection totals</td><td><code>--json</code></td></tr>
              <tr><td><code>search [query]</code></td><td>Search patterns, sounds, styles, fonts, HIGs, prompts, websites, and tools</td><td><code>--type</code>, <code>--platform</code>, <code>--render</code>, <code>--limit</code>, <code>--format</code>, <code>--json</code></td></tr>
              <tr><td><code>pack &lt;ids&gt;</code></td><td>Bundle up to 40 comma-separated IDs into one spec file</td><td><code>--export</code>, <code>--name</code>, <code>--platform</code>, <code>--mode</code>, <code>--accent</code>, <code>--format</code>, <code>--json</code></td></tr>
              <tr><td><code>tokens [preset]</code></td><td>Export <code>apple-hig</code>, <code>dark-ladder</code>, <code>motion</code>, or <code>all</code> tokens</td><td><code>--format css|tailwind|json</code>, <code>--json</code></td></tr>
              <tr><td><code>openapi</code></td><td>Print the live OpenAPI 3.1.0 specification</td><td><code>--base-url</code></td></tr>
            </tbody>
          </table>
        </div>
        <p>Global flags: <code>--base-url &lt;url&gt;</code> (or env var <code>UIMD_URL</code> / <code>AGENT_UI_LIBRARY_URL</code>), <code>--help</code> / <code>-h</code>, <code>--version</code> / <code>-v</code>.</p>
      </section>
      <section>
        <h2>Agent and scripting workflows</h2>
        <p>Generate a self-contained <code>AGENTS.md</code> or <code>DESIGN.md</code> straight into your repository:</p>
        <pre tabindex="0"><code>npx uimd-dev pack liquid-glass-control-layer,overshoot-toggle --export agents --name "My App" &gt; AGENTS.md
npx uimd-dev tokens all --format tailwind &gt; src/tokens.css</code></pre>
        <p>Pipe structured JSON into <code>jq</code> or coding-agent scripts:</p>
        <pre tabindex="0"><code>npx uimd-dev search "micro-click" --type sound --json | jq '.results[0].id'</code></pre>
      </section>
      <section>
        <h2>Exit codes and structured errors</h2>
        <ul>
          <li><code>0</code> — Request succeeded and output was written to <code>stdout</code>.</li>
          <li><code>1</code> — API or network error. When <code>--json</code> is set, the raw RFC 9457 <code>application/problem+json</code> payload is written to <code>stderr</code>.</li>
          <li><code>2</code> — Invalid subcommand or missing required positional argument.</li>
        </ul>
        <p>Return to the <a href="/developers">Developer Portal</a>, inspect <a href="/openapi.json">/openapi.json</a>, or browse the <a href="${REPO_URL}" target="_blank" rel="noreferrer">GitHub repository</a>.</p>
      </section>`,
  }),
);

// 10b. public/404.html (Vercel serves it with a 404 status for unknown paths)
writeGenerated(
  path.join(publicDir, '404.html'),
  renderTrustPage({
    slug: '404',
    title: 'Page not found',
    description: 'This page does not exist on ui.md.',
    heading: 'Page not found',
    lead: 'No page exists at this address. Check the link, or start from one of these pages.',
    indexed: false,
    jsonLd: { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Page not found' },
    sections: `      <section>
        <h2>Go to</h2>
        <ul>
          <li><a href="/">Pattern library</a>: ${items.length} live UI patterns</li>
          <li><a href="/?tab=dictionary">Dictionary</a>: exact words for vague design requests</li>
          <li><a href="/?tab=guidelines">Guidelines</a>: platform rules and accessibility</li>
          <li><a href="/developers">Developers</a>: API reference and sandbox</li>
        </ul>
        <p>If a link on this site brought you here, <a href="${ISSUES_URL}" target="_blank" rel="noreferrer">report it on GitHub</a>.</p>
      </section>`,
  }),
);

// 11. Auto-sync README.md, AGENTS.md, and index.html counts from live source datasets
syncMarkedBlock(
  'README.md',
  'WHATS_INSIDE',
  [
    `- **${items.length} live UI patterns** (${cssCount} CSS/DOM + ${canvasItems.length} \`<canvas>\` islands) across Web, Mobile (iOS & Android), and Desktop (macOS & Windows), each with timing specs, accessibility notes, Do/Avoid rules, and code snippets.`,
    `- **${dictionary.length} interactive UI/UX dictionary terms** translating vague prompts (like *"make it pop"*) into precise visual Bad/Good toggles and copy-ready agent specs.`,
    `- **${sounds.length} procedural Web Audio UI sounds** — micro-clicks, pops, ticks, chimes, and audio anti-patterns synthesized live in the browser with haptic pairing guidance.`,
    `- **${styleKits.length} brand style kits** with distinct visual scenes and OKLCH palette ladders, **${fontPairings.length} font pairings** (including 4 Apple SF / SwiftUI pairings), and **${layoutBlueprints.length} layout blueprints**.`,
    `- **${foundations.length} Guidelines & HIG chapters** covering Apple HIG & Liquid Glass, Material Design 3 Expressive, Microsoft Fluent 2, Vercel Web Interface Guidelines, Emil Kowalski's motion laws, OKLCH dark-mode luminance ladders, typography math, WCAG 2.2 AA, Gestalt principles, and the production CSS baseline.`,
    `- **${prompts.length} self-contained frontend & design prompts** that copy cleanly with zero broken local file paths (ASD-STE100 plain technical English, DESIGN.md brief gate, 3-step unslop workflow, modern CSS audit, and HIG/WCAG/Vercel reviews).`,
    `- **${websites.length} curated exemplar websites** with structured craft tear-downs, clickable notable pattern tags, and original style prompts.`,
    `- **${ecosystem.length} ecosystem resources** covering copy-paste component libraries, agent skills, motion guides, platform HIGs, and inspiration archives.`,
  ].join('\n'),
);

syncMarkedBlock(
  'AGENTS.md',
  'CANVAS_ISLANDS',
  `2. **Targeted \`<canvas>\` islands (${canvasItems.length} demos):** Only for pixel/particle/mesh/curve effects DOM handles poorly (${canvasItems.map((i) => `\`${i.id}\``).join(', ')}).`,
);

syncMarkedBlock(
  'AGENTS.md',
  'VERIFY_TOTALS',
  `- \`npm run verify:catalog\` — verifies 1-to-1 match for all ${items.length} patterns, ${dictionary.length} dictionary terms, ${sounds.length} sounds, ${styleKits.length} style kits, ${fontPairings.length} fonts, ${layoutBlueprints.length} blueprints, ${foundations.length} guidelines, ${prompts.length} self-contained prompts, ${websites.length} websites, and ${ecosystem.length} ecosystem resources.`,
);

const rootFallbackHtml = `      <main style="max-width: 760px; margin: 48px auto; padding: 0 24px; font-family: -apple-system, BlinkMacSystemFont, sans-serif; color: #1d1d1f; line-height: 1.55;">
        <h1>ui.md — UI patterns, Apple HIG, sound, and anti-slop API</h1>
        <p>Cross-platform interactive UI craft showcase at uimd.dev, curated by Marcus for humans and AI coding agents. Contains ${items.length} live UI patterns across Web, Mobile, and Desktop, ${dictionary.length} UI/UX dictionary terms, ${sounds.length} procedural Web Audio UI sounds, ${styleKits.length} brand style kits, ${fontPairings.length} font pairings, ${layoutBlueprints.length} layout blueprints, ${foundations.length} Guidelines and Human Interface Guidelines chapters, ${prompts.length} self-contained copy-ready AI coding agent prompts, ${websites.length} curated exemplar websites, and ${ecosystem.length} ecosystem tools.</p>
        <h2>Live UI Pattern Catalog (${items.length} Patterns)</h2>
        <p>Explore tactile micro-interactions, spatial transitions, perceived-performance loaders, keyboard navigation ergonomics, typography and form polish, native iOS/Android mobile gestures, macOS/Windows desktop patterns, and ${antiPatternCount} side-by-side anti-slop UI comparisons. Every pattern includes timing specifications, accessibility notes, Do/Avoid rules, and CSS snippets.</p>
        <h2>Foundations and Human Interface Guidelines (${foundations.length} Chapters)</h2>
        <p>Structured reference rules covering Apple HIG and Liquid Glass, Material Design 3 Expressive, Fluent 2, Vercel Web Interface Guidelines, Emil Kowalski motion laws, OKLCH dark-mode luminance ladders, typography math, WCAG 2.2 AA contrast, Gestalt layout principles, and the production CSS baseline.</p>
        <h2>Self-Contained Agent Prompts and Great Websites</h2>
        <p>Every prompt copies completely self-contained with zero broken local file paths, including ASD-STE100 plain technical English, DESIGN.md brief gate, the 3-step unslop audit, modern CSS audits, and WCAG/HIG reviews. Browse ${websites.length} real exemplar websites with structured craft tear-downs, clickable notable pattern tags, and original style prompts.</p>
        <h2>Live Agent APIs and Machine-Readable Indexes</h2>
        <ul>
          <li><a href="/developers">/developers</a> — ui.md API Documentation &amp; Developer Portal (auth model, quickstarts, RFC 9457 errors, live sandbox)</li>
          <li><a href="/cli">/cli</a> — ui.md CLI (<code>uimd</code> zero-dependency Node.js tool for search, prompt packs, and design tokens)</li>
          <li><a href="/openapi.json">/openapi.json</a> — OpenAPI 3.1.0 specification with ${Object.keys(openApiSpec.paths).length} typed operations for LLM function calling</li>
          <li><a href="/.well-known/api-catalog">/.well-known/api-catalog</a> — RFC 9727 API Catalog linkset</li>
          <li><a href="/api/v1/health">/api/v1/health</a> — Service status, API version, rate limits, and live catalog totals</li>
          <li><a href="/llms.txt">/llms.txt</a> — Compact llmstxt.org Markdown index</li>
          <li><a href="/llms-full.txt">/llms-full.txt</a> — Complete single-file reference</li>
          <li><a href="/api/v1/search?q=glass&amp;format=md">/api/v1/search</a> — Search patterns, dictionary terms, HIGs, prompts, websites, and tools (JSON or Markdown)</li>
          <li><a href="/api/v1/pack?ids=liquid-glass-control-layer,overshoot-toggle">/api/v1/pack</a> — Shareable Markdown/JSON prompt pack builder</li>
          <li><a href="/api/v1/tokens?preset=apple-hig">/api/v1/tokens</a> — Downloadable Apple HIG, dark ladder, and motion CSS/Tailwind token presets</li>
          <li><a href="/catalog.json">/catalog.json</a> — ${items.length} UI patterns JSON</li>
          <li><a href="/dictionary.json">/dictionary.json</a> — ${dictionary.length} UI/UX dictionary terms JSON</li>
          <li><a href="/foundations.json">/foundations.json</a> — ${foundations.length} Foundations &amp; HIG chapters JSON</li>
          <li><a href="/prompts.json">/prompts.json</a> — ${prompts.length} self-contained agent prompts JSON</li>
          <li><a href="/websites.json">/websites.json</a> — ${websites.length} curated exemplar websites JSON</li>
          <li><a href="/sounds.json">/sounds.json</a> — ${sounds.length} Web Audio UI sound engineering recipes JSON</li>
          <li><a href="/styles.json">/styles.json</a> — ${styleKits.length} brand style kits, ${fontPairings.length} font pairings, and ${layoutBlueprints.length} layout blueprints JSON</li>
          <li><a href="/ecosystem.json">/ecosystem.json</a> — ${ecosystem.length} ecosystem resources JSON</li>
          <li><a href="https://github.com/marcus-yap">GitHub Organization (marcus-yap)</a> &amp; <a href="https://github.com/marcus-yap/agent-ui-library">Source Repository</a></li>
        </ul>
        <h2>About, Contact, and Privacy</h2>
        <nav aria-label="Site information">
          <ul>
            <li><a href="/developers">Developer Portal</a> — ui.md API reference and sandbox</li>
            <li><a href="/cli">CLI Tool</a> — <code>uimd</code> command-line usage for coding agents</li>
            <li><a href="/about">About ui.md</a> — Mission, methodology, open-source MIT maintenance, and catalog totals</li>
            <li><a href="/contact">Contact</a> — GitHub Issues, private security reports, and removal requests</li>
            <li><a href="/privacy">Privacy Policy</a> — Zero tracking cookies, cookieless aggregate Vercel Web Analytics, local preferences only</li>
          </ul>
        </nav>
      </main>`;

syncMarkedBlock('index.html', 'ROOT_FALLBACK', rootFallbackHtml);

// Small generated modules, so the site header and API do not load full datasets for a number.
writeGenerated(
  path.join(rootDir, 'src', 'data', 'counts.ts'),
  `// Generated by scripts/generate-agent-docs.mjs. Do not edit.
export const LIBRARY_COUNTS = {
  patterns: ${items.length},
  dictionary: ${dictionary.length},
  sounds: ${sounds.length},
  styleKits: ${styleKits.length},
  foundations: ${foundations.length},
  prompts: ${prompts.length},
  websites: ${websites.length},
  ecosystem: ${ecosystem.length},
} as const;
`,
);
writeGenerated(
  path.join(rootDir, 'api', '_version.ts'),
  `// Generated by scripts/generate-agent-docs.mjs from package.json. Do not edit.
export const APP_VERSION = '${APP_VERSION}';
`,
);

// Mirror root docs only after their counts are synced, so one run is always enough.
for (const docFile of ['AGENTS.md', 'CLAUDE.md', 'ECOSYSTEM.md']) {
  copyToPublic(docFile);
}

// Also keep index.html meta/OG/Twitter/JSON-LD descriptions synced
const indexPath = path.join(rootDir, 'index.html');
let indexSrc = fs.readFileSync(indexPath, 'utf8');
const fullSummaryDesc = `ui.md (uimd.dev), curated by Marcus — ${items.length} interactive UI patterns, ${dictionary.length} UI/UX dictionary terms, ${sounds.length} procedural Web Audio UI sounds, ${styleKits.length} brand style kits, ${fontPairings.length} font pairings, ${layoutBlueprints.length} layout blueprints, ${foundations.length} Guidelines & HIG chapters, ${prompts.length} self-contained prompts, ${websites.length} exemplar websites, and ${ecosystem.length} ecosystem tools.`;
const ogSummaryDesc = `${items.length} live UI patterns, ${dictionary.length} UI/UX dictionary terms, ${sounds.length} Web Audio sound recipes, ${styleKits.length} brand style kits, ${fontPairings.length} font pairings, ${foundations.length} HIG chapters, ${prompts.length} self-contained prompts, ${websites.length} exemplar websites, and live search/pack/token APIs.`;
const twSummaryDesc = `${items.length} live UI patterns, ${sounds.length} UI sound recipes, ${styleKits.length} style kits, ${fontPairings.length} font pairings, ${foundations.length} HIG chapters, ${prompts.length} self-contained prompts, and ${websites.length} exemplar websites.`;
const datasetDesc = `Machine-readable catalog of ${items.length} cross-platform UI patterns, ${dictionary.length} UI/UX dictionary terms, ${sounds.length} procedural Web Audio UI sounds, ${styleKits.length} brand style kits, ${fontPairings.length} font pairings, ${layoutBlueprints.length} layout blueprints, ${foundations.length} Guidelines & HIG chapters, ${prompts.length} self-contained AI coding agent prompts, ${websites.length} exemplar websites, and ${ecosystem.length} ecosystem resources.`;
indexSrc = indexSrc
  .replace(/("softwareVersion":\s*")[^"]*(")/, `$1${APP_VERSION}$2`)
  .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/i, `$1${escapeAttr(fullSummaryDesc)}$2`)
  .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/i, `$1${escapeAttr(ogSummaryDesc)}$2`)
  .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/i, `$1${escapeAttr(twSummaryDesc)}$2`)
  .replace(/("description":\s*")Machine-readable catalog of [^"]*(")/, `$1${datasetDesc}$2`);
writeGenerated(indexPath, indexSrc);

// 12. public/sitemap.xml (HTML pages listed first for crawler sampling). Runs last: lastmod advances only when other output changed.
const sitemapPath = path.join(publicDir, 'sitemap.xml');
const previousLastmod = fs.existsSync(sitemapPath)
  ? fs.readFileSync(sitemapPath, 'utf8').match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]
  : undefined;
const lastmod = outputChanged || !previousLastmod ? new Date().toISOString().slice(0, 10) : previousLastmod;
const sitemapUrls = [
  `${SITE_URL}/`,
  `${SITE_URL}/developers`,
  `${SITE_URL}/cli`,
  `${SITE_URL}/about`,
  `${SITE_URL}/contact`,
  `${SITE_URL}/privacy`,
  `${SITE_URL}/?tab=dictionary`,
  `${SITE_URL}/?tab=sound`,
  `${SITE_URL}/?tab=styles`,
  `${SITE_URL}/?tab=guidelines`,
  `${SITE_URL}/?tab=prompts`,
  `${SITE_URL}/?tab=explore`,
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
    (u) => `  <url><loc>${escapeXml(u)}</loc><lastmod>${lastmod}</lastmod></url>`,
  ),
  '</urlset>',
  '',
].join('\n');
writeGenerated(sitemapPath, sitemapXml);

console.log(
  `Generated catalog.json (${items.length}), dictionary.json (${dictionary.length}), foundations.json (${foundations.length}), prompts.json (${prompts.length}), websites.json (${websites.length}), ecosystem.json (${ecosystem.length}), openapi.json (${Object.keys(openApiSpec.paths).length} paths), .well-known/api-catalog, llms.txt, llms-full.txt, developers/cli/about/contact/privacy HTML pages, public/ mirrors, robots.txt, sitemap.xml, and .well-known/agent-skills/index.json for ${SITE_URL}.`,
);
