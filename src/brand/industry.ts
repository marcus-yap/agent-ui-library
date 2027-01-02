/**
 * Turns an industry template into the parts that the brand file already knows: a style kit and a
 * font pairing. api/pack.ts loads this file on the server, so relative imports need a .js extension.
 */
import type { FontPairing, Industry, IndustryLookId, StyleKit } from '../types/catalog.js';

const sentence = (text: string) => (/[.!?”"]$/.test(text) ? text : `${text}.`);

export function industryKit({ id, name, summary, look, tags }: Industry): StyleKit {
  const { colors } = look;
  return {
    id,
    name,
    vibe: look.direction[0],
    summary,
    fontPair: `${look.displayFont} + ${look.bodyFont}`,
    radiusSpec: look.radiusSpec,
    motionSpec: look.motionSpec,
    light: colors,
    // A brand that is dark by design has no light version, so both are the same.
    ...(look.mode === 'dark' ? { dark: colors, defaultDark: true } : {}),
    displayFontCss: look.displayCss,
    bodyFontCss: look.bodyCss,
    radiusPx: look.radiusPx,
    designMdPrompt: look.direction.map((line) => `- ${line}`).join('\n'),
    cssTokens: `:root { --bg:${colors.bg}; --surface:${colors.surface}; --ink:${colors.ink}; --muted:${colors.muted}; --accent:${colors.accent}; --border:${colors.border}; --radius:${look.radiusPx}px; }`,
    tags,
  };
}

export function industryFont({ id, name, look, tags }: Industry): FontPairing {
  return {
    id,
    name: `${look.displayFont} + ${look.bodyFont}`,
    category: 'expressive-brand',
    summary: `Fonts for the ${name.toLowerCase()} template.`,
    displayFont: look.displayFont,
    bodyFont: look.bodyFont,
    displayCss: look.displayCss,
    bodyCss: look.bodyCss,
    trackingSpec: look.trackingSpec,
    leadingSpec: look.leadingSpec,
    googleFontsImport: look.fontImport,
    bestFor: name,
    prompt: `Use ${look.displayFont} for headings and ${look.bodyFont} for the rest. Use the weights listed here only.`,
    cssTokens: `:root { --font-display:${look.displayCss}; --font-body:${look.bodyCss}; }`,
    tags,
  };
}

/** The content half of a brand: what to say, in which order, and what this kind of business needs. */
export function industrySections(item: Industry): { title: string; lines: string[] }[] {
  return [
    {
      title: 'The business',
      lines: [`${item.name}. Sample name: ${item.business}.`, '', `- Visitor: ${item.visitor}`, `- The one idea: ${item.idea}`, `- Images: ${item.images}`],
    },
    {
      title: 'Page structure',
      lines: ['In this order. Leave out a section only if the business does not have it.', '', ...item.sections.map((s, i) => `${i + 1}. ${s.name}: ${s.purpose}`)],
    },
    {
      title: 'Voice and copy',
      lines: [
        item.voice.tone,
        '',
        ...item.voice.say.map((line) => `- Do: ${sentence(line)}`),
        ...item.voice.avoid.map((line) => `- Do not write: ${sentence(line)}`),
        '',
        'Sample copy. Keep the tone and the length, and replace names, prices, and times with real ones:',
        '',
        ...item.copy.map((c) => `- ${c.where}: "${c.text}"`),
      ],
    },
    {
      title: 'What this business needs',
      lines: ['Check the rules for the place where the business works. They can ask for more.', '', ...item.mustHave.map((line) => `- ${line}`), '', 'Leave these out:', '', ...item.avoid.map((line) => `- ${line}`)],
    },
  ];
}

/** One prompt that works alone, for people who do not want a file. */
export function industryPrompt(item: Industry): string {
  const { look } = item;
  const { colors } = look;
  return [
    `Design and build a website for this business: ${item.name.toLowerCase()}. ${item.brief}`,
    '',
    `Visitor: ${item.visitor}`,
    `The one idea to build the page around: ${item.idea}`,
    '',
    `Look: background ${colors.bg}, surface ${colors.surface}, text ${colors.ink}, secondary text ${colors.muted}, accent ${colors.accent}. ${look.radiusSpec}. Fonts: ${look.displayFont} for headings, ${look.bodyFont} for the rest. Motion: ${look.motionSpec}.`,
    ...look.direction.map((line) => `- ${line}`),
    '',
    'Sections, in order:',
    ...item.sections.map((s, i) => `${i + 1}. ${s.name}: ${s.purpose}`),
    '',
    `Voice: ${item.voice.tone}`,
    ...item.voice.say.map((line) => `- ${line}`),
    `- Do not write: ${item.voice.avoid.join(' ')}`,
    '',
    'Sample copy (keep the tone, and replace names, prices, and times with real ones):',
    ...item.copy.map((c) => `- ${c.where}: "${c.text}"`),
    '',
    'It must have:',
    ...item.mustHave.map((line) => `- ${line}`),
    '',
    'Leave out:',
    ...item.avoid.map((line) => `- ${line}`),
    '',
    `Images: ${item.images}`,
    '',
    'Text has at least 4.5:1 contrast. Everything works with a keyboard and with one thumb at 320px wide. Ask for the real name, prices, hours, and photos before you invent them.',
  ].join('\n');
}

/** Name and value of each color, for the page of a template. */
export const industryColors = ({ look: { colors } }: Industry): [string, string][] => [
  ['Background', colors.bg],
  ['Surface', colors.surface],
  ['Text', colors.ink],
  ['Secondary text', colors.muted],
  ['Accent', colors.accent],
];

export const industryLookLines = ({ look, images }: Industry): string[] => [
  ...look.direction,
  `Fonts: ${look.displayFont} for headings, ${look.bodyFont} for the rest.`,
  `Corners: ${look.radiusSpec}. Motion: ${look.motionSpec}.`,
  `Images: ${images}`,
];

/** A link to the full DESIGN.md for a template in one look. `item` already has that look. */
export function industryDesignUrl({ id, business, brief, picks, look }: Industry, lookId: IndustryLookId): string {
  const ids = [id, ...picks.foundationIds, ...picks.patternIds, ...picks.promptIds].join(',');
  return `/api/v1/pack?export=design&ids=${ids}&name=${encodeURIComponent(business)}&brief=${encodeURIComponent(brief)}&platform=web&mode=${look.mode}${lookId === 'illustrated' ? '' : `&look=${lookId}`}`;
}
