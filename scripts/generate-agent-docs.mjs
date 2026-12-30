import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

async function loadCategories() {
  const raw = fs.readFileSync(path.join(rootDir, 'src', 'data', 'categories.ts'), 'utf8');
  const tmp = path.join(rootDir, '.tmp-gen-cats.mjs');
  const js = raw
    .replace(/import\s+type\s+\{[^}]+\}\s+from\s+'[^']+';\s*/g, '')
    .replace(/:\s*CategoryMeta\[\]/g, '')
    .replace(/\s+as\s+Record<[\s\S]*?>;/g, ';');
  fs.writeFileSync(tmp, js, 'utf8');
  try {
    const mod = await import(`file://${tmp.replace(/\\/g, '/')}`);
    return mod.CATEGORIES;
  } finally {
    fs.rmSync(tmp, { force: true });
  }
}

async function loadItems() {
  const itemDir = path.join(rootDir, 'src', 'data', 'items');
  const files = [
    'microInteractions.ts',
    'spatialMotion.ts',
    'loadingFeedback.ts',
    'navigationErgonomics.ts',
    'typographyForms.ts',
    'antiPatterns.ts',
  ];
  const all = [];
  for (const file of files) {
    const content = fs.readFileSync(path.join(itemDir, file), 'utf8');
    const tmp = path.join(rootDir, `.tmp-gen-${file.replace('.ts', '.mjs')}`);
    const js = content
      .replace(/import\s+type\s+\{[^}]+\}\s+from\s+'[^']+';\s*/g, '')
      .replace(/:\s*CatalogItem\[\]/g, '');
    fs.writeFileSync(tmp, js, 'utf8');
    try {
      const mod = await import(`file://${tmp.replace(/\\/g, '/')}`);
      const list = Object.values(mod)[0];
      if (Array.isArray(list)) all.push(...list);
    } finally {
      fs.rmSync(tmp, { force: true });
    }
  }
  return all;
}

const categories = await loadCategories();
const items = await loadItems();

// 1. Write catalog.json
const catalogJson = {
  name: 'agent-ui-library',
  version: '1.0.0',
  description: 'Interactive UI craft, micro-interactions, product polish, and anti-slop library built for humans and AI coding agents.',
  homepage: 'https://marcus-yap.github.io/agent-ui-library/',
  repository: 'https://github.com/marcus-yap/agent-ui-library',
  totalPatterns: items.length,
  categories,
  items,
};
fs.writeFileSync(path.join(rootDir, 'catalog.json'), JSON.stringify(catalogJson, null, 2) + '\n', 'utf8');

// 2. Write llms.txt (compact index)
const llmsLines = [
  '# Agent UI Library',
  '',
  '> Interactive UI craft, micro-interactions, product polish, and anti-slop reference library for humans and AI coding agents.',
  '',
  `- Live Showcase: https://marcus-yap.github.io/agent-ui-library/`,
  `- Repository: https://github.com/marcus-yap/agent-ui-library`,
  `- Total Patterns: ${items.length}`,
  `- Machine-Readable Index: [catalog.json](catalog.json)`,
  `- Full Prompt & Code Reference: [llms-full.txt](llms-full.txt)`,
  '',
  '## Skills',
  '- [ui-craft-motion](skills/ui-craft-motion/SKILL.md): Transitions, easing, springs, micro-interactions, and spatial motion.',
  '- [ui-product-polish](skills/ui-product-polish/SKILL.md): Perceived performance, keyboard ergonomics, typography, forms, and surface details.',
  '- [ui-unslop](skills/ui-unslop/SKILL.md): 25 AI design slop anti-patterns, 3-step unslop workflow, and ASD-STE100 copy rules.',
  '',
];

for (const cat of categories) {
  const catItems = items.filter((i) => i.category === cat.id);
  llmsLines.push(`## ${cat.title} (${catItems.length})`);
  for (const item of catItems) {
    llmsLines.push(`- **${item.title}** (\`${item.id}\`, ${item.renderMode}): ${item.summary}`);
  }
  llmsLines.push('');
}

fs.writeFileSync(path.join(rootDir, 'llms.txt'), llmsLines.join('\n'), 'utf8');

// 3. Write llms-full.txt (complete prompt + code specs)
const fullLines = [
  '# Agent UI Library — Full Reference',
  '',
  `Total patterns: ${items.length}`,
  'All descriptions follow ASD-STE100 Simplified Technical English.',
  '',
];

for (const cat of categories) {
  const catItems = items.filter((i) => i.category === cat.id);
  fullLines.push(`## ${cat.title}`, '');
  for (const item of catItems) {
    fullLines.push(`### ${item.title} (\`${item.id}\`)`);
    fullLines.push(`- Render: ${item.renderMode} | Origin: ${item.origin} | Spec: ${item.timingSpec}`);
    fullLines.push(`- Summary: ${item.summary}`);
    fullLines.push(`- Use when: ${item.whenToUse}`);
    fullLines.push(`- Prompt: ${item.prompt}`);
    fullLines.push(`- Do: ${item.dos.join(' ')}`);
    fullLines.push(`- Avoid: ${item.donts.join(' ')}`);
    if (item.source) {
      fullLines.push(`- Source: ${item.source.creator} (${item.source.label}) — ${item.source.url}`);
    }
    fullLines.push('```css');
    fullLines.push(item.codeSnippet);
    fullLines.push('```', '');
  }
}

fs.writeFileSync(path.join(rootDir, 'llms-full.txt'), fullLines.join('\n'), 'utf8');
console.log(`Generated catalog.json, llms.txt, and llms-full.txt (${items.length} patterns).`);
