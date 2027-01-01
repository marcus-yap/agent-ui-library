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

const webMod = await importStripped('src/data/websites.ts', [[/:\s*WebsiteEntry\[\]/g, '']]);
const websites = webMod.WEBSITES_LIBRARY ?? [];

const soundMod = await importStripped('src/data/sounds.ts', [[/:\s*SoundEntry\[\]/g, '']]);
const sounds = soundMod.SOUND_LIBRARY ?? [];

const styleMod = await importStripped('src/data/styles.ts', [
  [/:\s*StyleKit\[\]/g, ''],
  [/:\s*LayoutBlueprint\[\]/g, ''],
]);
const styleKits = styleMod.STYLE_KITS ?? [];
const blueprints = styleMod.LAYOUT_BLUEPRINTS ?? [];

const fontMod = await importStripped('src/data/fonts.ts', [[/:\s*FontPairing\[\]/g, '']]);
const fontPairings = fontMod.FONT_PAIRINGS ?? [];

const errors = [];
const seenItems = new Set();
for (const item of items) {
  if (seenItems.has(item.id)) errors.push(`Duplicate catalog id: ${item.id}`);
  seenItems.add(item.id);
  for (const field of ['id', 'title', 'category', 'renderMode', 'origin', 'summary', 'whenToUse', 'prompt', 'timingSpec', 'interactionHint', 'codeSnippet']) {
    if (!item[field] || String(item[field]).trim() === '') errors.push(`Missing "${field}" on ${item.id}`);
  }
  if (String(item.codeSnippet ?? '').trim().length < 110) {
    errors.push(`Pattern "${item.id}" codeSnippet must be >= 110 chars (got ${String(item.codeSnippet ?? '').trim().length})`);
  }
  if (String(item.prompt ?? '').trim().length < 110) {
    errors.push(`Pattern "${item.id}" prompt must be >= 110 chars (got ${String(item.prompt ?? '').trim().length})`);
  }
  if (/skills\/[a-z0-9-]+\/SKILL\.md/i.test(item.prompt ?? '')) {
    errors.push(`Pattern "${item.id}" prompt references local skills/*.md path`);
  }
  if (!Array.isArray(item.dos) || item.dos.length === 0) errors.push(`Empty dos on ${item.id}`);
  if (!Array.isArray(item.donts) || item.donts.length === 0) errors.push(`Empty donts on ${item.id}`);
  if (!registryIds.has(item.id)) errors.push(`Catalog item "${item.id}" missing from the src/demos exports`);
}
for (const id of registryIds) {
  if (!seenItems.has(id)) errors.push(`Demo "${id}" missing from catalog`);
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
  if (/skills\/[a-z0-9-]+\/SKILL\.md/i.test(p.prompt)) {
    errors.push(`Prompt "${p.id}" still references local skills/*.md path`);
  }
}

const VALID_WEBSITE_CATS = new Set([
  'apple-native',
  'dev-tools',
  'craft-labs',
  'editorial-type',
  'consumer-mobile',
  'design-systems',
]);
const HEX_RE = /^#[0-9a-fA-F]{6}$/;
const seenWebsites = new Set();
for (const w of websites) {
  if (seenWebsites.has(w.id)) errors.push(`Duplicate website id: ${w.id}`);
  seenWebsites.add(w.id);
  for (const field of ['id', 'name', 'domain', 'url', 'category', 'summary', 'stylePrompt']) {
    if (!w[field] || String(w[field]).trim() === '') errors.push(`Missing "${field}" on website ${w.id}`);
  }
  if (!VALID_WEBSITE_CATS.has(w.category)) errors.push(`Invalid website category "${w.category}" on ${w.id}`);
  if (!Array.isArray(w.whatToStudy) || w.whatToStudy.length === 0) errors.push(`Empty whatToStudy on website ${w.id}`);
  if (!w.breakdown || typeof w.breakdown !== 'object') {
    errors.push(`Missing breakdown object on website ${w.id}`);
  } else {
    for (const key of ['typography', 'surfaces', 'signatureDetail', 'avoidCopying']) {
      const val = String(w.breakdown[key] ?? '').trim();
      if (val.length < 20) errors.push(`Missing/short breakdown.${key} (<20 chars) on website ${w.id}`);
    }
  }
  if (!Array.isArray(w.notablePatterns) || w.notablePatterns.length === 0) {
    errors.push(`Empty notablePatterns on website ${w.id}`);
  } else {
    for (const patId of w.notablePatterns) {
      if (!seenItems.has(patId)) errors.push(`Website "${w.id}" references unknown pattern "${patId}"`);
    }
  }
  for (const key of ['bg', 'surface', 'accent', 'ink']) {
    if (!w.palette || !HEX_RE.test(w.palette[key] ?? '')) {
      errors.push(`Invalid palette.${key} hex on website ${w.id}`);
    }
  }
  if (/skills\/[a-z0-9-]+\/SKILL\.md/i.test(w.stylePrompt ?? '')) {
    errors.push(`Website "${w.id}" stylePrompt references local skills/*.md path`);
  }
}

const seenSounds = new Set();
for (const s of sounds) {
  if (seenSounds.has(s.id)) errors.push(`Duplicate sound id: ${s.id}`);
  seenSounds.add(s.id);
  for (const field of ['id', 'title', 'category', 'preset', 'summary', 'whenToUse', 'timingSpec', 'frequencySpec', 'hapticPairing', 'prompt', 'codeSnippet']) {
    if (!s[field] || String(s[field]).trim() === '') errors.push(`Missing "${field}" on sound ${s.id}`);
  }
  if (/skills\/[a-z0-9-]+\/SKILL\.md/i.test(s.prompt ?? '')) {
    errors.push(`Sound "${s.id}" prompt references local skills/*.md path`);
  }
}

const seenStyles = new Set();
for (const st of styleKits) {
  if (seenStyles.has(st.id)) errors.push(`Duplicate style kit id: ${st.id}`);
  seenStyles.add(st.id);
  for (const field of ['id', 'name', 'vibe', 'summary', 'fontPair', 'radiusSpec', 'motionSpec', 'designMdPrompt', 'cssTokens']) {
    if (!st[field] || String(st[field]).trim() === '') errors.push(`Missing "${field}" on style kit ${st.id}`);
  }
  if (/skills\/[a-z0-9-]+\/SKILL\.md/i.test(st.designMdPrompt ?? '')) {
    errors.push(`Style kit "${st.id}" references local skills/*.md path`);
  }
}

const seenBlueprints = new Set();
for (const bp of blueprints) {
  if (seenBlueprints.has(bp.id)) errors.push(`Duplicate blueprint id: ${bp.id}`);
  seenBlueprints.add(bp.id);
  for (const field of ['id', 'name', 'bestFor', 'summary', 'gridSpec', 'kind', 'prompt', 'tailwindSnippet']) {
    if (!bp[field] || String(bp[field]).trim() === '') errors.push(`Missing "${field}" on blueprint ${bp.id}`);
  }
  if (/skills\/[a-z0-9-]+\/SKILL\.md/i.test(bp.prompt ?? '')) {
    errors.push(`Blueprint "${bp.id}" references local skills/*.md path`);
  }
}

const seenFonts = new Set();
for (const fn of fontPairings) {
  if (seenFonts.has(fn.id)) errors.push(`Duplicate font pairing id: ${fn.id}`);
  seenFonts.add(fn.id);
  for (const field of ['id', 'name', 'category', 'summary', 'displayFont', 'bodyFont', 'displayCss', 'bodyCss', 'trackingSpec', 'leadingSpec', 'bestFor', 'prompt', 'cssTokens']) {
    if (!fn[field] || String(fn[field]).trim() === '') errors.push(`Missing "${field}" on font ${fn.id}`);
  }
  if (/skills\/[a-z0-9-]+\/SKILL\.md/i.test(fn.prompt ?? '')) {
    errors.push(`Font pairing "${fn.id}" references local skills/*.md path`);
  }
}

const dictMod = await importStripped('src/data/dictionary.ts', [
  [/:\s*\{[^}]+\}\[\]/g, ''],
  [/:\s*DictionaryEntry\[\]/g, ''],
]);
const dictionary = dictMod.DICTIONARY_ENTRIES ?? [];

const seenEco = new Set();
for (const e of ecosystem) {
  if (seenEco.has(e.id)) errors.push(`Duplicate ecosystem id: ${e.id}`);
  seenEco.add(e.id);
  for (const field of ['id', 'name', 'category', 'summary', 'bestFor', 'agentUsage', 'installOrRef', 'url']) {
      if (!e[field] || String(e[field]).trim() === '') errors.push(`Missing "${field}" on ecosystem ${e.id}`);
  }
}

const VALID_DICT_CATS = new Set([
  'visual-layout',
  'behavior-feedback',
  'performance-media',
  'systems-copy',
]);
const seenDict = new Set();
for (const d of dictionary) {
  if (seenDict.has(d.id)) errors.push(`Duplicate dictionary id: ${d.id}`);
  seenDict.add(d.id);
  for (const field of ['id', 'term', 'category', 'vaguePrompt', 'shortDef', 'prompt', 'badLabel', 'goodLabel']) {
    if (!d[field] || String(d[field]).trim() === '') errors.push(`Missing "${field}" on dictionary ${d.id}`);
  }
  if (!VALID_DICT_CATS.has(d.category)) errors.push(`Invalid dictionary category "${d.category}" on ${d.id}`);
  if (/skills\/[a-z0-9-]+\/SKILL\.md/i.test(d.prompt ?? '')) {
    errors.push(`Dictionary term "${d.id}" prompt references local skills/*.md path`);
  }
  if (d.relatedPatternId && !seenItems.has(d.relatedPatternId)) {
    errors.push(`Dictionary term "${d.id}" references unknown pattern "${d.relatedPatternId}"`);
  }
  if (d.relatedFoundationId && !seenFoundations.has(d.relatedFoundationId)) {
    errors.push(`Dictionary term "${d.id}" references unknown foundation "${d.relatedFoundationId}"`);
  }
}

const enrichmentSrc = fs.readFileSync(path.join(rootDir, 'src', 'data', 'patternEnrichment.ts'), 'utf8');
if (/skills\/[a-z0-9-]+\/SKILL\.md/i.test(enrichmentSrc)) {
  errors.push('src/data/patternEnrichment.ts still references local skills/*.md path');
}

// Source must follow the library's own motion and contrast rules.
for (const dir of ['src', 'src/components', 'src/demos']) {
  for (const file of fs.readdirSync(path.join(rootDir, dir))) {
    if (!file.endsWith('.tsx')) continue;
    const source = fs.readFileSync(path.join(rootDir, dir, file), 'utf8');
    if (/\btransition-all\b/.test(source)) {
      errors.push(`${dir}/${file} uses transition-all; list exact properties instead`);
    }
    if (/["'`\s]bg-\[var\(--accent\)\][^"'`\n]*\stext-white\b/.test(source)) {
      errors.push(`${dir}/${file} puts text-white on --accent; use text-[var(--on-accent)] instead`);
    }
  }
}

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const indexCss = fs.readFileSync(path.join(rootDir, 'src', 'index.css'), 'utf8');
for (const selector of [':root', '.dark']) {
  const block = indexCss.match(new RegExp(`^\\${selector} \\{([^}]*)\\}`, 'm'))?.[1] ?? '';
  const token = (name) => block.match(new RegExp(`--${name}: (#[0-9a-f]{6});`, 'i'))?.[1];
  for (const ink of ['ink', 'ink-muted', 'ink-subtle']) {
    for (const bg of ['bg', 'surface', 'surface-subtle', 'stage']) {
      const [fgHex, bgHex] = [token(ink), token(bg)];
      if (!fgHex || !bgHex) {
        errors.push(`src/index.css ${selector} is missing a hex value for --${ink} or --${bg}`);
        continue;
      }
      const [hi, lo] = [luminance(fgHex), luminance(bgHex)].sort((a, b) => b - a);
      const ratio = (hi + 0.05) / (lo + 0.05);
      if (ratio < 4.5) errors.push(`src/index.css ${selector} --${ink} on --${bg} is ${ratio.toFixed(2)}:1; WCAG AA needs 4.5:1`);
    }
  }
}

// Text on filled accent buttons: every section accent (and its hover) must pass with --on-accent.
for (const [, selector, body] of indexCss.matchAll(/^([^\n{}]+) \{([^}]*--accent: #[^}]*)\}/gm)) {
  const theme = selector.startsWith('.dark') ? '.dark' : ':root';
  const themeBlock = indexCss.match(new RegExp(`^\\${theme} \\{([^}]*)\\}`, 'm'))?.[1] ?? '';
  const onAccent = themeBlock.match(/--on-accent: (#[0-9a-f]{6});/i)?.[1];
  if (!onAccent) {
    errors.push(`src/index.css ${theme} is missing --on-accent`);
    continue;
  }
  for (const [, name, hex] of body.matchAll(/--(accent|accent-hover): (#[0-9a-f]{6});/gi)) {
    const [hi, lo] = [luminance(onAccent), luminance(hex)].sort((a, b) => b - a);
    const ratio = (hi + 0.05) / (lo + 0.05);
    if (ratio < 4.5) errors.push(`src/index.css ${selector} --on-accent on --${name} is ${ratio.toFixed(2)}:1; WCAG AA needs 4.5:1`);
  }
}

if (errors.length > 0) {
  console.error('Verification FAILED:');
  for (const err of errors) console.error(' - ' + err);
  process.exit(1);
}

const canvasCount = items.filter((i) => i.renderMode === 'canvas').length;
const swiftUiCount = items.filter((i) => Boolean(i.swiftUiSnippet)).length;
console.log(
  `Verification PASSED: ${items.length}/${registryIds.size} patterns matched 1-to-1 (${canvasCount} canvas, ${swiftUiCount} SwiftUI), ${dictionary.length} dictionary terms, ${sounds.length} sounds, ${styleKits.length} style kits, ${fontPairings.length} font pairings, ${blueprints.length} blueprints, ${foundations.length} guidelines, ${prompts.length} self-contained prompts, ${websites.length} websites, ${ecosystem.length} ecosystem resources.`,
);
