import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { data } from './_loadData.mjs';
import { loadTs } from './_loadTs.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const { items, foundations, prompts, ecosystem, websites, industries, sounds, styleKits, layoutBlueprints: blueprints, fontPairings, dictionary } = data;

// Load every demo chunk, and record which category each demo ships in.
const { demosByCategory } = await loadTs('scripts/_allDemos.ts');
const demoCategory = new Map();
for (const [category, demos] of Object.entries(demosByCategory)) {
  for (const [id, Demo] of Object.entries(demos)) {
    if (typeof Demo !== 'function') throw new Error(`Demo "${id}" is not a component`);
    demoCategory.set(id, category);
  }
}

const errors = [];

// Each pattern lives in src/patterns/<category>/<id>, so its folder must match its ID and category.
for (const item of items) {
  if (!fs.existsSync(path.join(rootDir, 'src', 'patterns', item.category, item.id, 'meta.ts'))) {
    errors.push(`Pattern "${item.id}" must live in src/patterns/${item.category}/${item.id}`);
  }
}

// Required fields, allowed categories, minimum lengths, and URL and hex formats.
const schemas = await loadTs('src/schemas/content.ts');
for (const [name, list, schema] of [
  ['pattern', items, schemas.PatternSchema],
  ['dictionary term', dictionary, schemas.DictionaryEntrySchema],
  ['sound', sounds, schemas.SoundEntrySchema],
  ['style kit', styleKits, schemas.StyleKitSchema],
  ['font pairing', fontPairings, schemas.FontPairingSchema],
  ['blueprint', blueprints, schemas.LayoutBlueprintSchema],
  ['guideline', foundations, schemas.FoundationChapterSchema],
  ['prompt', prompts, schemas.PromptEntrySchema],
  ['website', websites, schemas.WebsiteEntrySchema],
  ['industry', industries, schemas.IndustrySchema],
  ['ecosystem resource', ecosystem, schemas.EcosystemResourceSchema],
]) {
  for (const entry of list) {
    // Strict, so a field the schema does not name fails instead of going undocumented.
    const result = schema.strict().safeParse(entry);
    for (const issue of result.error?.issues ?? []) {
      errors.push(`${name} "${entry.id}" ${issue.path.join('.')}: ${issue.message}`);
    }
  }
}

const seenItems = new Set();
for (const item of items) {
  if (seenItems.has(item.id)) errors.push(`Duplicate catalog id: ${item.id}`);
  seenItems.add(item.id);
  if (/skills\/[a-z0-9-]+\/SKILL\.md/i.test(JSON.stringify(item))) {
    errors.push(`Pattern "${item.id}" references local skills/*.md path`);
  }
  // People on phones cannot hover, right-click, or use shortcuts.
  if (!item.touchHint && /hover|cursor|pointer|right-click|double-click|keys?\b|⌘|ctrl|backspace/i.test(item.interactionHint)) {
    errors.push(`Pattern "${item.id}" needs a touchHint: "${item.interactionHint}" does not work on a phone`);
  }
  if (!demoCategory.has(item.id)) {
    errors.push(`Catalog item "${item.id}" has no Demo.tsx in its pattern folder`);
  } else if (demoCategory.get(item.id) !== item.category) {
    errors.push(`Demo "${item.id}" ships in "${demoCategory.get(item.id)}" but its category is "${item.category}"`);
  }
}
for (const id of demoCategory.keys()) {
  if (!seenItems.has(id)) errors.push(`Demo "${id}" missing from catalog`);
}

const seenFoundations = new Set();
for (const f of foundations) {
  if (seenFoundations.has(f.id)) errors.push(`Duplicate foundation id: ${f.id}`);
  seenFoundations.add(f.id);
}

const seenPrompts = new Set();
for (const p of prompts) {
  if (seenPrompts.has(p.id)) errors.push(`Duplicate prompt id: ${p.id}`);
  seenPrompts.add(p.id);
  if (/skills\/[a-z0-9-]+\/SKILL\.md/i.test(p.prompt)) {
    errors.push(`Prompt "${p.id}" still references local skills/*.md path`);
  }
}

const { PREVIEW_IDS } = await loadTs('src/industries/IndustryPreview.tsx');
const { STUDIO } = await loadTs('src/industries/looks/content.ts');
const { PALETTES, INDUSTRY_LOOKS } = await loadTs('src/data/industryLooks.ts');
const known = { patternIds: items, foundationIds: foundations, promptIds: prompts };
for (const item of industries) {
  if (!STUDIO[item.id] || !PALETTES[item.id]) errors.push(`Industry "${item.id}" has no content or colors for the studio looks`);
  for (const mode of ['light', 'dark']) if (!fs.existsSync(`${rootDir}/src/assets/renders/${item.id}-${mode}.webp`)) errors.push(`Industry "${item.id}" has no ${mode} studio photo`);
  const looks = item.styles.map((style) => style.id);
  if (new Set(looks).size !== looks.length) errors.push(`Industry "${item.id}" lists a look twice`);
  if (!looks.includes(item.defaultLook)) errors.push(`Industry "${item.id}" has the default look "${item.defaultLook}", which is not in its styles`);
  if (looks.includes('illustrated') !== PREVIEW_IDS.includes(item.id)) errors.push(`Industry "${item.id}" must list the illustrated look only if it has a drawing in src/industries`);
  for (const [key, list] of Object.entries(known)) {
    for (const id of item.picks[key]) if (!list.some((entry) => entry.id === id)) errors.push(`Industry "${item.id}" picks unknown ${key} "${id}"`);
  }
}
for (const { id } of INDUSTRY_LOOKS) if (!industries.some((item) => item.styles.some((style) => style.id === id))) errors.push(`No industry uses the look "${id}"`);
if (new Set(industries.map((i) => i.id)).size !== industries.length) errors.push('Duplicate industry id');

const seenWebsites = new Set();
for (const w of websites) {
  if (seenWebsites.has(w.id)) errors.push(`Duplicate website id: ${w.id}`);
  seenWebsites.add(w.id);
  for (const patId of w.notablePatterns) {
    if (!seenItems.has(patId)) errors.push(`Website "${w.id}" references unknown pattern "${patId}"`);
  }
  if (/skills\/[a-z0-9-]+\/SKILL\.md/i.test(w.stylePrompt ?? '')) {
    errors.push(`Website "${w.id}" stylePrompt references local skills/*.md path`);
  }
}

const seenSounds = new Set();
for (const s of sounds) {
  if (seenSounds.has(s.id)) errors.push(`Duplicate sound id: ${s.id}`);
  seenSounds.add(s.id);
  if (/skills\/[a-z0-9-]+\/SKILL\.md/i.test(s.prompt ?? '')) {
    errors.push(`Sound "${s.id}" prompt references local skills/*.md path`);
  }
}

const seenStyles = new Set();
for (const st of styleKits) {
  if (seenStyles.has(st.id)) errors.push(`Duplicate style kit id: ${st.id}`);
  seenStyles.add(st.id);
  if (/skills\/[a-z0-9-]+\/SKILL\.md/i.test(st.designMdPrompt ?? '')) {
    errors.push(`Style kit "${st.id}" references local skills/*.md path`);
  }
}

const seenBlueprints = new Set();
for (const bp of blueprints) {
  if (seenBlueprints.has(bp.id)) errors.push(`Duplicate blueprint id: ${bp.id}`);
  seenBlueprints.add(bp.id);
  if (/skills\/[a-z0-9-]+\/SKILL\.md/i.test(bp.prompt ?? '')) {
    errors.push(`Blueprint "${bp.id}" references local skills/*.md path`);
  }
}

const seenFonts = new Set();
for (const fn of fontPairings) {
  if (seenFonts.has(fn.id)) errors.push(`Duplicate font pairing id: ${fn.id}`);
  seenFonts.add(fn.id);
  if (/skills\/[a-z0-9-]+\/SKILL\.md/i.test(fn.prompt ?? '')) {
    errors.push(`Font pairing "${fn.id}" references local skills/*.md path`);
  }
}

const seenEco = new Set();
for (const e of ecosystem) {
  if (seenEco.has(e.id)) errors.push(`Duplicate ecosystem id: ${e.id}`);
  seenEco.add(e.id);
}

const seenDict = new Set();
for (const d of dictionary) {
  if (seenDict.has(d.id)) errors.push(`Duplicate dictionary id: ${d.id}`);
  seenDict.add(d.id);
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
for (const file of fs.readdirSync(path.join(rootDir, 'src'), { recursive: true })) {
  if (!file.endsWith('.tsx')) continue;
  const source = fs.readFileSync(path.join(rootDir, 'src', file), 'utf8');
  if (/\btransition-all\b/.test(source)) {
    errors.push(`src/${file} uses transition-all; list exact properties instead`);
  }
  if (/["'`\s]bg-\[var\(--accent\)\][^"'`\n]*\stext-white\b/.test(source)) {
    errors.push(`src/${file} puts text-white on --accent; use text-[var(--on-accent)] instead`);
  }
}

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const indexCss = fs.readFileSync(path.join(rootDir, 'src', 'styles', 'tokens.css'), 'utf8');
for (const selector of [':root', '.dark']) {
  const block = indexCss.match(new RegExp(`^\\${selector} \\{([^}]*)\\}`, 'm'))?.[1] ?? '';
  const token = (name) => block.match(new RegExp(`--${name}: (#[0-9a-f]{6});`, 'i'))?.[1];
  for (const ink of ['ink', 'ink-muted', 'ink-subtle']) {
    for (const bg of ['bg', 'surface', 'surface-subtle', 'stage']) {
      const [fgHex, bgHex] = [token(ink), token(bg)];
      if (!fgHex || !bgHex) {
        errors.push(`src/styles/tokens.css ${selector} is missing a hex value for --${ink} or --${bg}`);
        continue;
      }
      const [hi, lo] = [luminance(fgHex), luminance(bgHex)].sort((a, b) => b - a);
      const ratio = (hi + 0.05) / (lo + 0.05);
      if (ratio < 4.5) errors.push(`src/styles/tokens.css ${selector} --${ink} on --${bg} is ${ratio.toFixed(2)}:1; WCAG AA needs 4.5:1`);
    }
  }
}

// Text on filled accent buttons: every section accent (and its hover) must pass with --on-accent.
for (const [, selector, body] of indexCss.matchAll(/^([^\n{}]+) \{([^}]*--accent: #[^}]*)\}/gm)) {
  const theme = selector.startsWith('.dark') ? '.dark' : ':root';
  const themeBlock = indexCss.match(new RegExp(`^\\${theme} \\{([^}]*)\\}`, 'm'))?.[1] ?? '';
  const onAccent = themeBlock.match(/--on-accent: (#[0-9a-f]{6});/i)?.[1];
  if (!onAccent) {
    errors.push(`src/styles/tokens.css ${theme} is missing --on-accent`);
    continue;
  }
  for (const [, name, hex] of body.matchAll(/--(accent|accent-hover): (#[0-9a-f]{6});/gi)) {
    const [hi, lo] = [luminance(onAccent), luminance(hex)].sort((a, b) => b - a);
    const ratio = (hi + 0.05) / (lo + 0.05);
    if (ratio < 4.5) errors.push(`src/styles/tokens.css ${selector} --on-accent on --${name} is ${ratio.toFixed(2)}:1; WCAG AA needs 4.5:1`);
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
  `Verification PASSED: ${items.length}/${demoCategory.size} patterns matched 1-to-1 (${canvasCount} canvas, ${swiftUiCount} SwiftUI), ${dictionary.length} dictionary terms, ${sounds.length} sounds, ${styleKits.length} style kits, ${fontPairings.length} font pairings, ${blueprints.length} blueprints, ${foundations.length} guidelines, ${prompts.length} self-contained prompts, ${websites.length} websites, ${industries.length} industries, ${ecosystem.length} ecosystem resources.`,
);
