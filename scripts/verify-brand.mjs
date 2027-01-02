/** Checks every file the brand checkout can build, and that /api/pack?export= serves the same one. */
import assert from 'node:assert/strict';
import { loadTs } from './_loadTs.mjs';

const [{ BRAND_PRESETS }, bag, { buildBrandFile }, { industryKit }, { resolveThemes, flatten }, { contrastRatio }, { loadAll }, packApi, { INDUSTRY_LOOKS, withLook }] =
  await Promise.all([
    loadTs('src/app/brandPresets.ts'),
    loadTs('scripts/_brandBag.ts'),
    loadTs('src/brand/spec.ts'),
    loadTs('src/brand/industry.ts'),
    loadTs('src/brand/palette.ts'),
    loadTs('src/utils/contrast.ts'),
    loadTs('scripts/_library.ts'),
    loadTs('api/pack.ts'),
    loadTs('src/data/industryLooks.ts'),
  ]);
const lib = loadAll();
const FORMATS = ['design', 'claude', 'agents', 'cursorrules', 'tokens'];
const ACCENTS = [null, '#FFE600', '#1E3A5F', '#FF2E93'];

// Colors with alpha show over what is behind them, in every notation.
for (const [color, under, want] of [
  ['#00000020', '#FFFFFF', '#DFDFDF'],
  ['#000C', '#FFFFFF', '#333333'],
  ['rgba(0,0,0,0.1)', '#FFFFFF', '#E6E6E6'],
  ['rgb(255 255 255 / 10%)', '#000000', '#1A1A1A'],
  ['rgb(100% 0% 0%)', '#FFFFFF', '#FF0000'],
]) {
  assert.equal(flatten(color, under), want, `${color} over ${under}`);
}
// An accent at the end of the scale still moves away from a page that it disappears on.
assert.ok(contrastRatio(resolveThemes(null, 'dark', '#000000').dark.accent, '#202024') >= 3, 'A black accent is invisible on a dark page');

// The corner tokens follow the words in the spec.
const allKits = [null, ...lib.styleKits, ...lib.industries.flatMap((item) => INDUSTRY_LOOKS.map((look) => industryKit(withLook(item, look.id))))];
const none = { patterns: [], sounds: [], foundations: [], websites: [], prompts: [] };
const tokensOf = (kit, platform) =>
  buildBrandFile('tokens', { name: '', brief: '', platform, mode: 'both', accent: null, kit, font: null, blueprint: null, ...none }).content;
const radii = (kit) => [...tokensOf(kit, 'web').matchAll(/--radius(?:-control)?: (\d+)px/g)].map((m) => Number(m[1]));
for (const [radiusSpec, radiusPx, want] of [
  ['980px on buttons and the floating bar, 18px on cards', 18, [18, 980]],
  ['20px photo panel, 12px rows and buttons', 12, [20, 12]],
  ['18px cards, 12px controls', 18, [18, 12]],
  ['8px controls · 16–18px cards · 9999px pills', 16, [16, 8]],
  ['0 everywhere', 0, [0, 0]],
]) {
  assert.deepEqual(radii({ ...lib.styleKits[0], radiusSpec, radiusPx }), want, radiusSpec);
}
for (const kit of allKits) {
  assert.ok(radii(kit)[0] < 100, `${kit?.id ?? 'neutral'}: cards are pills`);
  for (const [, hex] of tokensOf(kit, 'ios').matchAll(/(?:light|dark): 0x(\w+)/g)) assert.match(hex, /^[0-9A-F]{6}$/, `${kit?.id ?? 'neutral'}: 0x${hex} is not a color`);
}

// "Try this accent on ui.md" keeps links readable on every surface of the site.
for (const kit of allKits.slice(1)) {
  for (const dark of [false, true]) {
    const text = bag.computeBrandTintVars(kit, null, dark)['--accent-text'];
    for (const under of dark ? ['#18181b', '#202024', '#313138'] : ['#f7f7f9', '#ffffff', '#e5e5eb']) {
      assert.ok(contrastRatio(text, under) >= 4.5, `${kit.id} tint: links are ${contrastRatio(text, under)?.toFixed(2)}:1 on ${under}`);
    }
  }
}

// Every style kit, color mode, and accent gives readable colors.
let pairs = 0;
for (const kit of allKits) {
  for (const mode of ['light', 'dark', 'both']) {
    for (const accent of ACCENTS) {
      const themes = resolveThemes(kit, mode, accent);
      assert.equal(themes.light !== null, mode !== 'dark');
      assert.equal(themes.dark !== null, mode !== 'light');
      for (const [name, theme] of Object.entries({ light: themes.light, dark: themes.dark })) {
        if (!theme) continue;
        const bg = flatten(theme.bg, '#FFFFFF');
        const surface = flatten(theme.surface, bg);
        const where = `${kit?.id ?? 'neutral'} ${mode}/${name} ${accent ?? ''}`;
        for (const [label, fg, under, least = 4.5] of [
          ['ink on bg', theme.ink, bg],
          ['ink on surface', theme.ink, surface],
          ['muted on bg', theme.muted, bg],
          ['muted on surface', theme.muted, surface],
          ['accent text on bg', theme.accentText, bg],
          ['accent text on surface', theme.accentText, surface],
          ['danger on bg', theme.danger, bg],
          ['danger on surface', theme.danger, surface],
          ['button label', theme.onAccent, theme.accent],
          ['control edge on bg', theme.control, bg, 3],
          ['control edge on surface', theme.control, surface, 3],
        ]) {
          const ratio = contrastRatio(flatten(fg, under), under);
          assert.ok(ratio >= least, `${where}: ${label} is ${ratio?.toFixed(2)}:1 (${fg} on ${under})`);
          pairs += 1;
        }
      }
    }
  }
}

const pick = (items, ids) => items.filter((item) => ids.includes(item.id));
const resolve = (state) => ({
  state,
  styleKit: lib.styleKits.find((x) => x.id === state.styleKitId) ?? null,
  fontPairing: lib.fonts.find((x) => x.id === state.fontPairingId) ?? null,
  industry: state.industryId ? withLook(lib.industries.find((x) => x.id === state.industryId), state.industryLook) : null,
  blueprint: lib.blueprints.find((x) => x.id === state.blueprintId) ?? null,
  patterns: pick(lib.patterns, state.patternIds),
  sounds: pick(lib.sounds, state.soundIds),
  foundations: pick(lib.foundations, state.foundationIds),
  websites: pick(lib.websites, state.websiteIds),
  prompts: pick(lib.prompts, state.promptIds),
});

/** Headings go down one level at a time, fences close, and nothing leaks from the code that built it. */
function checkMarkdown(markdown, where) {
  const body = markdown.replace(/^---\n[\s\S]*?\n---\n\n/, '');
  let fence = null;
  let level = 0;
  for (const line of body.split('\n')) {
    const mark = line.match(/^(`{3,})/)?.[1];
    if (mark && (!fence || mark === fence)) {
      fence = fence ? null : mark;
      continue;
    }
    const heading = fence ? null : line.match(/^(#+) /);
    if (!heading) continue;
    assert.ok(heading[1].length <= level + 1, `${where}: heading level jumps at "${line}"`);
    assert.ok(!(heading[1].length === 1 && level > 0), `${where}: second title "${line}"`);
    level = heading[1].length;
  }
  assert.equal(fence, null, `${where}: unclosed code fence`);
  assert.ok(!/\[object Object\]|(^|[ :(])(undefined|null|NaN)[.,)]?$/m.test(body.replace(/```[\s\S]*?```/g, '')), `${where}: leaked value`);
  assert.ok(!/\n{4,}/.test(body), `${where}: run of blank lines`);
}

const bags = Object.entries(BRAND_PRESETS).map(([id, { bag: preset }]) => [id, { ...bag.EMPTY_BRAND_BAG, ...preset, brief: 'A tool, for "testing" & more' }]);
bags.push(['accent only', { ...bag.EMPTY_BRAND_BAG, customAccent: { hue: 40, chroma: 0.2, hex: '#FF5500' } }]);
for (const item of lib.patterns) bags.push([item.id, { ...bag.EMPTY_BRAND_BAG, patternIds: [item.id] }]);
for (const item of lib.foundations) bags.push([item.id, { ...bag.EMPTY_BRAND_BAG, foundationIds: [item.id] }]);
for (const item of lib.sounds) bags.push([item.id, { ...bag.EMPTY_BRAND_BAG, soundIds: [item.id] }]);
for (const item of lib.prompts) bags.push([item.id, { ...bag.EMPTY_BRAND_BAG, promptIds: [item.id] }]);

const industryBags = lib.industries.flatMap((item) => INDUSTRY_LOOKS.map(({ id: look }) => [`${item.id} ${look}`, { ...bag.EMPTY_BRAND_BAG, ...item.picks, industryId: item.id, industryLook: look, colorMode: withLook(item, look).look.mode, projectName: item.business, brief: item.brief }]));
// An ID in two collections, and text that the API has to clean.
const awkwardBags = [
  ['shared id', { ...bag.EMPTY_BRAND_BAG, patternIds: ['hit-slop'] }],
  ['awkward text', { ...bag.EMPTY_BRAND_BAG, patternIds: ['overshoot-toggle'], projectName: ' My `App`\n# Two ', brief: `${'long '.repeat(80)}` }],
];
bags.unshift(...industryBags, ...awkwardBags);

let files = 0;
let links = 0;
for (const [id, state] of bags) {
  for (const targetPlatform of ['web', 'ios', 'desktop', 'cross-platform']) {
    const spec = bag.toBrandSpec(resolve({ ...state, targetPlatform }));
    for (const format of FORMATS) {
      const { content } = buildBrandFile(format, spec);
      const where = `${id} ${targetPlatform} ${format}`;
      if (format !== 'tokens') checkMarkdown(content, where);
      if (targetPlatform === 'web' || targetPlatform === 'desktop') assert.ok(!content.includes('```swift'), `${where}: Swift code in a web file`);
      // A guideline can quote CSS. Everything else must be SwiftUI.
      if (targetPlatform === 'ios' && spec.foundations.length === 0) {
        assert.ok(!/```(css|tsx|html|js)\n/.test(content), `${where}: web code in an iOS file`);
      }
      files += 1;
    }
  }
}
for (const [id, state] of bags.slice(0, industryBags.length + awkwardBags.length + 7)) {
  for (const format of FORMATS) {
    for (const extra of [{}, { targetPlatform: 'ios', colorMode: 'both', customAccent: { hue: 40, chroma: 0.2, hex: '#ff5500' } }]) {
      const full = { ...state, ...extra };
      const url = bag.buildPackUrl('https://uimd.dev', full, format);
      if (!url) continue;
      const res = await packApi.GET(new Request(url));
      assert.equal(res.status, 200, url);
      const served = (await res.text()).split('\n');
      const copied = buildBrandFile(format, bag.toBrandSpec(resolve(full))).content.split('\n');
      const at = copied.findIndex((line, i) => line !== served[i]);
      assert.ok(at < 0 && served.length === copied.length, `${id} ${format}: the link differs at line ${at + 1}:\n  copied ${copied[at]}\n  served ${served[at]}`);
      links += 1;
    }
  }
}
console.log(`brand files OK: ${pairs} color pairs, ${files} files, ${links} links match`);
