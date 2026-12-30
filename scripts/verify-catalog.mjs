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
  const tmp = path.join(rootDir, `.tmp-verify-${path.basename(relPath).replace(/\.ts$/, '')}.mjs`);
  fs.writeFileSync(tmp, js, 'utf8');
  try {
    return await import(`file://${tmp.replace(/\\/g, '/')}`);
  } finally {
    fs.rmSync(tmp, { force: true });
  }
}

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

const items = [];
for (const file of itemFiles) {
  const mod = await importStripped(`src/data/items/${file}`, [[/:\s*CatalogItem\[\]/g, '']]);
  const list = Object.values(mod)[0];
  if (Array.isArray(list)) items.push(...list);
}

const demoFiles = [
  'microInteractions.tsx',
  'spatialMotion.tsx',
  'loadingFeedback.tsx',
  'navigationErgonomics.tsx',
  'typographyForms.tsx',
  'mobilePatterns.tsx',
  'desktopPatterns.tsx',
  'antiPatterns.tsx',
];

const registryIds = new Set();
for (const file of demoFiles) {
  const content = fs.readFileSync(path.join(rootDir, 'src', 'demos', file), 'utf8');
  const exportMatch = content.match(/export const \w+_DEMOS\s*=\s*\{([\s\S]*?)\};/);
  if (!exportMatch) throw new Error(`Missing *_DEMOS export in src/demos/${file}`);
  for (const line of exportMatch[1].split('\n')) {
    const quoted = line.match(/^\s*'([^']+)'\s*:/);
    const bare = line.match(/^\s*([a-zA-Z0-9_]+)\s*:/);
    if (quoted) registryIds.add(quoted[1]);
    else if (bare) registryIds.add(bare[1]);
  }
}

const foundMod = await importStripped('src/data/foundations.ts', [[/:\s*FoundationChapter\[\]/g, '']]);
const foundations = foundMod.FOUNDATION_CHAPTERS ?? [];

const promptMod = await importStripped('src/data/prompts.ts', [[/:\s*PromptEntry\[\]/g, '']]);
const prompts = promptMod.PROMPT_LIBRARY ?? [];

const ecoMod = await importStripped('src/data/ecosystem.ts', [[/:\s*EcosystemResource\[\]/g, '']]);
const ecosystem = ecoMod.ECOSYSTEM_RESOURCES ?? [];

const errors = [];
const seenItems = new Set();
for (const item of items) {
  if (seenItems.has(item.id)) errors.push(`Duplicate catalog id: ${item.id}`);
  seenItems.add(item.id);
  for (const field of ['id', 'title', 'category', 'renderMode', 'origin', 'summary', 'whenToUse', 'prompt', 'timingSpec', 'interactionHint', 'codeSnippet']) {
    if (!item[field] || String(item[field]).trim() === '') errors.push(`Missing "${field}" on ${item.id}`);
  }
  if (!Array.isArray(item.dos) || item.dos.length === 0) errors.push(`Empty dos on ${item.id}`);
  if (!Array.isArray(item.donts) || item.donts.length === 0) errors.push(`Empty donts on ${item.id}`);
  if (!registryIds.has(item.id)) errors.push(`Catalog item "${item.id}" missing from DEMO_REGISTRY`);
}
for (const id of registryIds) {
  if (!seenItems.has(id)) errors.push(`DEMO_REGISTRY entry "${id}" missing from catalog`);
}

const seenFoundations = new Set();
for (const f of foundations) {
  if (seenFoundations.has(f.id)) errors.push(`Duplicate foundation id: ${f.id}`);
  seenFoundations.add(f.id);
  for (const field of ['id', 'title', 'shortTitle', 'category', 'authority', 'summary', 'whenToApply', 'agentRules', 'sourceUrl', 'sourceLabel']) {
    if (!f[field] || String(f[field]).trim() === '') errors.push(`Missing "${field}" on foundation ${f.id}`);
  }
  if (!Array.isArray(f.metrics) || f.metrics.length === 0) errors.push(`Empty metrics on foundation ${f.id}`);
  if (!Array.isArray(f.rules) || f.rules.length === 0) errors.push(`Empty rules on foundation ${f.id}`);
  if (!Array.isArray(f.pitfalls) || f.pitfalls.length === 0) errors.push(`Empty pitfalls on foundation ${f.id}`);
}

const seenPrompts = new Set();
for (const p of prompts) {
  if (seenPrompts.has(p.id)) errors.push(`Duplicate prompt id: ${p.id}`);
  seenPrompts.add(p.id);
  for (const field of ['id', 'title', 'category', 'origin', 'summary', 'whenToUse', 'prompt', 'whyItWorks']) {
    if (!p[field] || String(p[field]).trim() === '') errors.push(`Missing "${field}" on prompt ${p.id}`);
  }
  if (!Array.isArray(p.pitfalls) || p.pitfalls.length === 0) errors.push(`Empty pitfalls on prompt ${p.id}`);
}

const seenEco = new Set();
for (const e of ecosystem) {
  if (seenEco.has(e.id)) errors.push(`Duplicate ecosystem id: ${e.id}`);
  seenEco.add(e.id);
  for (const field of ['id', 'name', 'category', 'summary', 'bestFor', 'agentUsage', 'installOrRef', 'url']) {
    if (!e[field] || String(e[field]).trim() === '') errors.push(`Missing "${field}" on ecosystem ${e.id}`);
  }
}

if (errors.length > 0) {
  console.error('Verification FAILED:');
  for (const err of errors) console.error(' - ' + err);
  process.exit(1);
}

const canvasCount = items.filter((i) => i.renderMode === 'canvas').length;
const tiktokCount = items.filter((i) => i.origin === 'tiktok').length;
console.log(
  `Verification PASSED: ${items.length}/${registryIds.size} patterns matched 1-to-1 (${tiktokCount} from TikTok, ${canvasCount} canvas), ${foundations.length} foundations, ${prompts.length} prompts, ${ecosystem.length} ecosystem resources.`,
);
