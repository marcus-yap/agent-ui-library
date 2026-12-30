import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

async function loadCatalog() {
  // Dynamically load TS item files via regex extraction so script runs with zero extra deps in Node 22
  const itemDir = path.join(rootDir, 'src', 'data', 'items');
  const files = [
    'microInteractions.ts',
    'spatialMotion.ts',
    'loadingFeedback.ts',
    'navigationErgonomics.ts',
    'typographyForms.ts',
    'antiPatterns.ts',
  ];
  const ids = [];
  const items = [];

  for (const file of files) {
    const content = fs.readFileSync(path.join(itemDir, file), 'utf8');
    // Evaluate clean data exports by stripping TypeScript annotations with a small Node transform
    const modulePath = path.join(rootDir, '.tmp-verify-' + file.replace('.ts', '.mjs'));
    const js = content
      .replace(/import\s+type\s+\{[^}]+\}\s+from\s+'[^']+';\s*/g, '')
      .replace(/:\s*CatalogItem\[\]/g, '');
    fs.writeFileSync(modulePath, js, 'utf8');
    try {
      const mod = await import(`file://${modulePath.replace(/\\/g, '/')}`);
      const list = Object.values(mod)[0];
      if (Array.isArray(list)) {
        for (const item of list) {
          items.push(item);
          ids.push(item.id);
        }
      }
    } finally {
      fs.rmSync(modulePath, { force: true });
    }
  }
  return { items, ids };
}

function loadRegistryIds() {
  const demoFiles = [
    'microInteractions.tsx',
    'spatialMotion.tsx',
    'loadingFeedback.tsx',
    'navigationErgonomics.tsx',
    'typographyForms.tsx',
    'antiPatterns.tsx',
  ];
  const ids = new Set();
  for (const file of demoFiles) {
    const content = fs.readFileSync(path.join(rootDir, 'src', 'demos', file), 'utf8');
    const exportMatch = content.match(/export const \w+_DEMOS\s*=\s*\{([\s\S]*?)\};/);
    if (!exportMatch) {
      throw new Error(`Missing *_DEMOS export in src/demos/${file}`);
    }
    const block = exportMatch[1];
    for (const line of block.split('\n')) {
      const quoted = line.match(/^\s*'([^']+)'\s*:/);
      const bare = line.match(/^\s*([a-zA-Z0-9_]+)\s*:/);
      if (quoted) ids.add(quoted[1]);
      else if (bare) ids.add(bare[1]);
    }
  }
  return ids;
}

const { items, ids } = await loadCatalog();
const registryIds = loadRegistryIds();
const errors = [];

const seen = new Set();
for (const item of items) {
  if (seen.has(item.id)) errors.push(`Duplicate catalog id: ${item.id}`);
  seen.add(item.id);

  for (const field of ['id', 'title', 'category', 'renderMode', 'origin', 'summary', 'whenToUse', 'prompt', 'timingSpec', 'interactionHint', 'codeSnippet']) {
    if (!item[field] || String(item[field]).trim() === '') {
      errors.push(`Missing field "${field}" on ${item.id}`);
    }
  }
  if (!Array.isArray(item.dos) || item.dos.length === 0) errors.push(`Empty dos on ${item.id}`);
  if (!Array.isArray(item.donts) || item.donts.length === 0) errors.push(`Empty donts on ${item.id}`);
  if (!registryIds.has(item.id)) errors.push(`Catalog item "${item.id}" missing from DEMO_REGISTRY`);
}

for (const id of registryIds) {
  if (!seen.has(id)) errors.push(`DEMO_REGISTRY entry "${id}" missing from catalog`);
}

if (errors.length > 0) {
  console.error('Catalog verification FAILED:');
  for (const err of errors) console.error(' - ' + err);
  process.exit(1);
}

const canvasCount = items.filter((i) => i.renderMode === 'canvas').length;
const tiktokCount = items.filter((i) => i.origin === 'tiktok').length;
const curatedCount = items.filter((i) => i.origin === 'curated').length;
console.log(
  `Catalog verification PASSED: ${ids.length}/${registryIds.size} matched 1-to-1 (${tiktokCount} from TikTok, ${curatedCount} curated, ${canvasCount} canvas).`,
);
