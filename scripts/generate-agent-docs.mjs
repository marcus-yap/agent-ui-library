import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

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

const catMod = await importStripped('src/data/categories.ts', [
  [/:\s*CategoryMeta\[\]/g, ''],
  [/:\s*\{[^}]+\}\[\]/g, ''],
  [/\s+as\s+Record<[\s\S]*?>;/g, ';'],
]);
const categories = catMod.CATEGORIES;
const promptCategories = catMod.PROMPT_CATEGORIES;
const ecosystemCategories = catMod.ECOSYSTEM_CATEGORIES;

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

// 1. catalog.json
fs.writeFileSync(
  path.join(rootDir, 'catalog.json'),
  JSON.stringify(
    {
      name: 'agent-ui-library',
      version: '3.0.0',
      description: 'Cross-platform interactive UI craft, Foundations & HIGs, prompts, ecosystem directory, and anti-slop library for humans and AI coding agents.',
      homepage: 'https://marcus-yap.github.io/agent-ui-library/',
      repository: 'https://github.com/marcus-yap/agent-ui-library',
      totalPatterns: items.length,
      categories,
      items,
    },
    null,
    2,
  ) + '\n',
  'utf8',
);

// 2. foundations.json
fs.writeFileSync(
  path.join(rootDir, 'foundations.json'),
  JSON.stringify(
    {
      name: 'agent-ui-library-foundations',
      version: '3.0.0',
      totalChapters: foundations.length,
      chapters: foundations,
    },
    null,
    2,
  ) + '\n',
  'utf8',
);

// 3. prompts.json
fs.writeFileSync(
  path.join(rootDir, 'prompts.json'),
  JSON.stringify(
    {
      name: 'agent-ui-library-prompts',
      version: '3.0.0',
      totalPrompts: prompts.length,
      categories: promptCategories,
      prompts,
    },
    null,
    2,
  ) + '\n',
  'utf8',
);

// 4. ecosystem.json
fs.writeFileSync(
  path.join(rootDir, 'ecosystem.json'),
  JSON.stringify(
    {
      name: 'agent-ui-library-ecosystem',
      version: '3.0.0',
      totalResources: ecosystem.length,
      categories: ecosystemCategories,
      resources: ecosystem,
    },
    null,
    2,
  ) + '\n',
  'utf8',
);

// 5. llms.txt (compact cross-agent index)
const llmsLines = [
  '# Agent UI Library (v3)',
  '',
  '> Cross-platform UI craft, Foundations & HIGs (Apple Liquid Glass, Material 3, Fluent 2, WCAG 2.2, OKLCH, Gestalt), mobile/desktop patterns, AI coding agent prompts, ecosystem directory, and anti-slop reference.',
  '',
  '- Live Showcase: https://marcus-yap.github.io/agent-ui-library/',
  '- Repository: https://github.com/marcus-yap/agent-ui-library',
  `- Totals: ${items.length} patterns | ${foundations.length} foundation chapters | ${prompts.length} prompts | ${ecosystem.length} ecosystem resources`,
  '- Machine-Readable Indexes: [catalog.json](catalog.json) | [foundations.json](foundations.json) | [prompts.json](prompts.json) | [ecosystem.json](ecosystem.json)',
  '- Verbose Single-File Reference: [llms-full.txt](llms-full.txt)',
  '- Ecosystem Guide: [ECOSYSTEM.md](ECOSYSTEM.md)',
  '',
  '## Skills',
  '- [ui-design-foundations](skills/ui-design-foundations/SKILL.md): Apple HIG/Liquid Glass, Material 3 Expressive, Fluent 2, Vercel Guidelines, Emil Kowalski laws, OKLCH dark mode, typography math, WCAG 2.2 AA, and Gestalt.',
  '- [ui-craft-motion](skills/ui-craft-motion/SKILL.md): Web micro-interactions, easing curves, springs, and spatial motion.',
  '- [ui-mobile-desktop](skills/ui-mobile-desktop/SKILL.md): iOS, Android, macOS, and Windows native-feel patterns.',
  '- [ui-product-polish](skills/ui-product-polish/SKILL.md): Perceived performance, keyboard ergonomics, typography, forms, and surface craft.',
  '- [ui-unslop](skills/ui-unslop/SKILL.md): 27 AI design slop anti-patterns, DESIGN.md gate, 3-step unslop workflow, and ASD-STE100 copy.',
  '- [agent-prompts](skills/agent-prompts/SKILL.md): 24 proven prompts including ASD-STE100, "100x, Prove It" vs Root Bug First, Boris Cherny rewrite, and HIG/WCAG/Vercel audits.',
  '',
  `## Design Foundations & HIGs (${foundations.length})`,
  ...foundations.map((f) => `- **${f.title}** (\`${f.id}\`, ${f.platforms.join('/')}): ${f.summary}`),
  '',
];

for (const cat of categories) {
  const catItems = items.filter((i) => i.category === cat.id);
  llmsLines.push(`## ${cat.title} (${catItems.length})`);
  for (const item of catItems) {
    llmsLines.push(`- **${item.title}** (\`${item.id}\`, ${item.platforms.join('/')}, ${item.renderMode}): ${item.summary}`);
  }
  llmsLines.push('');
}

llmsLines.push(`## Prompt Library (${prompts.length})`);
for (const p of prompts) {
  llmsLines.push(`- **${p.title}** (\`${p.id}\`): ${p.summary}`);
}
llmsLines.push('');
fs.writeFileSync(path.join(rootDir, 'llms.txt'), llmsLines.join('\n'), 'utf8');

// 6. llms-full.txt (complete verbose reference)
const fullLines = [
  '# Agent UI Library v3 — Full Verbose Reference',
  '',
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
    if (item.source) fullLines.push(`- Source: ${item.source.creator} (${item.source.label}) — ${item.source.url}`);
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

fullLines.push('## Ecosystem & Inspiration Directory', '');
for (const r of ecosystem) {
  fullLines.push(`- **${r.name}** (${r.category}, ${r.platforms.join('/')}, ${r.pricing}): ${r.summary} Best for: ${r.bestFor} Agent usage: ${r.agentUsage} Ref: ${r.url}`);
}
fullLines.push('');

fs.writeFileSync(path.join(rootDir, 'llms-full.txt'), fullLines.join('\n'), 'utf8');
console.log(`Generated catalog.json (${items.length}), foundations.json (${foundations.length}), prompts.json (${prompts.length}), ecosystem.json (${ecosystem.length}), llms.txt, and llms-full.txt.`);
