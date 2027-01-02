/**
 * Turns a set of picks into the files a coding agent reads. The checkout and
 * /api/pack?export= both call buildBrandFile(), so a copied file and its live URL match.
 * api/pack.ts loads this file on the server, so relative imports need a .js extension.
 */
import type {
  BrandColorMode,
  CatalogItem,
  DictionaryEntry,
  EcosystemResource,
  FontPairing,
  FoundationChapter,
  Industry,
  LayoutBlueprint,
  PromptEntry,
  SoundEntry,
  StyleKit,
  TargetPlatformMode,
  WebsiteEntry,
} from '../types/catalog.js';
import { contrastRatio } from '../utils/contrast.js';
import { fence } from '../utils/fence.js';
import { industrySections } from './industry.js';
import { flatten, kitExtras, resolveThemes, type BrandThemes, type Theme } from './palette.js';

export type BrandExportFormat = 'design' | 'claude' | 'agents' | 'cursorrules' | 'tokens';

export interface BrandSpec {
  name: string;
  /** What is being built, in the user's words. */
  brief: string;
  platform: TargetPlatformMode;
  mode: BrandColorMode;
  accent: string | null;
  kit: StyleKit | null;
  font: FontPairing | null;
  blueprint: LayoutBlueprint | null;
  patterns: CatalogItem[];
  sounds: SoundEntry[];
  foundations: FoundationChapter[];
  websites: WebsiteEntry[];
  prompts: PromptEntry[];
  dictionary?: DictionaryEntry[];
  ecosystem?: EcosystemResource[];
  /** Adds the business, the page structure, the voice, and the needs of one kind of business. */
  industry?: Industry | null;
}

const PLATFORM_TEXT: Record<TargetPlatformMode, string> = {
  web: 'the web, on phones, tablets, and desktops',
  ios: 'iOS and macOS, in SwiftUI',
  desktop: 'a desktop app',
  'cross-platform': 'web, mobile, and desktop',
};
const MODE_TEXT: Record<BrandColorMode, string> = {
  light: 'Light only',
  dark: 'Dark only',
  both: 'Light and dark, following the system setting',
};

const isSwift = (spec: BrandSpec) => spec.platform === 'ios';
const usesCss = (spec: BrandSpec) => spec.platform !== 'ios';
const code = (lang: string, body: string) => ['', fence(body.trim(), lang)];
const sentence = (text: string) => (/[.!?)`]$/.test(text.trim()) ? text.trim() : `${text.trim()}.`);

/** A name or brief on one line, so that it cannot break the file it goes into. The checkout and the API both use it. */
export const cleanLabel = (text: string, maxLength: number) =>
  text
    .replace(/[\x00-\x1f\x7f]/g, ' ')
    .replace(/`/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength)
    .trimEnd();

/** Drop a block's own title and lower the rest, so it nests under ours. Code fences are left alone. */
export function nestMarkdown(markdown: string, level: number): string {
  let fenced = false;
  return markdown
    .trim()
    .replace(/^#+ .*\n+/, '')
    .split('\n')
    .map((line) => {
      if (line.startsWith('```')) fenced = !fenced;
      const heading = fenced ? null : line.match(/^#+ (.*)$/);
      return heading ? `${'#'.repeat(level)} ${heading[1]}` : line;
    })
    .join('\n');
}

// ---- Tokens ----

function motionOf(kit: StyleKit | null) {
  const spec = kit?.motionSpec ?? '';
  const ms = [...spec.matchAll(/(\d+)ms/g)].map((m) => Number(m[1])).find((n) => n > 0) ?? 200;
  const ease = spec.match(/cubic-bezier\(([^)]+)\)/)?.[1] ?? '0.22, 1, 0.36, 1';
  return { ms, ease };
}

/** Corner sizes, read from the kit's own wording so that the tokens and Direction agree. */
function radiiOf(kit: StyleKit | null) {
  // One size for each part, such as "980px on buttons, 18px on cards" or "8px controls · 16–18px cards".
  const clauses = kit?.radiusSpec.split(/[·,;]/) ?? [];
  const px = (part: RegExp) => {
    const range = clauses.find((clause) => part.test(clause) && /\dpx /.test(clause))?.match(/(\d+)(?:–(\d+))?px /);
    return range ? { low: Number(range[1]), high: Number(range[2] ?? range[1]) } : null;
  };
  const fallback = kit?.radiusPx ?? 14;
  const card = px(/\b(card|panel|frame|pane|block|corner)s?\b/);
  const control = px(/\b(control|button|action|input)s?\b/);
  const fit = (r: { low: number; high: number }) => Math.min(Math.max(fallback, r.low), r.high);
  const controlRadius = control && fit(control);
  // A container is never tighter than the controls inside it, unless those are pills.
  const radius = card ? fit(card) : Math.max(fallback, controlRadius && controlRadius < 100 ? controlRadius : 0);
  return { radius, control: controlRadius ?? Math.min(radius, 10) };
}

function fontsOf({ kit, font }: BrandSpec) {
  const body = font?.bodyCss ?? kit?.bodyFontCss ?? 'system-ui, sans-serif';
  return {
    display: font?.displayCss ?? kit?.displayFontCss ?? body,
    body,
    mono: font?.monoCss ?? 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
  };
}

const COLOR_TOKENS: [keyof Theme, string][] = [
  ['bg', 'bg'],
  ['surface', 'surface'],
  ['raised', 'raised'],
  ['ink', 'ink'],
  ['muted', 'muted'],
  ['accent', 'accent'],
  ['onAccent', 'on-accent'],
  ['accentText', 'accent-text'],
  ['border', 'border'],
  ['control', 'control'],
  ['danger', 'danger'],
];

function colorLines(theme: Theme): string[] {
  return COLOR_TOKENS.map(([key, name]) => `  --${name}: ${theme[key]};`);
}

function cssTokens(spec: BrandSpec, themes: BrandThemes): string {
  const { kit, font } = spec;
  const base = (themes.light ?? themes.dark) as Theme;
  const fonts = fontsOf(spec);
  const { ms, ease } = motionOf(kit);
  const lines = [
    ...(font?.googleFontsImport ? [font.googleFontsImport, ''] : []),
    ':root {',
    `  color-scheme: ${themes.light && themes.dark ? 'light dark' : themes.dark ? 'dark' : 'light'};`,
    ...colorLines(base),
    ...kitExtras(kit).map(([name, value]) => `  --${name}: ${value};`),
    `  --radius: ${radiiOf(kit).radius}px;`,
    `  --radius-control: ${radiiOf(kit).control}px;`,
    `  --font-display: ${fonts.display};`,
    `  --font-body: ${fonts.body};`,
    `  --font-mono: ${fonts.mono};`,
    `  --duration: ${ms}ms;`,
    `  --ease: cubic-bezier(${ease});`,
    '}',
  ];
  if (themes.light && themes.dark) {
    const dark = ['color-scheme: dark;', ...colorLines(themes.dark).map((line) => line.trim())];
    lines.push(
      '',
      '/* Follows the system. Set data-theme="light" or "dark" on <html> for a manual switch. */',
      '@media (prefers-color-scheme: dark) {',
      '  :root:not([data-theme="light"]) {',
      ...dark.map((line) => `    ${line}`),
      '  }',
      '}',
      ':root[data-theme="light"] { color-scheme: light; }',
      ':root[data-theme="dark"] {',
      ...dark.map((line) => `  ${line}`),
      '}',
    );
  }
  lines.push(
    '',
    '/* Stops movement. Fades and color changes still run. */',
    '@media (prefers-reduced-motion: reduce) {',
    '  *, *::before, *::after {',
    '    animation-duration: 0.01ms !important;',
    '    animation-iteration-count: 1 !important;',
    '    transition-property: opacity, color, background-color, border-color, box-shadow !important;',
    '    scroll-behavior: auto !important;',
    '  }',
    '}',
  );
  return lines.join('\n');
}

function swiftTokens(spec: BrandSpec, themes: BrandThemes): string {
  const light = (themes.light ?? themes.dark) as Theme;
  const dark = (themes.dark ?? themes.light) as Theme;
  const value = (theme: Theme, key: keyof Theme) => `0x${flatten(theme[key], flatten(theme.bg, '#FFFFFF')).slice(1)}`;
  const camel = (name: string) => name.replace(/-(\w)/g, (_, c: string) => c.toUpperCase());
  const { ms, ease } = motionOf(spec.kit);
  return [
    'import SwiftUI',
    '',
    'enum Theme {',
    ...COLOR_TOKENS.map(([key, name]) => `    static let ${camel(name)} = Color(light: ${value(light, key)}, dark: ${value(dark, key)})`),
    `    static let radius: CGFloat = ${radiiOf(spec.kit).radius}`,
    `    static let radiusControl: CGFloat = ${radiiOf(spec.kit).control}`,
    `    static let motion = Animation.timingCurve(${ease}, duration: ${ms / 1000})`,
    '}',
    '',
    'extension Color {',
    '    init(light: UInt32, dark: UInt32) {',
    '        #if canImport(UIKit)',
    '        self.init(uiColor: UIColor { $0.userInterfaceStyle == .dark ? UIColor(Color(hex: dark)) : UIColor(Color(hex: light)) })',
    '        #else',
    '        self.init(nsColor: NSColor(name: nil) { appearance in',
    '            appearance.bestMatch(from: [.aqua, .darkAqua]) == .darkAqua ? NSColor(Color(hex: dark)) : NSColor(Color(hex: light))',
    '        })',
    '        #endif',
    '    }',
    '',
    '    private init(hex: UInt32) {',
    '        self.init(',
    '            red: Double((hex >> 16) & 0xFF) / 255,',
    '            green: Double((hex >> 8) & 0xFF) / 255,',
    '            blue: Double(hex & 0xFF) / 255',
    '        )',
    '    }',
    '}',
  ].join('\n');
}

const tokens = (spec: BrandSpec, themes: BrandThemes) => (isSwift(spec) ? swiftTokens(spec, themes) : cssTokens(spec, themes));

function contrastLine(theme: Theme, label: string): string {
  const bg = flatten(theme.bg, '#FFFFFF');
  const on = (fg: string, under = bg) => `${(Math.floor((contrastRatio(flatten(fg, under), under) ?? 0) * 10) / 10).toFixed(1)}:1`;
  return `- ${label}: ink ${on(theme.ink)}, muted ${on(theme.muted)}, accent text ${on(theme.accentText)}, button label ${on(theme.onAccent, theme.accent)}.`;
}

// ---- Shared sections ----

function directionLines({ kit, font, accent }: BrandSpec): string[] {
  if (!kit) return ['Keep it calm and high in contrast: neutral surfaces, and clear hierarchy from type size and spacing. Use the accent only for the main action, active states, links, and focus rings.'];
  const bullets = kit.designMdPrompt
    .split('\n')
    .filter((line) => line.startsWith('- '))
    // Tokens and Typography below replace these when the user picked an accent or a font pairing.
    .filter((line) => !(accent && /^- (Colors|Colou?r)\b/.test(line)))
    .filter((line) => !(font && /^- Typography\b/.test(line)));
  return [
    `${kit.name}. ${sentence(kit.summary)}`,
    '',
    ...bullets,
    `- Corners: ${kit.radiusSpec.replace(/ · /g, ', ')}.`,
    `- Motion: ${kit.motionSpec.replace(/ · /g, ', ')}.`,
    ...(accent ? [`- Accent: \`${accent}\`. It replaces any accent color named above.`] : []),
  ];
}

function typographyLines(spec: BrandSpec): string[] {
  const { font, kit } = spec;
  if (!font) return [kit ? `Fonts: ${kit.fontPair}.` : 'Use the system font stack.'];
  return [
    `- Headings: ${font.displayFont}. Body: ${font.bodyFont}.${font.monoFont ? ` Code and figures: ${font.monoFont}.` : ''}`,
    `- Letter spacing: ${font.trackingSpec.replace(/ · /g, ', ')}. Line height: ${font.leadingSpec.replace(/ · /g, ', ')}.`,
    `- ${font.prompt}`,
    ...(isSwift(spec) && font.googleFontsImport ? ['- Add the font files to the app bundle. They are free on Google Fonts.'] : []),
  ];
}

const isAvoided = (pattern: CatalogItem) => pattern.category === 'anti-patterns';

function split(spec: BrandSpec) {
  return {
    build: spec.patterns.filter((p) => !isAvoided(p)),
    avoid: spec.patterns.filter(isAvoided),
    sounds: spec.sounds.filter((s) => !s.isAntiPattern),
    badSounds: spec.sounds.filter((s) => s.isAntiPattern),
  };
}

function checks(spec: BrandSpec, themes: BrandThemes): string[] {
  const { build } = split(spec);
  const swift = isSwift(spec);
  return [
    'Run the product and check each line. Fix what fails, then report what you checked and what you could not.',
    '',
    `- [ ] Every color, font, and radius comes from the tokens. No other ${swift ? 'color literals' : 'hex values'} are left in the code.`,
    `- [ ] Text has at least 4.5:1 contrast${themes.light && themes.dark ? ' in light and in dark' : ''}. Icons and focus rings have 3:1, and so does any border that is the only sign of a control.`,
    swift
      ? '- [ ] Layouts hold at the largest Dynamic Type size, on the smallest iPhone, and in landscape.'
      : '- [ ] No sideways scrolling or cut-off content at 320px, 768px, and 1440px wide, and on a short screen (about 400px tall).',
    swift
      ? '- [ ] VoiceOver reads every control with a name, value, and role. Touch targets are at least 44 by 44 pt.'
      : '- [ ] Everything works with the keyboard alone, focus is always visible, and touch targets are at least 44px.',
    `- [ ] With Reduce Motion on, movement is replaced by a short fade or removed.`,
    '- [ ] Loading, empty, and error states exist for every view that fetches data.',
    ...build.map((p) => `- [ ] ${p.title}: behaves as described, with touch${swift ? ' and VoiceOver' : ', mouse, and keyboard'}.`),
  ];
}

const openingLine = ({ brief, platform }: BrandSpec) =>
  brief ? `${sentence(brief)} Built for ${PLATFORM_TEXT[platform]}.` : `Interface rules for ${PLATFORM_TEXT[platform]}.`;

// ---- Files ----

function designMd(spec: BrandSpec): string {
  const themes = resolveThemes(spec.kit, spec.mode, spec.accent);
  const { build, avoid, sounds, badSounds } = split(spec);
  const out: string[] = [`# ${spec.name || 'Design spec'}`, '', openingLine(spec)];
  const section = (title: string, ...lines: string[]) => out.push('', `## ${title}`, '', ...lines);

  section(
    'How to use this file',
    'This is the source of truth for the interface. Read all of it before you write UI code.',
    '',
    'If two parts disagree, the earlier one in this list wins:',
    '',
    '1. What the user asks for in chat',
    '2. Tokens',
    '3. Direction, typography, and layout',
    '4. Components',
    '5. Guidelines and references',
    '',
    'Colors and sizes inside code samples, guidelines, and references are examples. Use the tokens in their place.',
    'The exception is timing: a component keeps its own timing, even where Direction or a guideline names a different limit.',
  );

  const [business, ...content] = spec.industry ? industrySections(spec.industry) : [];
  if (business) section(business.title, ...business.lines);

  section('Direction', ...directionLines(spec));

  out.push('', '## Tokens', '');
  out.push(`${MODE_TEXT[spec.mode]}. Put these in one place and use them everywhere.`);
  if (themes.derived) {
    out.push('', `${spec.kit?.name} has no ${themes.derived} colors of its own. The ${themes.derived} values here keep its hues and were adjusted for contrast.`);
  }
  out.push(...code(isSwift(spec) ? 'swift' : 'css', tokens(spec, themes)));
  if (spec.platform === 'cross-platform') out.push('', 'The same values for SwiftUI:', ...code('swift', swiftTokens(spec, themes)));
  out.push(
    '',
    '- `accent-text` is for links and accent-colored text. `accent` is for fills, with `on-accent` on top.'.replaceAll('-text', isSwift(spec) ? 'Text' : '-text').replace('on-accent', isSwift(spec) ? 'onAccent' : 'on-accent'),
    '- `border` is for cards and dividers. `control` is for the edge of inputs and empty checkboxes.',
    '- `danger` is for errors and destructive actions. Always pair it with words or an icon.',
  );
  out.push('', 'Contrast of these values against the page background:', '');
  if (themes.light) out.push(contrastLine(themes.light, 'Light'));
  if (themes.dark) out.push(contrastLine(themes.dark, 'Dark'));

  section('Typography', ...typographyLines(spec));
  if (spec.font?.swiftUiSnippet && !(spec.platform === 'web' || spec.platform === 'desktop')) out.push(...code('swift', spec.font.swiftUiSnippet));

  if (spec.blueprint) {
    section(`Layout: ${spec.blueprint.name}`, spec.blueprint.prompt);
    if (usesCss(spec)) out.push('', 'Starting structure (Tailwind classes):', ...code('tsx', spec.blueprint.tailwindSnippet));
  }

  for (const part of content) section(part.title, ...part.lines);

  if (build.length > 0) {
    section('Components', `Build ${build.length === 1 ? 'this' : `these ${build.length}`} where the product needs ${build.length === 1 ? 'it' : 'them'}.`);
    for (const p of build) {
      out.push(
        '',
        `### ${p.title}`,
        '',
        p.prompt,
        '',
        `- Use for: ${sentence(p.whenToUse)}`,
        `- Timing: ${sentence(p.timingSpec.replace(/ · /g, ', '))}`,
        ...p.dos.map((d) => `- Do: ${sentence(d)}`),
        ...p.donts.map((d) => `- ${/^(do not|don't|never|avoid)\b/i.test(d) ? '' : 'Avoid: '}${sentence(d)}`),
      );
      if (usesCss(spec)) out.push(...code(snippetLang(p.codeSnippet), p.codeSnippet));
      if (p.swiftUiSnippet && (isSwift(spec) || spec.platform === 'cross-platform')) out.push(...code('swift', p.swiftUiSnippet));
    }
  }

  // Patterns in one category can share a note, so list each note once.
  const notes = new Set(build.flatMap((p) => p.accessibilityNotes ?? []));
  if (notes.size > 0) section('Accessibility', ...[...notes].map((note) => `- ${sentence(note)}`));

  if (sounds.length > 0) {
    section('Sound', 'Sound is off until the user turns it on. Never use it as the only signal.');
    for (const s of sounds) {
      out.push('', `### ${s.title}`, '', s.prompt, '', `- Use for: ${sentence(s.whenToUse)}`, `- Haptics: ${sentence(s.hapticPairing.replace(/ · /g, ', '))}`);
      if (!isSwift(spec)) out.push(...code('js', s.codeSnippet));
      else if (s.swiftUiSnippet) out.push(...code('swift', s.swiftUiSnippet));
      else out.push('- On Apple platforms: build the same waveform with AVAudioEngine instead of Web Audio.');
    }
  }

  if (avoid.length + badSounds.length > 0) {
    section('Do not do this', ...[...avoid, ...badSounds].map((p) => `- ${p.title}: ${p.prompt}`));
  }

  if (spec.foundations.length > 0) {
    out.push('', '## Guidelines');
    for (const f of spec.foundations) out.push('', `### ${f.title}`, '', nestMarkdown(f.agentRules, 4));
  }

  if (spec.dictionary?.length) {
    section('Terms', ...spec.dictionary.map((d) => `- ${d.term}: ${sentence(d.shortDef)} ${d.prompt}`));
  }

  if (spec.websites.length > 0) {
    section('References', 'For feel only. Do not copy their colors, fonts, text, logos, or layouts.');
    for (const w of spec.websites) {
      out.push(
        '',
        `### ${w.name} (${w.url})`,
        '',
        ...w.whatToStudy.map((s) => `- Study: ${sentence(s)}`),
        `- Signature detail: ${sentence(w.breakdown.signatureDetail)}`,
        `- Do not copy: ${sentence(w.breakdown.avoidCopying)}`,
      );
    }
  }

  if (spec.ecosystem?.length) {
    section('Tools', ...spec.ecosystem.map((e) => `- ${e.name} (${e.url}): ${sentence(e.agentUsage)}`));
  }

  section('Before you call it done', ...checks(spec, themes));

  if (spec.prompts.length > 0) {
    section('Follow-up prompts', 'These are separate tasks. Do not act on them while building. The user runs them later, one at a time.');
    for (const p of spec.prompts) out.push('', `### ${p.title}`, '', `Use for: ${sentence(p.whenToUse)}`, ...code('text', p.prompt));
  }
  return `${out.join('\n')}\n`;
}

const snippetLang = (snippet: string) =>
  /^\s*</.test(snippet) ? 'html' : /(const |function |=>|import |return )/.test(snippet) ? 'tsx' : 'css';

/** The short version, for files an agent loads on every task. Complete without DESIGN.md. */
function rulesBody(spec: BrandSpec): string {
  const themes = resolveThemes(spec.kit, spec.mode, spec.accent);
  const { build, avoid, sounds, badSounds } = split(spec);
  const out: string[] = [
    openingLine(spec),
    '',
    'Follow these rules for every UI change. If the repository also has a DESIGN.md, it has the full detail for each component.',
    '',
    '## Direction',
    '',
    ...directionLines(spec),
    '',
    '## Tokens',
    '',
    `${MODE_TEXT[spec.mode]}. Use these values. Do not add new colors, fonts, or radii.`,
    ...code(isSwift(spec) ? 'swift' : 'css', tokens(spec, themes)),
    '',
    '## Typography',
    '',
    ...typographyLines(spec),
  ];
  if (spec.blueprint) out.push('', `## Layout: ${spec.blueprint.name}`, '', spec.blueprint.prompt);
  if (spec.industry) for (const part of industrySections(spec.industry)) out.push('', `## ${part.title}`, '', ...part.lines);
  if (build.length + sounds.length > 0) {
    out.push('', '## Components', '', ...build.map((p) => `- ${p.title}: ${p.prompt}`), ...sounds.map((s) => `- Sound, ${s.title}: ${sentence(s.whenToUse)} ${sentence(s.timingSpec.replace(/ · /g, ', '))}`));
  }
  if (avoid.length + badSounds.length > 0) out.push('', '## Do not do this', '', ...[...avoid, ...badSounds].map((p) => `- ${p.title}: ${p.prompt}`));
  if (spec.foundations.length > 0) out.push('', '## Guidelines', '', ...spec.foundations.flatMap((f) => f.rules.map((r) => `- ${sentence(r.rule)}`)));
  out.push('', '## Before you call it done', '', ...checks(spec, themes));
  return `${out.join('\n')}\n`;
}

export interface BrandFile {
  content: string;
  filename: string;
  /** Where the file goes in a repository. */
  path: string;
  mime: string;
}

export function buildBrandFile(format: BrandExportFormat, spec: BrandSpec): BrandFile {
  const title = spec.name || 'This project';
  switch (format) {
    case 'tokens': {
      const body = `${tokens(spec, resolveThemes(spec.kit, spec.mode, spec.accent))}\n`;
      return isSwift(spec)
        ? { content: body, filename: 'Theme.swift', path: 'Theme.swift', mime: 'text/plain' }
        : { content: body, filename: 'tokens.css', path: 'tokens.css', mime: 'text/css' };
    }
    case 'claude':
      return { content: `# ${title}: UI rules\n\n${rulesBody(spec)}`, filename: 'CLAUDE.md', path: 'CLAUDE.md', mime: 'text/markdown' };
    case 'agents':
      return { content: `# ${title}: UI rules\n\n${rulesBody(spec)}`, filename: 'AGENTS.md', path: 'AGENTS.md', mime: 'text/markdown' };
    case 'cursorrules': {
      const globs = isSwift(spec) ? '**/*.swift' : '**/*.{tsx,jsx,vue,svelte,astro,html,css}';
      const front = ['---', 'description: UI and brand rules. Use for any change to the interface.', `globs: ${globs}`, 'alwaysApply: false', '---'];
      return { content: `${front.join('\n')}\n\n# ${title}: UI rules\n\n${rulesBody(spec)}`, filename: 'ui.mdc', path: '.cursor/rules/ui.mdc', mime: 'text/markdown' };
    }
    default:
      return { content: designMd(spec), filename: 'DESIGN.md', path: 'DESIGN.md', mime: 'text/markdown' };
  }
}
