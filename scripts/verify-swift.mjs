/**
 * Compiles the SwiftUI the brand checkout gives people, and checks that Theme.swift shows the right colors.
 * Needs macOS with Xcode. CI runs it in .github/workflows/swift.yml.
 */
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { loadTs } from './_loadTs.mjs';

if (process.platform !== 'darwin') {
  console.error('verify:swift needs macOS with Xcode. The Swift workflow in GitHub Actions runs it.');
  process.exit(1);
}

const run = promisify(execFile);
const [{ buildBrandFile }, { resolveThemes, flatten }, bag, { loadAll }, { industryKit }, { INDUSTRY_LOOKS, withLook }] = await Promise.all([
  loadTs('src/brand/spec.ts'),
  loadTs('src/brand/palette.ts'),
  loadTs('scripts/_brandBag.ts'),
  loadTs('scripts/_library.ts'),
  loadTs('src/brand/industry.ts'),
  loadTs('src/data/industryLooks.ts'),
]);
const lib = loadAll();
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'uimd-swift-'));
const sdk = Object.fromEntries(
  await Promise.all(
    ['macosx', 'iphonesimulator'].map(async (name) => [name, (await run('xcrun', ['--sdk', name, '--show-sdk-path'])).stdout.trim()]),
  ),
);

async function swiftc(dir, files, { ios = false, version = '17.0', language = '6', output = null } = {}) {
  // macOS 14 came out with iOS 17, and both are on 26 now.
  const target = ios ? `arm64-apple-ios${version}-simulator` : `arm64-apple-macosx${version === '26.0' ? version : '14.0'}`;
  const mode = output ? ['-o', output] : ['-typecheck'];
  const args = ['swiftc', '-swift-version', language, '-sdk', sdk[ios ? 'iphonesimulator' : 'macosx'], '-target', target];
  await run('xcrun', [...args, ...mode, ...files], { cwd: dir, maxBuffer: 1 << 24 });
}

function folder(name, files) {
  const dir = path.join(root, name.replace(/[^\w-]+/g, '-'));
  fs.mkdirSync(dir, { recursive: true });
  for (const [file, content] of Object.entries(files)) fs.writeFileSync(path.join(dir, file), content);
  return dir;
}

const NAMES = ['bg', 'surface', 'raised', 'ink', 'muted', 'accent', 'onAccent', 'accentText', 'border', 'control', 'danger'];

/** Theme.swift, exactly as the checkout builds it, compiled for iOS and macOS, then run to read its colors. */
function themeCase(kit, colorMode, accent) {
  const name = `theme ${kit?.id ?? 'neutral'} ${colorMode}${accent ? ' custom accent' : ''}`;
  return [
    name,
    async () => {
      const state = {
        ...bag.EMPTY_BRAND_BAG,
        styleKitId: kit?.id ?? null,
        targetPlatform: 'ios',
        colorMode,
        customAccent: accent ? { hue: 40, chroma: 0.2, hex: accent } : null,
      };
      const none = { patterns: [], sounds: [], foundations: [], websites: [], prompts: [] };
      const spec = bag.toBrandSpec({ state, styleKit: kit, fontPairing: null, blueprint: null, ...none });
      const { content, filename } = buildBrandFile('tokens', spec);
      const themes = resolveThemes(kit, colorMode, accent);
      const light = themes.light ?? themes.dark;
      const dark = themes.dark ?? themes.light;
      const hex = (theme, key) => flatten(theme[key], flatten(theme.bg, '#FFFFFF')).slice(1).toUpperCase();
      const rows = NAMES.map((key) => `  ("${key}", Theme.${key}, "${hex(light, key)}", "${hex(dark, key)}"),`);
      const main = `import AppKit
import SwiftUI

func read(_ color: Color, _ appearance: NSAppearance.Name) -> String {
  var text = ""
  NSAppearance(named: appearance)!.performAsCurrentDrawingAppearance {
    let c = NSColor(color).usingColorSpace(.sRGB)!
    let parts = [c.redComponent, c.greenComponent, c.blueComponent].map { Int(($0 * 255).rounded()) }
    text = parts.map { String(format: "%02X", $0) }.joined()
  }
  return text
}

let rows: [(String, Color, String, String)] = [
${rows.join('\n')}
]
var wrong = 0
for (name, color, light, dark) in rows {
  let got = (read(color, .aqua), read(color, .darkAqua))
  if got != (light, dark) {
    wrong += 1
    print("\\(name): expected \\(light) and \\(dark), got \\(got.0) and \\(got.1)")
  }
}
exit(wrong == 0 ? 0 : 1)
`;
      const dir = folder(name, { [filename]: content, 'main.swift': main });
      await Promise.all([swiftc(dir, [filename], { ios: true }), swiftc(dir, [filename, 'main.swift'], { output: 'check' })]);
      await run(path.join(dir, 'check'));
    },
  ];
}

/** The themes of every industry template in every look, in one file. Each has the same code as the ones above, with other values. */
function industryThemesCase() {
  return [
    'industry themes',
    async () => {
      const none = { patterns: [], sounds: [], foundations: [], websites: [], prompts: [] };
      const kits = lib.industries.flatMap((item) => INDUSTRY_LOOKS.map(({ id }) => withLook(item, id)));
      const files = kits.map((industry) => {
        const state = { ...bag.EMPTY_BRAND_BAG, industryId: industry.id, targetPlatform: 'ios' };
        const spec = bag.toBrandSpec({ state, styleKit: industryKit(industry), fontPairing: null, blueprint: null, industry: null, ...none });
        return buildBrandFile('tokens', spec).content;
      });
      const themes = files.map((content, i) => content.match(/enum Theme \{[\s\S]*?\n\}/)[0].replace('enum Theme', `enum Theme${i}`));
      const helpers = files[0].slice(files[0].indexOf('extension Color'));
      const dir = folder('industry themes', { 'Themes.swift': `import SwiftUI\n\n${themes.join('\n\n')}\n\n${helpers}` });
      await Promise.all([swiftc(dir, ['Themes.swift'], { ios: true }), swiftc(dir, ['Themes.swift'])]);
    },
  ];
}

// Names that the shorter snippets expect the app to have.
const STUBS = `import SwiftUI

struct Entry: Identifiable { let id = 0 }
struct ItemRow: View { let item: Entry; var body: some View { Text("") } }
struct MessageRow: View { let message: Entry; var body: some View { Text("") } }
struct FilterSheetView: View { var body: some View { Text("") } }
struct FeedView: View { var body: some View { Text("") } }
struct SearchView: View { var body: some View { Text("") } }
struct ProfileView: View { var body: some View { Text("") } }
@MainActor @Observable final class Store {
  var lastRefreshedAt = Date()
  func reload() async {}
}
`;
const inView = (body) => `struct Snippet: View {
  let items: [Entry] = []
  let messages: [Entry] = []
  @State private var store = Store()
  @State private var showFilters = false
  @State private var minutes = 5
  func delete(_ message: Entry) {}
  func archive(_ message: Entry) {}

  var body: some View {
${body.startsWith('.') ? 'Text("")\n' : ''}${body}
  }
}
`;

function snippetCase(kind, entry) {
  const name = `${kind} ${entry.id}`;
  return [
    name,
    async () => {
      const code = entry.swiftUiSnippet;
      const whole = /^(struct|import|func|enum) /.test(code);
      const dir = folder(name, { 'Stubs.swift': STUBS, 'Snippet.swift': `import SwiftUI\n${whole ? code : inView(code)}` });
      const version = code.includes('iOS 26') ? '26.0' : '17.0';
      const files = ['Stubs.swift', 'Snippet.swift'];
      await swiftc(dir, files, { ios: true, version });
      // The font pairings are for both systems, and so is a pattern that lists the desktop.
      if (!entry.platforms || entry.platforms.includes('desktop')) await swiftc(dir, files, { version });
    },
  ];
}

const cases = [
  ...[null, ...lib.styleKits].map((kit) => themeCase(kit, 'both', null)),
  themeCase(null, 'light', null),
  themeCase(null, 'dark', null),
  themeCase(lib.styleKits[0], 'both', '#FF5500'),
  industryThemesCase(),
  ...lib.patterns.filter((p) => p.swiftUiSnippet).map((p) => snippetCase('pattern', p)),
  ...lib.fonts.filter((f) => f.swiftUiSnippet).map((f) => snippetCase('font', f)),
];

const failed = [];
const queue = [...cases];
await Promise.all(
  Array.from({ length: Math.min(4, os.cpus().length) }, async () => {
    for (let next = queue.shift(); next; next = queue.shift()) {
      const [name, check] = next;
      try {
        await check();
      } catch (error) {
        failed.push(name);
        console.error(`\n✗ ${name}\n${(error.stderr || '') + (error.stdout || '') || error.message}`);
      }
    }
  }),
);
fs.rmSync(root, { recursive: true, force: true });
if (failed.length) {
  console.error(`\n${failed.length} of ${cases.length} failed: ${failed.join(', ')}`);
  process.exit(1);
}
console.log(`Swift OK: ${cases.length} files compile, and every theme shows its colors in light and dark.`);
