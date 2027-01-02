/**
 * The looks that every industry template can take. 'illustrated' is the look in industries.ts. The others are
 * built here from a shared recipe and the colors of each business. api/pack.ts loads this file on the server,
 * so relative imports need a .js extension.
 */
import type { Industry, IndustryLookId } from '../types/catalog.js';

type Look = Industry['look'];
export type StudioLookId = Exclude<IndustryLookId, 'illustrated'>;

export const INDUSTRY_LOOKS: { id: IndustryLookId; name: string; summary: string }[] = [
  { id: 'minimal', name: 'Minimal', summary: 'One text size, one object, and a lot of empty space.' },
  { id: 'modern', name: 'Modern', summary: 'A strong headline beside a large photo, with choices as rows.' },
  { id: 'apple', name: 'Apple-like', summary: 'Centered type, the product below it, and a floating glass bar.' },
  { id: 'futuristic', name: 'Futuristic', summary: 'The object in the dark, thin large numbers, and a dial.' },
  { id: 'editorial', name: 'Editorial', summary: 'A magazine page: condensed serif, thin rules, and one ink color.' },
  { id: 'illustrated', name: 'Illustrated', summary: 'Flat color and drawings, made for this one business.' },
];

/** Google Fonts stylesheet for a set of families. */
export const google = (families: string) => `@import url('https://fonts.googleapis.com/css2?${families}&display=swap');`;

interface Palette {
  /** What the studio photo shows. Also its text alternative. */
  object: string;
  /** The backdrop of the light and the dark photo, so that the page and the photo meet without an edge. */
  paper: string;
  night: string;
  /** The brand color on light and on dark. */
  accent: string;
  glow: string;
  /** The ink of the editorial look. */
  ink: string;
}

export const PALETTES: Record<string, Palette> = {
  'restaurant-fast-casual': { object: 'a ceramic bowl of rice, kale, beets, chickpeas, and peas', paper: '#D5D6D1', night: '#2D3325', accent: '#A3154F', glow: '#C4E27A', ink: '#1E3512' },
  'restaurant-fast-food': { object: 'a cheeseburger with lettuce and tomato', paper: '#D9D4C8', night: '#1E1411', accent: '#C8102E', glow: '#FFB547', ink: '#7A0F1C' },
  'restaurant-bistro': { object: 'a glass of red wine', paper: '#D7D5D3', night: '#191310', accent: '#7B1E2E', glow: '#F0A98C', ink: '#4A1019' },
  'bakery-cafe': { object: 'a round sourdough loaf with one deep cut', paper: '#D7D3D0', night: '#2D241E', accent: '#20357A', glow: '#F3BD84', ink: '#1B2C66' },
  'hair-salon': { object: 'a lock of chestnut hair that turns around itself', paper: '#D5D5D5', night: '#1E1923', accent: '#6A2C91', glow: '#CDA9F2', ink: '#3E1A55' },
  'dental-clinic': { object: 'a green toothbrush in a white ceramic cup', paper: '#D7DAD6', night: '#161E1B', accent: '#B23347', glow: '#86DDC8', ink: '#173B2C' },
  'fitness-studio': { object: 'a cast-iron kettlebell with a steel handle', paper: '#D5D5D5', night: '#10121A', accent: '#1B3C9E', glow: '#9DB6FF', ink: '#12296E' },
  'marketing-agency': { object: 'a red pencil on a stack of white paper', paper: '#D3D6D7', night: '#322019', accent: '#C5210F', glow: '#FF9480', ink: '#8F160A' },
  'home-services': { object: 'a chrome tap with one drop of water', paper: '#D5D7D8', night: '#11151C', accent: '#0B57B0', glow: '#86BEFF', ink: '#0A3467' },
  'skincare-product': { object: 'a glass serum bottle with a dropper, half full of blue serum', paper: '#D5D7D8', night: '#0E1515', accent: '#005F73', glow: '#86D9EC', ink: '#0B3F4C' },
  'audio-product': { object: 'a small moss-green speaker with a round metal button', paper: '#D6D6D4', night: '#131A14', accent: '#2F4A33', glow: '#AEE0B4', ink: '#223D27' },
  'saas-invoicing': { object: 'two payment cards, one in green metal and one in frosted glass', paper: '#D6D7D4', night: '#152019', accent: '#0A6B42', glow: '#7FDFAE', ink: '#0B4A30' },
};

const mix = (from: string, to: string, amount: number) =>
  `#${[1, 3, 5].map((i) => Math.round(Number.parseInt(from.slice(i, i + 2), 16) * (1 - amount) + Number.parseInt(to.slice(i, i + 2), 16) * amount).toString(16).padStart(2, '0')).join('')}`.toUpperCase();

const SYSTEM = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI Variable", "Segoe UI", Inter, sans-serif';

const RECIPES: Record<StudioLookId, { colors: (p: Palette) => Look['colors']; photo: string; look: Omit<Look, 'colors'> }> = {
  minimal: {
    colors: (p) => ({ bg: p.paper, surface: mix(p.paper, '#FFFFFF', 0.55), accent: '#17181A', ink: '#17181A', muted: '#505256', border: 'rgba(23,24,26,0.18)' }),
    photo: 'on a seamless pale backdrop that is the same color as the page, so that the photo has no edge. Soft light from the left, one soft shadow',
    look: {
      mode: 'light',
      radiusPx: 0,
      radiusSpec: '0 everywhere',
      motionSpec: '160ms ease-out, opacity only',
      direction: [
        'One object and a few lines of text. At least half of the screen stays empty.',
        'One text size for everything, in two weights. Position shows what is important, not size.',
        'No brand color, cards, icons, or shadows. The object is the only color on the page.',
        'A choice is a word. The chosen word is dark with a line under it, and the others are gray.',
      ],
      displayFont: 'Hanken Grotesk 500', bodyFont: 'Hanken Grotesk 400',
      displayCss: '"Hanken Grotesk", sans-serif', bodyCss: '"Hanken Grotesk", sans-serif',
      fontImport: google('family=Hanken+Grotesk:wght@400;500'),
      trackingSpec: '-0.01em', leadingSpec: '1.4 everywhere',
    },
  },
  modern: {
    colors: (p) => ({ bg: '#FFFFFF', surface: mix(p.paper, '#FFFFFF', 0.6), accent: p.accent, ink: '#121417', muted: '#5A5E64', border: 'rgba(18,20,23,0.12)' }),
    photo: 'in a large panel with round corners, cropped close, on a pale backdrop with a little of the brand color in it',
    look: {
      mode: 'light',
      radiusPx: 12,
      radiusSpec: '20px photo panel, 12px rows and buttons',
      motionSpec: '200ms cubic-bezier(0.22, 1, 0.36, 1)',
      direction: [
        'Two parts: text and choices on one side, one large photo on the other. On a phone, the photo comes first.',
        'A large, tight headline in sentence case. It is the only large text.',
        'Choices are full-width rows with the answer on the right, so that people compare them with one look.',
        'The brand color is on the main button and the chosen row. The rest is white and near-black.',
      ],
      displayFont: 'Host Grotesk 600', bodyFont: 'Host Grotesk 400 to 500',
      displayCss: '"Host Grotesk", sans-serif', bodyCss: '"Host Grotesk", sans-serif',
      fontImport: google('family=Host+Grotesk:wght@400;500;600'),
      trackingSpec: '-0.035em on headings', leadingSpec: '1.02 headings, 1.45 body',
    },
  },
  apple: {
    colors: (p) => ({ bg: mix(p.paper, '#FFFFFF', 0.8), surface: '#FFFFFF', accent: p.accent, ink: '#1D1D1F', muted: '#56565B', border: 'rgba(0,0,0,0.1)' }),
    photo: 'large, centered, and straight on, like a product on a launch page. The page color fades into the backdrop above the object',
    look: {
      mode: 'light',
      radiusPx: 18,
      radiusSpec: '980px on buttons and the floating bar, 18px on cards',
      motionSpec: '400ms cubic-bezier(0.32, 0.72, 0, 1); the bar moves and the object stays still',
      direction: [
        'Everything is centered: a short headline, one line of detail, and then the product, which takes the rest of the screen.',
        'Use the system font. Headings are semibold and tight, and body text is regular.',
        'The choices and the main button are in one floating bar of translucent glass over the photo. Nothing else floats.',
        'Explain one feature on each screen. Do not use badges, borders, or more than one button color.',
      ],
      displayFont: 'SF Pro Display 600', bodyFont: 'SF Pro Text 400',
      displayCss: SYSTEM, bodyCss: SYSTEM,
      trackingSpec: '-0.022em on headings, -0.01em on body', leadingSpec: '1.06 headings, 1.45 body',
    },
  },
  futuristic: {
    colors: (p) => ({ bg: p.night, surface: mix(p.night, '#FFFFFF', 0.08), accent: p.glow, ink: '#F3F5F6', muted: '#B2B8BD', border: 'rgba(255,255,255,0.2)' }),
    photo: 'in a dark room with one narrow light from above and one from each side. The light shows the edges, and the front is almost dark',
    look: {
      mode: 'dark',
      radiusPx: 2,
      radiusSpec: '2px on controls, 0 on lines',
      motionSpec: '480ms cubic-bezier(0.16, 1, 0.3, 1) for the marker on the dial; numbers change at once',
      direction: [
        'The dark photo fills the screen from edge to edge. Text is at the edges, and the middle belongs to the object.',
        'The answer is very large and very thin. All other text is small.',
        'Choices are on a vertical dial of thin lines. One marker in the light color moves to the chosen line.',
        'One light color for the marker and the main button. No glow around text, no grid floor, and no purple to blue gradient.',
      ],
      displayFont: 'Geologica 200', bodyFont: 'Geologica 300 to 500',
      displayCss: '"Geologica", sans-serif', bodyCss: '"Geologica", sans-serif',
      fontImport: google('family=Geologica:wght@200;300;400;500'),
      trackingSpec: '-0.045em on the large number, 0 on the rest', leadingSpec: '0.95 numbers, 1.5 body',
    },
  },
  editorial: {
    colors: (p) => ({ bg: mix(p.paper, '#FFFFFF', 0.72), surface: '#FFFFFF', accent: p.ink, ink: p.ink, muted: mix(p.ink, p.paper, 0.22), border: p.ink }),
    photo: 'as a tall photo that runs off the page on three sides. Crop it, and let the headline lie over its edge',
    look: {
      mode: 'light',
      radiusPx: 0,
      radiusSpec: '0 everywhere, with 1px rules',
      motionSpec: '240ms ease-out fades; nothing slides',
      direction: [
        'Set the page like a printed magazine: one tall photo, one very large headline, and a column of text.',
        'One ink color for all text, rules, and buttons, as if the page had one printing plate.',
        'Headlines are in a condensed serif, and they break across two or three short lines.',
        'Choices are an index: the name on the left, the answer on the right, and a thin rule between the lines.',
      ],
      displayFont: 'Libre Caslon Condensed 500', bodyFont: 'Newsreader 400 to 600',
      displayCss: '"Libre Caslon Condensed", "Times New Roman", serif', bodyCss: '"Newsreader", Georgia, serif',
      fontImport: google('family=Libre+Caslon+Condensed:wght@400;500&family=Newsreader:opsz,wght@6..72,400..600'),
      trackingSpec: '-0.03em on headings', leadingSpec: '0.9 headings, 1.4 body',
    },
  },
};

export const isLookId = (id: unknown): id is IndustryLookId => INDUSTRY_LOOKS.some((look) => look.id === id);
export const lookName = (id: IndustryLookId) => INDUSTRY_LOOKS.find((look) => look.id === id)?.name ?? id;

/** The same business in another look: new colors, fonts, layout rules, and photos. Its words and needs do not change. */
export function withLook<T extends Industry>(industry: T, id: IndustryLookId | null | undefined): T {
  const palette = PALETTES[industry.id];
  if (!id || id === 'illustrated' || !palette || !(id in RECIPES)) return industry;
  const { colors, photo, look } = RECIPES[id];
  return {
    ...industry,
    look: { ...look, colors: colors(palette) },
    images: `One real object from the business, such as ${palette.object}, ${photo}. Use the same light for every photo on the site.`,
  };
}
