/**
 * The looks that every industry template can take. 'illustrated' is the look in industries.ts. The others are
 * built here from a shared recipe and the colors of each business. api/pack.ts loads this file on the server,
 * so relative imports need a .js extension.
 */
import type { Industry, IndustryLookId } from '../types/catalog.js';

type Look = Industry['look'];
export type StudioLookId = Exclude<IndustryLookId, 'illustrated'>;

/** Plain names that people already use. Each template offers the few that real businesses in its trade use. */
export const INDUSTRY_LOOKS: { id: IndustryLookId; name: string; summary: string }[] = [
  { id: 'minimalist', name: 'Minimalist', summary: 'One text size, one object, and a lot of empty space.' },
  { id: 'modern-clean', name: 'Modern clean', summary: 'Bright and friendly: a strong headline, a large photo, and choices as rows.' },
  { id: 'sleek-premium', name: 'Sleek premium', summary: 'A short centered headline, a large product photo, and a floating glass bar.' },
  { id: 'luxury', name: 'Luxury', summary: 'A refined serif, ivory and black, and one framed photo with wide margins.' },
  { id: 'editorial', name: 'Editorial', summary: 'A magazine page: condensed serif, thin rules, and one ink color.' },
  { id: 'bold', name: 'Bold', summary: 'Huge capitals, one loud color, and thick blocks to press.' },
  { id: 'playful', name: 'Playful', summary: 'Round heavy type, a sticker, and buttons that bounce.' },
  { id: 'illustrated', name: 'Illustrated', summary: 'Flat color and drawings, made for this one business.' },
  { id: 'vibrant', name: 'Vibrant', summary: 'Flat blocks of strong color that touch each other.' },
  { id: 'retro', name: 'Retro', summary: 'Warm cream, fat soft type, and stripes from the 1970s.' },
  { id: 'vintage', name: 'Vintage', summary: 'A printed card on aged paper, with an old photo in an oval.' },
  { id: 'classic', name: 'Classic', summary: 'Traditional and clear: a name band, a table of facts, and a captioned photo.' },
  { id: 'artisanal', name: 'Artisanal', summary: 'Oat paper, torn photo edges, and small marks drawn by hand.' },
  { id: 'corporate', name: 'Corporate', summary: 'Trust first: blue, a short form, and a phone number in reach.' },
  { id: 'clinical', name: 'Clinical', summary: 'White and precise, with data in a table and a scale beside the photo.' },
  { id: 'dark-moody', name: 'Dark and moody', summary: 'A dim photo that fills the screen, and one warm light color.' },
  { id: 'futuristic', name: 'Futuristic', summary: 'The object in the dark, thin large numbers, and a dial.' },
  { id: 'industrial', name: 'Industrial', summary: 'A grid of cells, part codes, and one signal color.' },
];

/** Names from before 2027. Old links, saved bags, and API calls still use them. */
export const OLD_LOOK_IDS: Record<string, IndustryLookId> = { minimal: 'minimalist', modern: 'modern-clean', apple: 'sleek-premium' };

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
  'coffee-roaster': { object: 'a white cup of black coffee on a saucer, with three beans beside it', paper: '#D8D6D4', night: '#251E19', accent: '#8A3A12', glow: '#F2B36B', ink: '#3E1F10' },
  'nail-salon-spa': { object: 'a square bottle of raspberry nail polish', paper: '#D3CFCE', night: '#1B1313', accent: '#B0123E', glow: '#FF9DB4', ink: '#5A0F26' },
  'primary-care-clinic': { object: 'a teal stethoscope', paper: '#D4D7D6', night: '#2A3637', accent: '#0B6470', glow: '#8FDCE0', ink: '#0C3E46' },
  'barbershop': { object: 'a barber pole with red, white, and blue stripes', paper: '#CDCDCD', night: '#16100F', accent: '#A3161C', glow: '#F0A08F', ink: '#1C2A55' },
  'yoga-pilates-studio': { object: 'a rolled sage green mat with two cork blocks', paper: '#D8D5D4', night: '#211D1A', accent: '#4C6444', glow: '#C4DBB0', ink: '#2F4029' },
  'veterinary-clinic': { object: 'a tan leather collar with a round steel tag', paper: '#D8D8D6', night: '#27211A', accent: '#B04A0C', glow: '#FFB877', ink: '#4A2409' },
  'boutique-hotel': { object: 'a brass desk bell on a dark wooden base', paper: '#D5D3CF', night: '#201A15', accent: '#8C4A16', glow: '#F4BE73', ink: '#47260F' },
  'wedding-event-venue': { object: 'a white cake with three tiers and three sugar flowers', paper: '#D2D0CE', night: '#1B1815', accent: '#99493C', glow: '#F5C2B2', ink: '#4F2A22' },
  'tour-operator': { object: 'a brass compass with a red and blue needle', paper: '#D9D7D4', night: '#2F2821', accent: '#A83A1B', glow: '#F3BE78', ink: '#26344F' },
  'home-cleaning-service': { object: 'a yellow sponge with a green top and a few soap bubbles', paper: '#D5D7D6', night: '#222118', accent: '#12694A', glow: '#F5DC6B', ink: '#123F31' },
  'auto-repair-shop': { object: 'a black tire on a five-spoke steel wheel', paper: '#D0D0D0', night: '#1A1410', accent: '#B8400E', glow: '#FFA96B', ink: '#33231A' },
  'dtc-apparel-store': { object: 'three folded sweaters, in rust, oatmeal, and navy', paper: '#D7D5D3', night: '#221F1B', accent: '#9C3A1C', glow: '#F0B79A', ink: '#1E2F4D' },
  'furniture-home-store': { object: 'a green wool armchair with oak legs', paper: '#D5D3D2', night: '#1B1E18', accent: '#33602F', glow: '#B9DDA0', ink: '#22401F' },
  'florist': { object: 'five tulips in a round white vase', paper: '#CFCFCD', night: '#181212', accent: '#B93A1E', glow: '#FFB59B', ink: '#2F4A26' },
  'jewelry-brand': { object: 'a gold ring with one clear stone', paper: '#D3D1D0', night: '#1D1916', accent: '#80561A', glow: '#F0CE8E', ink: '#43301A' },
  'real-estate-agent': { object: 'a model of a white house with a red roof', paper: '#D3D2CF', night: '#1E1813', accent: '#8E3420', glow: '#F3B493', ink: '#1F3B33' },
  'law-firm': { object: 'three thick books in tan, red, and navy', paper: '#D5D5D5', night: '#1C1A18', accent: '#1E3A66', glow: '#B9CBE8', ink: '#16294A' },
  'photographer-portfolio': { object: 'a black and silver film camera', paper: '#D3D3D3', night: '#1A1A1A', accent: '#3B3F46', glow: '#E6C79A', ink: '#24272C' },
  'architecture-interior-studio': { object: 'a concrete model of a stepped building with one long stair', paper: '#D4D4D2', night: '#1C1C1C', accent: '#5C4A36', glow: '#E2C8A4', ink: '#2E2A25' },
  'ai-startup': { object: 'a microphone with a round steel mesh head and a blue body', paper: '#CED0D2', night: '#121319', accent: '#2B3BB0', glow: '#A9B8FF', ink: '#1A2260' },
  'fintech-app': { object: 'three stacks of gold coins, and one silver coin', paper: '#D7D7D7', night: '#241F19', accent: '#7A5206', glow: '#F7CF74', ink: '#3E2C0A' },
  'conference-event': { object: 'an orange megaphone', paper: '#D3D2D3', night: '#1E1713', accent: '#BE3A08', glow: '#FFA873', ink: '#4A1D0C' },
  'online-course-platform': { object: 'a wooden abacus with red, blue, and yellow beads', paper: '#D2D2D2', night: '#1D1A14', accent: '#1F43A0', glow: '#FFD36B', ink: '#172D66' },
  'nonprofit-charity': { object: 'a young tree in a clay pot', paper: '#D1D2CD', night: '#171A12', accent: '#3B6B1E', glow: '#C9E48D', ink: '#24401A' },
};

const mix = (from: string, to: string, amount: number) =>
  `#${[1, 3, 5].map((i) => Math.round(Number.parseInt(from.slice(i, i + 2), 16) * (1 - amount) + Number.parseInt(to.slice(i, i + 2), 16) * amount).toString(16).padStart(2, '0')).join('')}`.toUpperCase();

const SYSTEM = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI Variable", "Segoe UI", Inter, sans-serif';

const RECIPES: Record<StudioLookId, { colors: (p: Palette) => Look['colors']; photo: string; look: Omit<Look, 'colors'> }> = {
  minimalist: {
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
  'modern-clean': {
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
  'sleek-premium': {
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
  luxury: {
    colors: (p) => ({ bg: mix(p.paper, '#FBF6EC', 0.82), surface: mix(p.paper, '#FFFFFF', 0.7), accent: '#1B1815', ink: '#1B1815', muted: '#655D52', border: 'rgba(27,24,21,0.22)' }),
    photo: 'in one upright frame in the center, with a wide empty margin around it. Soft light, no props, and no people who look at the camera',
    look: {
      mode: 'light',
      radiusPx: 0,
      radiusSpec: '0 everywhere, with 1px lines',
      motionSpec: '600ms cubic-bezier(0.22, 1, 0.36, 1), slow fades only',
      direction: [
        'One framed photo in the center, and words on each side of it. The margins are larger than the content needs.',
        'Headings are in a light, refined serif at a large size. Labels are small and in sentence case.',
        'Ivory, black, and the colors in the photo. If the brand has a metal color, use it once on each page.',
        'One action on each screen. No sale badges, countdowns, or stars.',
      ],
      displayFont: 'Cormorant Garamond 500', bodyFont: 'Jost 400 to 500',
      displayCss: '"Cormorant Garamond", Garamond, serif', bodyCss: '"Jost", sans-serif',
      fontImport: google('family=Cormorant+Garamond:wght@500&family=Jost:wght@400;500'),
      trackingSpec: '-0.01em on headings, 0.02em on labels', leadingSpec: '1 headings, 1.55 body',
    },
  },
  bold: {
    colors: (p) => ({ bg: p.accent, surface: mix(p.accent, '#000000', 0.28), accent: '#FFFFFF', ink: '#FFFFFF', muted: '#F6ECEC', border: 'rgba(255,255,255,0.4)' }),
    photo: 'cut out on a flat block of a light color, large, and cropped by the edge of the block',
    look: {
      mode: 'dark',
      radiusPx: 0,
      radiusSpec: '0 everywhere',
      motionSpec: '120ms ease-out; colors swap at once',
      direction: [
        'The brand color fills the screen, and the headline fills the width. Use heavy, condensed capitals in two or three lines.',
        'One flat block in a light color holds the photo, and touches the edge of the screen.',
        'Choices are thick blocks of equal size. The chosen one is white.',
        'Two colors, black, and white. No gradients, no shadows, and no thin text.',
      ],
      displayFont: 'Anton 400', bodyFont: 'Archivo 500 to 700',
      displayCss: '"Anton", Impact, sans-serif', bodyCss: '"Archivo", sans-serif',
      fontImport: google('family=Anton&family=Archivo:wght@500;600;700'),
      trackingSpec: '0 on headings', leadingSpec: '0.98 headings, 1.4 body',
    },
  },
  playful: {
    colors: (p) => ({ bg: mix(p.glow, '#FFFFFF', 0.5), surface: '#FFFFFF', accent: p.accent, ink: mix(p.ink, '#000000', 0.25), muted: mix(p.ink, '#FFFFFF', 0.12), border: mix(p.ink, '#000000', 0.25) }),
    photo: 'in a round or uneven shape, as if it was cut out with scissors and stuck on the page',
    look: {
      mode: 'light',
      radiusPx: 20,
      radiusSpec: '20px cards, 999px buttons, 2px outlines',
      motionSpec: '320ms cubic-bezier(0.34, 1.56, 0.64, 1); a sticker turns a little when its words change',
      direction: [
        'A light, happy background color, round heavy type, and dark outlines of 2px.',
        'The answer is a sticker that sits at an angle over the photo. Use one sticker on each screen, not five.',
        'Buttons have a solid edge below them and go down when people press them.',
        'Write as people talk. A joke can replace a label, but never a price, an error, or a warning.',
      ],
      displayFont: 'Bagel Fat One 400', bodyFont: 'Nunito 600 to 800',
      displayCss: '"Bagel Fat One", "Arial Rounded MT Bold", sans-serif', bodyCss: '"Nunito", sans-serif',
      fontImport: google('family=Bagel+Fat+One&family=Nunito:wght@600;700;800'),
      trackingSpec: '-0.01em on headings', leadingSpec: '1.02 headings, 1.45 body',
    },
  },
  vibrant: {
    colors: (p) => ({ bg: p.glow, surface: '#FFFFFF', accent: p.accent, ink: mix(p.ink, '#000000', 0.35), muted: mix(p.ink, '#000000', 0.1), border: 'rgba(0,0,0,0.18)' }),
    photo: 'on a backdrop of one strong, flat color, with the same light and the same size for every object',
    look: {
      mode: 'light',
      radiusPx: 0,
      radiusSpec: '0 on color blocks, 999px on buttons',
      motionSpec: '260ms cubic-bezier(0.22, 1, 0.36, 1); a block changes color, and nothing moves',
      direction: [
        'The page is made of flat blocks of strong color that touch each other. There are no gaps and no cards.',
        'Use two colors from the brand and one dark color. Each block has one job: the headline, the photo, or the answer.',
        'The photo stands on a color, not on white.',
        'Type is plain and medium in weight, so that the color does the work. Check the contrast on every block.',
      ],
      displayFont: 'Familjen Grotesk 700', bodyFont: 'Familjen Grotesk 400 to 600',
      displayCss: '"Familjen Grotesk", sans-serif', bodyCss: '"Familjen Grotesk", sans-serif',
      fontImport: google('family=Familjen+Grotesk:wght@400;500;600;700'),
      trackingSpec: '-0.03em on headings', leadingSpec: '1 headings, 1.45 body',
    },
  },
  retro: {
    colors: (p) => ({ bg: '#F7E9CB', surface: '#FFF8E8', accent: mix(p.accent, '#B8431A', 0.45), ink: '#3B2115', muted: '#6E4C37', border: 'rgba(59,33,21,0.28)' }),
    photo: 'in a circle in front of wide colored stripes, in warm light, like a print from 1974',
    look: {
      mode: 'light',
      radiusPx: 16,
      radiusSpec: '16px panels, 16px tabs and buttons, full circles for photos',
      motionSpec: '240ms ease-in-out; stripes do not move',
      direction: [
        'Warm cream, brown text, and three warm stripes that bend around the photo. Use the stripes one time on each page.',
        'Headings are in a fat, soft serif from the 1970s. Keep them short.',
        'Choices are round tabs, like the buttons of an old radio. The chosen one is filled.',
        'Take one period and stay in it. Do not mix a 1950s script with 1980s neon.',
      ],
      displayFont: 'Caprasimo 400', bodyFont: 'DM Sans 400 to 600',
      displayCss: '"Caprasimo", "Cooper Black", serif', bodyCss: '"DM Sans", sans-serif',
      fontImport: google('family=Caprasimo&family=DM+Sans:wght@400;500;600'),
      trackingSpec: '-0.015em on headings', leadingSpec: '1 headings, 1.5 body',
    },
  },
  vintage: {
    colors: (p) => ({ bg: '#EADFC6', surface: '#F3EAD6', accent: mix(p.ink, '#2A1E12', 0.35), ink: '#2C2116', muted: '#62523D', border: '#2C2116' }),
    photo: 'in one brown ink, in an oval, like an old print. Use real old photos of the place if the business has them',
    look: {
      mode: 'light',
      radiusPx: 0,
      radiusSpec: '0 on frames, ovals for photos',
      motionSpec: '200ms ease-out, opacity only',
      direction: [
        'The page is a printed card: aged paper, a double line around it, and everything centered.',
        'Headings are in an old book face with its rough edges. Use at most three sizes.',
        'Choices are a printed list, with dots between the name and the answer.',
        'The age must be true. Show the real year, place, and people, or leave them out.',
      ],
      displayFont: 'IM Fell English 400', bodyFont: 'Old Standard TT 400 to 700',
      displayCss: '"IM Fell English", "Times New Roman", serif', bodyCss: '"Old Standard TT", "Times New Roman", serif',
      fontImport: google('family=IM+Fell+English&family=Old+Standard+TT:wght@400;700'),
      trackingSpec: '0', leadingSpec: '1.02 headings, 1.4 body',
    },
  },
  classic: {
    colors: (p) => ({ bg: '#FFFFFF', surface: '#F5F3EE', accent: p.ink, ink: '#22201D', muted: '#5B5751', border: 'rgba(34,32,29,0.24)' }),
    photo: 'in a plain rectangle with a caption under it. Show the place, the people, or the work, in normal light',
    look: {
      mode: 'light',
      radiusPx: 2,
      radiusSpec: '2px on buttons, 0 on photos',
      motionSpec: '150ms ease-out, colors only',
      direction: [
        'The name is at the top in a dark band, and the page sections are in a row below it. Nothing is hidden behind a menu icon on a large screen.',
        'Facts come first: what it is, when, where, and how much. They are in a table with lines.',
        'Headings are in a sturdy book serif at a moderate size, aligned left.',
        'Links have a line under them, and buttons look like buttons. No new ideas in the navigation.',
      ],
      displayFont: 'Libre Baskerville 700', bodyFont: 'Source Serif 4 400 to 600',
      displayCss: '"Libre Baskerville", Baskerville, serif', bodyCss: '"Source Serif 4", Georgia, serif',
      fontImport: google('family=Libre+Baskerville:wght@700&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600'),
      trackingSpec: '-0.01em on headings', leadingSpec: '1.2 headings, 1.5 body',
    },
  },
  artisanal: {
    colors: (p) => ({ bg: '#EBE0CD', surface: '#F6EFE2', accent: mix(p.accent, '#5B3A22', 0.35), ink: '#35281C', muted: '#665440', border: 'rgba(53,40,28,0.3)' }),
    photo: 'with uneven edges, like torn paper, on a natural texture. Show hands, tools, and the thing half made',
    look: {
      mode: 'light',
      radiusPx: 4,
      radiusSpec: 'Uneven edges on photos, 4px on buttons',
      motionSpec: '300ms ease-out; a drawn line appears from left to right',
      direction: [
        'The background is oat or clay with a light paper grain. Nothing is pure white.',
        'Small marks are drawn by hand: a line under a word, and a ring around the chosen answer. Use one pen for all of them.',
        'Headings are in a warm, sturdy serif. Short notes are in handwriting, and facts are not.',
        'Say who made it, from what, and when. Names and dates do more than the word "handmade".',
      ],
      displayFont: 'Young Serif 400', bodyFont: 'Karla 400 to 600',
      displayCss: '"Young Serif", Georgia, serif', bodyCss: '"Karla", sans-serif',
      fontImport: google('family=Young+Serif&family=Karla:wght@400;500;600&family=Caveat:wght@600'),
      trackingSpec: '-0.01em on headings', leadingSpec: '1.08 headings, 1.5 body',
    },
  },
  corporate: {
    colors: () => ({ bg: '#FFFFFF', surface: '#F0F5FB', accent: '#0B4EA2', ink: '#14233A', muted: '#4D5C72', border: 'rgba(20,35,58,0.18)' }),
    photo: 'beside the form, bright and even, on a pale blue backdrop. Show real staff in their work clothes',
    look: {
      mode: 'light',
      radiusPx: 10,
      radiusSpec: '10px form panel, 6px fields and buttons',
      motionSpec: '150ms ease-out',
      direction: [
        'The first screen has a form that people can finish in under a minute. It is on a white panel over a pale blue area.',
        'A thin dark bar at the top has the phone number or the hours.',
        'Put proof next to the button: a real rating with its source, a license number, or a guarantee with its terms.',
        'One blue, white, and dark navy text. Use a second color only for a warning.',
      ],
      displayFont: 'Figtree 700', bodyFont: 'Figtree 400 to 600',
      displayCss: '"Figtree", sans-serif', bodyCss: '"Figtree", sans-serif',
      fontImport: google('family=Figtree:wght@400;500;600;700'),
      trackingSpec: '-0.02em on headings', leadingSpec: '1.12 headings, 1.5 body',
    },
  },
  clinical: {
    colors: () => ({ bg: '#FFFFFF', surface: '#F4F6F6', accent: '#111314', ink: '#111314', muted: '#575D60', border: 'rgba(17,19,20,0.2)' }),
    photo: 'straight on, in even white light, beside a scale that shows its real size',
    look: {
      mode: 'light',
      radiusPx: 0,
      radiusSpec: '0 everywhere',
      motionSpec: '180ms linear for bars, and no other motion',
      direction: [
        'White, black, and the color of the object. The page reads like the label on a laboratory bottle.',
        'Data is the design: a table of names, amounts, and what each one does. Numbers line up.',
        'The photo has a scale beside it, with real units.',
        'Every claim has a number, a unit, and a source. If there is no source, do not make the claim.',
      ],
      displayFont: 'Schibsted Grotesk 500', bodyFont: 'Schibsted Grotesk 400 to 500',
      displayCss: '"Schibsted Grotesk", sans-serif', bodyCss: '"Schibsted Grotesk", sans-serif',
      fontImport: google('family=Schibsted+Grotesk:wght@400;500'),
      trackingSpec: '-0.02em on headings', leadingSpec: '1.1 headings, 1.45 body',
    },
  },
  'dark-moody': {
    colors: (p) => ({ bg: p.night, surface: mix(p.night, '#FFFFFF', 0.07), accent: p.glow, ink: '#F4EFE8', muted: '#BDB4A9', border: 'rgba(244,239,232,0.2)' }),
    photo: 'in a dim room with one warm light, so that a part of the object stays in the dark. The photo fills the screen',
    look: {
      mode: 'dark',
      radiusPx: 0,
      radiusSpec: '999px on buttons, 0 on cards and photos',
      motionSpec: '500ms ease-out fades',
      direction: [
        'The dim photo fills the screen, and the words are centered over its darkest parts.',
        'Near-black with a warm tint, never pure black. Text is warm white.',
        'One light color, like a lamp in the room. It is on the main button and the chosen answer only.',
        'Headings are in an elegant serif at a moderate size. The mood comes from the photo, not from effects.',
      ],
      displayFont: 'Gilda Display 400', bodyFont: 'Mulish 400 to 600',
      displayCss: '"Gilda Display", Georgia, serif', bodyCss: '"Mulish", sans-serif',
      fontImport: google('family=Gilda+Display&family=Mulish:wght@400;500;600'),
      trackingSpec: '0', leadingSpec: '1.12 headings, 1.55 body',
    },
  },
  industrial: {
    colors: () => ({ bg: '#DCDDD8', surface: '#E8E9E5', accent: '#FF5A1F', ink: '#151614', muted: '#4B4D48', border: '#151614' }),
    photo: 'without color, straight on, in a square cell, with a number that says which part it is',
    look: {
      mode: 'light',
      radiusPx: 0,
      radiusSpec: '0 everywhere, with 1px solid lines',
      motionSpec: '80ms linear; states switch like a relay',
      direction: [
        'The page is one grid of cells with solid 1px lines. Every cell has one thing in it, and no cell is empty for decoration.',
        'Warm gray, black, and one signal color. The signal marks the chosen part and the main button.',
        'Use a mono font for codes, sizes, and numbers only. Sentences are in a plain sans.',
        'Codes must be real: a part number, a size, or a step. Do not invent serial numbers as decoration.',
      ],
      displayFont: 'Archivo 600', bodyFont: 'Archivo 400 to 600',
      displayCss: '"Archivo", sans-serif', bodyCss: '"Archivo", sans-serif',
      fontImport: google('family=Archivo:wght@400;500;600&family=Martian+Mono:wght@400;500'),
      trackingSpec: '-0.025em on headings', leadingSpec: '1.02 headings, 1.4 body',
    },
  },
};

/** A look ID from a link, a saved bag, or an API call, or null. Old IDs give the new one. */
export function readLookId(id: unknown): IndustryLookId | null {
  if (typeof id !== 'string') return null;
  return INDUSTRY_LOOKS.find((look) => look.id === id)?.id ?? (Object.hasOwn(OLD_LOOK_IDS, id) ? OLD_LOOK_IDS[id] : null);
}
export const lookName = (id: IndustryLookId) => INDUSTRY_LOOKS.find((look) => look.id === id)?.name ?? id;

/** The looks to show for one template, in order. A look from a link stays in the list, also when the trade does not often use it. */
export function looksFor(industry: Industry, current?: IndustryLookId) {
  const ids = industry.styles.map((style) => style.id);
  return INDUSTRY_LOOKS.filter((look) => ids.includes(look.id) || look.id === current);
}

/** The wanted look if this template can show it. Only some templates have a drawing. */
export const lookOr = (industry: Industry, wanted: IndustryLookId | null | undefined): IndustryLookId =>
  wanted && (wanted !== 'illustrated' || industry.styles.some((style) => style.id === 'illustrated')) ? wanted : industry.defaultLook;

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

/** A template with no drawing of its own takes `look` and `images` from its default look. */
export function template(entry: Omit<Industry, 'look' | 'images'>): Industry {
  return withLook({ ...entry, images: '' } as unknown as Industry, entry.defaultLook);
}
