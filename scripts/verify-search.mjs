import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');

const rawTs = fs.readFileSync(path.join(rootDir, 'src', 'utils', 'smartSearch.ts'), 'utf8');
const { outputText: js } = ts.transpileModule(rawTs, {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
  },
});

const tmpFile = path.join(rootDir, '.tmp-verify-search.mjs');
fs.writeFileSync(tmpFile, js, 'utf8');

try {
  const mod = await import(`file://${tmpFile.replace(/\\/g, '/')}`);
  const catalog = JSON.parse(fs.readFileSync(path.join(publicDir, 'catalog.json'), 'utf8')).items;
  const foundations = JSON.parse(fs.readFileSync(path.join(publicDir, 'foundations.json'), 'utf8')).chapters;
  const sounds = JSON.parse(fs.readFileSync(path.join(publicDir, 'sounds.json'), 'utf8')).sounds;
  const dictionary = JSON.parse(fs.readFileSync(path.join(publicDir, 'dictionary.json'), 'utf8')).terms ?? [];
  const stylesJson = JSON.parse(fs.readFileSync(path.join(publicDir, 'styles.json'), 'utf8'));
  const styleKits = stylesJson.styleKits;
  const fontPairings = stylesJson.fontPairings ?? [];

  const errors = [];
  const check = (name, fn) => {
    try {
      fn();
      console.log(`PASS: ${name}`);
    } catch (err) {
      errors.push(`${name}: ${err.message}`);
      console.error(`FAIL: ${name} — ${err.message}`);
    }
  };

  check('Multi-token "dark glass" returns matches', () => {
    const res = mod.rankPatterns(catalog, 'dark glass');
    assert.ok(res.length > 0, 'Expected > 0 matches for "dark glass"');
  });

  check('Multi-token "scroll resistance" ranks hero-scroll-resistance-snap #1', () => {
    const res = mod.rankPatterns(catalog, 'scroll resistance');
    assert.ok(res.length > 0, 'Expected matches');
    assert.equal(res[0].item.id, 'hero-scroll-resistance-snap');
  });

  check('Synonym "spinner" matches skeleton-loaders or delayed-spinner-threshold', () => {
    const ids = mod.rankPatterns(catalog, 'spinner').map((r) => r.item.id);
    assert.ok(
      ids.includes('skeleton-loaders') || ids.includes('delayed-spinner-threshold'),
      `Got: ${ids.slice(0, 8).join(', ')}`,
    );
  });

  check('Synonym "a11y focus" matches focus-visible-polish and WCAG chapter', () => {
    const patIds = mod.rankPatterns(catalog, 'a11y focus').map((r) => r.item.id);
    const fIds = mod.rankFoundations(foundations, 'a11y focus').map((r) => r.item.id);
    assert.ok(patIds.includes('focus-visible-polish'), `Pattern hits: ${patIds.slice(0, 8).join(', ')}`);
    assert.ok(fIds.some((id) => id.includes('wcag')), `Foundation hits: ${fIds.join(', ')}`);
  });

  check('Synonym "bounce toggle" matches overshoot-toggle or squash-and-stretch-toggle', () => {
    const ids = mod.rankPatterns(catalog, 'bounce toggle').map((r) => r.item.id);
    assert.ok(
      ids.includes('overshoot-toggle') || ids.includes('squash-and-stretch-toggle'),
      `Got: ${ids.slice(0, 8).join(', ')}`,
    );
  });

  check('Typo "liqiod glss" matches liquid-glass-control-layer', () => {
    const ids = mod.rankPatterns(catalog, 'liqiod glss').map((r) => r.item.id);
    assert.ok(ids.includes('liquid-glass-control-layer'), `Got: ${ids.slice(0, 8).join(', ')}`);
  });

  check('Typo "skeletn" matches skeleton-loaders', () => {
    const ids = mod.rankPatterns(catalog, 'skeletn').map((r) => r.item.id);
    assert.ok(ids.includes('skeleton-loaders'), `Got: ${ids.slice(0, 8).join(', ')}`);
  });

  check('Typo "tabluar" matches tabular-numbers', () => {
    const ids = mod.rankPatterns(catalog, 'tabluar').map((r) => r.item.id);
    assert.ok(ids.includes('tabular-numbers'), `Got: ${ids.slice(0, 8).join(', ')}`);
  });

  check('Deep-field "backdrop-filter" matches with CSS / Code hint', () => {
    const hits = mod.rankPatterns(catalog, 'backdrop-filter');
    assert.ok(hits.length > 0, 'Expected hits for backdrop-filter');
    assert.ok(
      hits.some((h) => h.matchedIn === 'CSS / Code' || h.matchedIn === 'Prompt'),
      `Expected CSS / Code matchedIn, got: ${hits.slice(0, 5).map((h) => `${h.item.id}:${h.matchedIn}`).join(', ')}`,
    );
  });

  check('Deep-field "scrollbar-gutter" matches production-css-baseline guideline', () => {
    const hits = mod.rankFoundations(foundations, 'scrollbar-gutter');
    assert.ok(hits.some((h) => h.item.id === 'production-css-baseline'));
  });

  check('Sound search "click sound" returns micro-click', () => {
    const hits = mod.rankSounds(sounds, 'click sound');
    assert.ok(hits.length > 0 && hits[0].item.id === 'micro-click', `Got: ${hits.slice(0, 4).map((h) => h.item.id).join(', ')}`);
  });

  check('Cross-domain "click sound" ranks micro-click #1 above patterns', () => {
    const combined = [
      ...mod.rankPatterns(catalog, 'click sound').map((r) => ({ id: r.item.id, score: r.score })),
      ...mod.rankSounds(sounds, 'click sound').map((r) => ({ id: r.item.id, score: r.score })),
    ].sort((a, b) => b.score - a.score);
    assert.equal(combined[0]?.id, 'micro-click', `Top hits: ${combined.slice(0, 4).map((c) => `${c.id}:${c.score}`).join(', ')}`);
  });

  check('Sound search "chime" returns confirm-chime', () => {
    const hits = mod.rankSounds(sounds, 'chime');
    assert.ok(hits.some((h) => h.item.id === 'confirm-chime'));
  });

  check('Hyphenated sound slug "confirm-chime" ranks confirm-chime #1', () => {
    const hits = mod.rankSounds(sounds, 'confirm-chime');
    assert.ok(hits.length > 0 && hits[0].item.id === 'confirm-chime', `Got: ${hits.slice(0, 4).map((h) => h.item.id).join(', ')}`);
  });

  check('Style kit search "japandi" returns japandi-warm', () => {
    const hits = mod.rankStyleKits(styleKits, 'japandi');
    assert.ok(hits.length > 0 && hits[0].item.id === 'japandi-warm');
  });

  check('Hyphenated style kit slug "japandi-warm" ranks japandi-warm #1', () => {
    const hits = mod.rankStyleKits(styleKits, 'japandi-warm');
    assert.ok(hits.length > 0 && hits[0].item.id === 'japandi-warm', `Got: ${hits.slice(0, 4).map((h) => h.item.id).join(', ')}`);
  });

  check('Style kit search "braun" returns swiss-braun', () => {
    const hits = mod.rankStyleKits(styleKits, 'braun');
    assert.ok(hits.length > 0 && hits[0].item.id === 'swiss-braun');
  });

  check('Style kit search "brutalist" returns neo-brutalist-zine', () => {
    const hits = mod.rankStyleKits(styleKits, 'brutalist');
    assert.ok(hits.some((h) => h.item.id === 'neo-brutalist-zine'));
  });

  check('Font search "sf pro" returns sf-pro-native', () => {
    const hits = mod.rankFonts(fontPairings, 'sf pro');
    assert.ok(hits.length > 0 && hits[0].item.id === 'sf-pro-native', `Got: ${hits.slice(0, 4).map((h) => h.item.id).join(', ')}`);
  });

  check('Pattern search "apple carousel" returns apple-carousel-progress-pill', () => {
    const hits = mod.rankPatterns(catalog, 'apple carousel');
    assert.ok(hits.some((h) => h.item.id === 'apple-carousel-progress-pill'));
  });

  check('Pattern search "slash command" returns notion-slash-command-menu', () => {
    const hits = mod.rankPatterns(catalog, 'slash command');
    assert.ok(hits.some((h) => h.item.id === 'notion-slash-command-menu'));
  });

  check('Pattern search "scroll scrub" returns apple-sticky-scroll-scrub', () => {
    const hits = mod.rankPatterns(catalog, 'scroll scrub');
    assert.ok(hits.some((h) => h.item.id === 'apple-sticky-scroll-scrub'));
  });

  check('Dictionary search "optical center" ranks optical-center #1', () => {
    const hits = mod.rankDictionary(dictionary, 'optical center');
    assert.ok(hits.length > 0 && hits[0].item.id === 'optical-center', `Got: ${hits.slice(0, 4).map((h) => h.item.id).join(', ')}`);
  });

  check('Dictionary search "make it pop" matches visual-hierarchy', () => {
    const hits = mod.rankDictionary(dictionary, 'make it pop');
    assert.ok(hits.some((h) => h.item.id === 'visual-hierarchy'), `Got: ${hits.slice(0, 4).map((h) => h.item.id).join(', ')}`);
  });

  check('Dictionary search "gaze cueing" ranks gaze-cueing #1', () => {
    const hits = mod.rankDictionary(dictionary, 'gaze cueing');
    assert.ok(hits.length > 0 && hits[0].item.id === 'gaze-cueing', `Got: ${hits.slice(0, 4).map((h) => h.item.id).join(', ')}`);
  });

  if (errors.length > 0) {
    console.error(`\nSearch verification FAILED (${errors.length} errors).`);
    process.exit(1);
  }
  console.log('\nAll smart search checks PASSED.');
} finally {
  fs.rmSync(tmpFile, { force: true });
}
