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

// Every style kit, color mode, and accent gives readable colors.
let pairs = 0;
for (const kit of [null, ...lib.styleKits, ...lib.industries.flatMap((item) => INDUSTRY_LOOKS.map((look) => industryKit(withLook(item, look.id))))]) {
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
bags.unshift(...industryBags);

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
        assert.ok(!/```(css|tsx|html)\n/.test(content), `${where}: web code in an iOS file`);
      }
      files += 1;
    }
  }
}
for (const [id, state] of bags.slice(0, industryBags.length + 7)) {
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
