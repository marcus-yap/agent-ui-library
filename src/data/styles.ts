import type { LayoutBlueprint, StyleKit } from '../types/catalog';

export const OKLCH_HUE_PRESETS = [
  { id: 'apple-blue', label: 'Apple Blue', hue: 252, chroma: 0.19 },
  { id: 'stripe-indigo', label: 'Stripe Indigo', hue: 274, chroma: 0.2 },
  { id: 'safety-orange', label: 'Safety Orange', hue: 40, chroma: 0.22 },
  { id: 'editorial-forest', label: 'Forest Green', hue: 156, chroma: 0.14 },
  { id: 'warm-stone', label: 'Warm Stone', hue: 75, chroma: 0.03 },
  { id: 'crimson', label: 'Crimson Signal', hue: 25, chroma: 0.21 },
];

export const CONTRAST_PRESET_PAIRS = [
  { label: 'Apple Light', fg: '#1D1D1F', bg: '#FFFFFF' },
  { label: 'Apple Blue Link', fg: '#0066CC', bg: '#FFFFFF' },
  { label: 'Muted Light', fg: '#6E6E73', bg: '#FFFFFF' },
  { label: 'Dark Primary', fg: '#E4E4E7', bg: '#161617' },
  { label: 'Dark Muted', fg: '#A1A1A6', bg: '#1D1D1F' },
  { label: 'Fail Sample', fg: '#9CA3AF', bg: '#FFFFFF' },
];

export const STYLE_KITS: StyleKit[] = [
  {
    id: 'apple-hig-clean',
    name: 'Apple HIG Clean',
    vibe: 'Calm · Optical · Native',
    summary: 'Pure system sans typography, white/cool-gray surfaces, translucent floating chrome, and one disciplined blue accent.',
    fontPair: 'SF Pro Display / SF Pro Text + SF Mono',
    radiusSpec: '8px controls · 16–18px cards · 9999px pills',
    motionSpec: '220ms cubic-bezier(0.22, 1, 0.36, 1)',
    defaultDark: undefined,
    previewKind: 'apple-hig',
    displayFontCss: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif',
    bodyFontCss: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif',
    radiusPx: 16,
    light: { bg: '#FFFFFF', surface: '#F5F5F7', accent: '#0071E3', ink: '#1D1D1F', muted: '#6E6E73', border: 'rgba(0,0,0,0.08)' },
    dark: { bg: '#161617', surface: '#1D1D1F', accent: '#2997FF', ink: '#F5F5F7', muted: '#A1A1A6', border: 'rgba(255,255,255,0.1)' },
    designMdPrompt: `Adopt an Apple HIG Clean aesthetic:
- Typography: Pure system sans (-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif) with -0.03em display tracking, 1.47 body leading, tabular-nums on numbers.
- Colors: Light #FFFFFF canvas / #F5F5F7 subtle surface / #1D1D1F ink / #0071E3 accent; Dark #161617 canvas / #1D1D1F surface / #F5F5F7 ink / #2997FF accent.
- Surfaces: Unboxed reading layouts; apply blur(20px) saturate(180%) strictly to floating navigation chrome with solid prefers-reduced-transparency fallbacks.
- Radii & Motion: 8px inputs, 16-18px stages, capsule pills; 220ms ease-out transitions.`,
    cssTokens: `:root { --bg:#ffffff; --surface:#f5f5f7; --ink:#1d1d1f; --muted:#6e6e73; --accent:#0071e3; --border:rgba(0,0,0,0.08); --radius:16px; }
.dark { --bg:#161617; --surface:#1d1d1f; --ink:#f5f5f7; --muted:#a1a1a6; --accent:#2997ff; --border:rgba(255,255,255,0.1); }`,
    tags: ['apple', 'hig', 'clean', 'native', 'light', 'dark', 'sf-pro'],
  },
  {
    id: 'linear-obsidian',
    name: 'Linear Obsidian',
    vibe: 'Sharp · Keyboard-First · Dark',
    summary: 'Disciplined dark luminance ladder framed by translucent white hairlines and quiet cool-indigo focus states.',
    fontPair: 'Inter + JetBrains Mono (IDs only)',
    radiusSpec: '6px controls · 10px panels · 1px hairlines',
    motionSpec: '140ms ease-out · 0ms on row selection',
    defaultDark: true,
    previewKind: 'linear-dark',
    displayFontCss: '"Inter", system-ui, sans-serif',
    bodyFontCss: '"Inter", system-ui, sans-serif',
    radiusPx: 10,
    light: { bg: '#0B0C0E', surface: '#141518', accent: '#5E6AD2', ink: '#F7F8F8', muted: '#94969E', border: 'rgba(255,255,255,0.09)' },
    designMdPrompt: `Adopt a Linear Obsidian developer-tool aesthetic:
- Colors: Step surface luminance upward (#0B0C0E canvas -> #141518 panel -> #1E1F24 hover). Soft #F7F8F8 primary ink, #94969E metadata, single #5E6AD2 accent.
- Borders: Translucent 9% white hairlines instead of opaque gray strokes.
- Density & Ergonomics: Compact 13px UI rows, tabular-nums on IDs/dates, visible shortcut keycaps, ⌘K command menu, and instant 0ms row highlighting.
- Avoid neon cyan/purple glows or heavy drop shadows.`,
    cssTokens: `:root { --bg:#0b0c0e; --surface:#141518; --elev:#1e1f24; --ink:#f7f8f8; --muted:#94969e; --accent:#5e6ad2; --border:rgba(255,255,255,0.09); --radius:10px; }`,
    tags: ['linear', 'dark', 'obsidian', 'saas', 'devtool', 'keyboard'],
  },
  {
    id: 'swiss-braun',
    name: 'Swiss / Braun Utilitarian',
    vibe: 'Matte · Exact · Signal Accent',
    summary: 'Industrial matte gray framing stark flat white cards, exact 4px alignment, and one unmistakable safety-orange signal.',
    fontPair: 'Inter / Helvetica Neue + IBM Plex Mono (specs)',
    radiusSpec: '2px tags · 6px controls · 0 shadows',
    motionSpec: '120ms mechanical ease-out',
    previewKind: 'swiss-braun',
    displayFontCss: '"Helvetica Neue", "Inter", sans-serif',
    bodyFontCss: '"Inter", "Helvetica Neue", sans-serif',
    radiusPx: 4,
    light: { bg: '#EBEBEB', surface: '#FFFFFF', accent: '#FF5500', ink: '#111111', muted: '#595959', border: 'rgba(0,0,0,0.14)' },
    designMdPrompt: `Adopt a Swiss / Braun Utilitarian aesthetic:
- Colors: Matte #EBEBEB canvas, flat stark #FFFFFF frames, #111111 ink, #595959 muted copy, single #FF5500 safety-orange accent strictly for primary triggers/active states.
- Structure: Exact 4px grid alignment, crisp 1px hairline rules, zero drop shadows, zero gradients, zero glass blur.
- Typography: Tight neutral sans headings paired with tabular-nums mono strictly for technical specs and measurements.`,
    cssTokens: `:root { --bg:#ebebeb; --surface:#ffffff; --ink:#111111; --muted:#595959; --accent:#ff5500; --border:rgba(0,0,0,0.14); --radius:4px; }`,
    tags: ['swiss', 'braun', 'industrial', 'utilitarian', 'orange', 'grid'],
  },
  {
    id: 'stripe-editorial',
    name: 'Stripe Editorial Press',
    vibe: 'Warm Paper · Literary · Crisp',
    summary: 'Bookish pale parchment surfaces, heritage navy ink, classical serif display titles, and unhurried whitespace.',
    fontPair: 'Newsreader / Georgia + Inter',
    radiusSpec: '4px rules · 8px frames · hairline dividers',
    motionSpec: '260ms cubic-bezier(0.22, 1, 0.36, 1)',
    previewKind: 'editorial-press',
    displayFontCss: '"Newsreader", Georgia, serif',
    bodyFontCss: '"Inter", system-ui, sans-serif',
    radiusPx: 6,
    light: { bg: '#F4F1EA', surface: '#FAF8F4', accent: '#1E3A5F', ink: '#1D1C1A', muted: '#5E5B55', border: 'rgba(29,28,26,0.12)' },
    designMdPrompt: `Adopt a Stripe Editorial Press aesthetic:
- Colors: Warm parchment #F4F1EA canvas, #FAF8F4 elevated paper, #1D1C1A charcoal ink, #5E5B55 secondary copy, single deep heritage navy #1E3A5F accent.
- Typography: Classical serif display titles with gentle tight tracking; crisp readable sans body capped at 62ch measure with 1.6 leading.
- Avoid SaaS clichés: zero glow, zero eyebrow pills, zero 3-column icon boxes. Use hairline rules and vertical rhythm.`,
    cssTokens: `:root { --bg:#f4f1ea; --surface:#faf8f4; --ink:#1d1c1a; --muted:#5e5b55; --accent:#1e3a5f; --border:rgba(29,28,26,0.12); --radius:6px; }`,
    tags: ['editorial', 'press', 'serif', 'warm', 'paper', 'navy'],
  },
  {
    id: 'japandi-warm',
    name: 'Japandi Warm Stone',
    vibe: 'Serene · Natural · Spacious',
    summary: 'Soft stone off-whites, muted earthy moss accent, generous margins, and quiet low-contrast calm.',
    fontPair: 'Cormorant Garamond / Instrument Sans (clean weight)',
    radiusSpec: '10px buttons · 18px soft frames',
    motionSpec: '320ms gentle ease-out · zero bounce',
    previewKind: 'japandi-stone',
    displayFontCss: '"Cormorant Garamond", Georgia, serif',
    bodyFontCss: '"Instrument Sans", "Inter", sans-serif',
    radiusPx: 18,
    light: { bg: '#F7F5F0', surface: '#FFFFFF', accent: '#3F5E4D', ink: '#252422', muted: '#69655E', border: 'rgba(37,36,34,0.09)' },
    designMdPrompt: `Adopt a Japandi Warm Stone aesthetic:
- Colors: Soft stone #F7F5F0 canvas, #FFFFFF quiet cards, #252422 ink, #69655E warm gray metadata, restrained forest-moss #3F5E4D accent.
- Layout: Double the whitespace you think you need; keep each section to one focal subject and short sentence-case headings.
- Motion: Slow, grounded 280-340ms ease-out fades and shifts with zero overshoot or bounce.`,
    cssTokens: `:root { --bg:#f7f5f0; --surface:#ffffff; --ink:#252422; --muted:#69655e; --accent:#3f5e4d; --border:rgba(37,36,34,0.09); --radius:18px; }`,
    tags: ['japandi', 'calm', 'stone', 'forest', 'minimal', 'warm'],
  },
  {
    id: 'architectural-mono',
    name: 'Architectural Monochrome',
    vibe: 'Stark · Crisp · Zero-Noise',
    summary: 'Pure black-and-white contrast hierarchy where color appears only to encode semantic status or focus.',
    fontPair: 'Geist / Inter + Geist Mono',
    radiusSpec: '6px controls · 12px cards · sharp hairlines',
    motionSpec: '160ms ease-out',
    previewKind: 'arch-mono',
    displayFontCss: '"Inter", system-ui, sans-serif',
    bodyFontCss: '"Inter", system-ui, sans-serif',
    radiusPx: 12,
    light: { bg: '#FFFFFF', surface: '#FAFAFA', accent: '#000000', ink: '#111111', muted: '#666666', border: 'rgba(0,0,0,0.09)' },
    dark: { bg: '#0A0A0A', surface: '#141414', accent: '#FFFFFF', ink: '#EDEDED', muted: '#888888', border: 'rgba(255,255,255,0.1)' },
    designMdPrompt: `Adopt an Architectural Monochrome aesthetic:
- Colors: Pure #FFFFFF / #FAFAFA light (or #0A0A0A / #141414 dark). Primary CTA uses inverted high-contrast monochrome ink. Reserve chromatic hue strictly for semantic status (success, error, warning, info).
- Layout: Crisp exposed structural hairlines, generous padding, zero decorative gradients or ambient blobs.
- Controls: Width-locked loading buttons and razor-sharp focus-visible rings.`,
    cssTokens: `:root { --bg:#ffffff; --surface:#fafafa; --ink:#111111; --muted:#666666; --accent:#000000; --border:rgba(0,0,0,0.09); --radius:12px; }
.dark { --bg:#0a0a0a; --surface:#141414; --ink:#ededed; --muted:#888888; --accent:#ffffff; --border:rgba(255,255,255,0.1); }`,
    tags: ['monochrome', 'vercel', 'minimal', 'stark', 'black-white'],
  },
  {
    id: 'expressive-consumer',
    name: 'Expressive Cobalt',
    vibe: 'Friendly · Tactile · Bright',
    summary: 'Airy cream-white canvas anchored by one confident cobalt accent and joyful rounded pill ergonomics.',
    fontPair: 'Plus Jakarta Sans / SF Pro Rounded + Inter',
    radiusSpec: '14px cards · 9999px primary actions',
    motionSpec: '280ms spring / cubic-bezier(0.34, 1.4, 0.64, 1)',
    previewKind: 'cobalt-consumer',
    displayFontCss: '"Plus Jakarta Sans", "Inter", sans-serif',
    bodyFontCss: '"Inter", system-ui, sans-serif',
    radiusPx: 18,
    light: { bg: '#FAF9F6', surface: '#FFFFFF', accent: '#2E4BFF', ink: '#14151A', muted: '#60636F', border: 'rgba(20,21,26,0.08)' },
    designMdPrompt: `Adopt an Expressive Cobalt consumer-app aesthetic:
- Colors: Clean off-white #FAF9F6 canvas, crisp #FFFFFF sheets, #14151A ink, bold cobalt #2E4BFF primary buttons.
- Controls: Generous 48px tap targets, rounded-full CTAs, soft layered elevation on sheets and floating docks.
- Motion: Tactile spring overshoot strictly on switches, pops, and tray reveals (320ms or less).`,
    cssTokens: `:root { --bg:#faf9f6; --surface:#ffffff; --ink:#14151a; --muted:#60636f; --accent:#2e4bff; --border:rgba(20,21,26,0.08); --radius:18px; }`,
    tags: ['consumer', 'mobile', 'cobalt', 'friendly', 'spring', 'arc'],
  },
  {
    id: 'neo-brutalist-zine',
    name: 'Neo-Brutalist Zine',
    vibe: 'Loud · Hard-Shadow · Print',
    summary: 'Sunlit newsprint canvas, thick 2px ink borders, solid 4px offset shadows, and unapologetic magenta/acid-yellow pop.',
    fontPair: 'Space Grotesk + IBM Plex Mono',
    radiusSpec: '2px sharp blocks · 2px ink borders · 4px offset shadow',
    motionSpec: '110ms crisp snap (translate 2px, 2px on press)',
    previewKind: 'brutalist',
    displayFontCss: '"Space Grotesk", sans-serif',
    bodyFontCss: '"IBM Plex Mono", ui-monospace, monospace',
    radiusPx: 2,
    light: { bg: '#F6F0D8', surface: '#FFFFFF', accent: '#FF2E93', ink: '#111111', muted: '#3D3B34', border: '#111111' },
    designMdPrompt: `Adopt a Neo-Brutalist Zine aesthetic:
- Colors: Warm newsprint #F6F0D8 canvas, stark #FFFFFF blocks, pure #111111 2px borders, high-energy #FF2E93 primary CTA (with #FFE600 secondary sticker accent).
- Shadows: Solid un-blurred offset shadows (4px 4px 0 #111111) that collapse to 2px 2px 0 on active press.
- Typography: Bold Space Grotesk headings paired with punchy IBM Plex Mono stickers and labels.`,
    cssTokens: `:root { --bg:#f6f0d8; --surface:#ffffff; --ink:#111111; --muted:#3d3b34; --accent:#ff2e93; --sticker:#ffe600; --border:#111111; --shadow:4px 4px 0 #111111; --radius:2px; }`,
    tags: ['brutalist', 'zine', 'gumroad', 'bold', 'shadow', 'print', 'space-grotesk'],
  },
  {
    id: 'tactile-clay-3d',
    name: 'Tactile Soft 3D',
    vibe: 'Playful · Pillowy · Pressable',
    summary: 'Warm oat surface with plush rounded cards, chunky 3D bottom-bevel buttons, and cheerful coral energy.',
    fontPair: 'Plus Jakarta Sans + Inter',
    radiusSpec: '20–24px cards · 16px chunky bevel buttons',
    motionSpec: '240ms bouncy spring · 3px physical press drop',
    previewKind: 'clay3d',
    displayFontCss: '"Plus Jakarta Sans", sans-serif',
    bodyFontCss: '"Inter", system-ui, sans-serif',
    radiusPx: 22,
    light: { bg: '#FAF6F0', surface: '#FFFFFF', accent: '#FF6B4A', ink: '#2B2420', muted: '#6E625B', border: 'rgba(43,36,32,0.1)' },
    designMdPrompt: `Adopt a Tactile Soft 3D consumer aesthetic (Duolingo / playful learning tone):
- Colors: Warm oat #FAF6F0 canvas, plush #FFFFFF 22px cards, espresso #2B2420 ink, juicy coral #FF6B4A primary action (paired with #1CA39A progress teal).
- Controls: Chunky pressable buttons using border-b-4 darker shade that physically drops 3px on :active.
- Typography: Friendly Plus Jakarta Sans bold headings; clear 48px+ touch targets.`,
    cssTokens: `:root { --bg:#faf6f0; --surface:#ffffff; --ink:#2b2420; --muted:#6e625b; --accent:#ff6b4a; --accent-depth:#d94b2d; --teal:#1ca39a; --radius:22px; }`,
    tags: ['clay', '3d', 'playful', 'consumer', 'duolingo', 'coral', 'rounded'],
  },
  {
    id: 'luxury-maison',
    name: 'Luxury Maison Editorial',
    vibe: 'Ivory · Razor 0px · Haute',
    summary: 'Museum-grade ivory parchment, razor 0px corners, ultra-refined serif spacing, and restrained champagne bronze accents.',
    fontPair: 'Cormorant Garamond + Instrument Sans',
    radiusSpec: '0px razor corners · 1px whisper hairlines',
    motionSpec: '420ms unhurried cubic-bezier(0.22, 1, 0.36, 1)',
    previewKind: 'maison',
    displayFontCss: '"Cormorant Garamond", Georgia, serif',
    bodyFontCss: '"Instrument Sans", sans-serif',
    radiusPx: 0,
    light: { bg: '#F9F7F3', surface: '#FFFFFF', accent: '#9E7B47', ink: '#1B1815', muted: '#6D655A', border: 'rgba(27,24,21,0.13)' },
    dark: { bg: '#131110', surface: '#1B1816', accent: '#C8A56C', ink: '#F4F0E8', muted: '#A3998B', border: 'rgba(244,240,232,0.14)' },
    designMdPrompt: `Adopt a Luxury Maison Editorial aesthetic:
- Colors: Warm ivory #F9F7F3 (or deep espresso #131110 in dark mode), stark #1B1815 ink, muted taupe #6D655A metadata, single brushed champagne-bronze #9E7B47 accent.
- Geometry: Strictly 0px razor corners across buttons, cards, and frames; zero drop shadows, zero rounded pills.
- Typography & Pace: Tall Cormorant Garamond headings, expansive negative space, and slow 420ms ease-out fades.`,
    cssTokens: `:root { --bg:#f9f7f3; --surface:#ffffff; --ink:#1b1815; --muted:#6d655a; --accent:#9e7b47; --border:rgba(27,24,21,0.13); --radius:0px; }
.dark { --bg:#131110; --surface:#1b1816; --ink:#f4f0e8; --muted:#a3998b; --accent:#c8a56c; --border:rgba(244,240,232,0.14); }`,
    tags: ['luxury', 'maison', 'editorial', 'fashion', 'ivory', 'sharp', 'serif', 'gold'],
  },
  {
    id: 'crt-phosphor',
    name: 'CRT Phosphor Terminal',
    vibe: 'Console · Amber · Monospace',
    summary: 'Deep phosphor obsidian canvas, bracketed monospace readouts, whisper scanlines, and glowing amber status prompts.',
    fontPair: 'JetBrains Mono / IBM Plex Mono',
    radiusSpec: '0–4px corners · ASCII / dashed 1px frames',
    motionSpec: '0ms instant cursor snap · subtle 120ms flicker-free fade',
    defaultDark: true,
    previewKind: 'crt-terminal',
    displayFontCss: '"JetBrains Mono", ui-monospace, monospace',
    bodyFontCss: '"JetBrains Mono", ui-monospace, monospace',
    radiusPx: 4,
    light: { bg: '#0B0F0C', surface: '#111713', accent: '#FFB000', ink: '#FFE29A', muted: '#8B9A8C', border: 'rgba(255,176,0,0.22)' },
    designMdPrompt: `Adopt a CRT Phosphor Terminal aesthetic:
- Colors: Deep obsidian-green #0B0F0C canvas, #111713 console panes, warm amber #FFB000 active prompts/highlights, cream-amber #FFE29A readable text (keeping >=7:1 contrast).
- Structure: Clean monospace alignment, faint 1px amber-tinted hairline frames, ultra-subtle repeating 2px scanline overlay at <4% opacity (never hurting readability).
- Keep interactions crisp and keyboard-first.`,
    cssTokens: `:root { --bg:#0b0f0c; --surface:#111713; --ink:#ffe29a; --muted:#8b9a8c; --accent:#ffb000; --border:rgba(255,176,0,0.22); --radius:4px; }`,
    tags: ['crt', 'terminal', 'phosphor', 'amber', 'retro', 'console', 'mono', 'dark'],
  },
  {
    id: 'spatial-glass-os',
    name: 'Spatial Translucent Glass',
    vibe: 'Atmospheric · Floating · visionOS',
    summary: 'Layered translucent glass panes floating over a deep twilight gradient with crisp specular top edges and capsule chrome.',
    fontPair: 'SF Pro Display / SF Pro Text',
    radiusSpec: '20px floating panes · 9999px glass capsules',
    motionSpec: '300ms airy cubic-bezier(0.22, 1, 0.36, 1)',
    defaultDark: true,
    previewKind: 'spatial-glass',
    displayFontCss: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif',
    bodyFontCss: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif',
    radiusPx: 20,
    light: { bg: '#121826', surface: 'rgba(255,255,255,0.11)', accent: '#64B5FF', ink: '#F5F8FF', muted: '#B8C4DA', border: 'rgba(255,255,255,0.22)' },
    designMdPrompt: `Adopt a Spatial Translucent Glass aesthetic (visionOS / OS 26 inspired):
- Canvas: Deep calm twilight backdrop (#121826 with subtle muted indigo/slate depth — never loud neon magenta).
- Glass panes: Semi-translucent white 10–14% fills with backdrop-filter: blur(28px) saturate(160%), crisp 1px rgba(255,255,255,0.22) rim, and bright top inset specular highlight.
- Accessibility: Always include a solid high-contrast @media (prefers-reduced-transparency: reduce) fallback.`,
    cssTokens: `:root { --bg:#121826; --surface:rgba(255,255,255,0.11); --ink:#f5f8ff; --muted:#b8c4da; --accent:#64b5ff; --border:rgba(255,255,255,0.22); --radius:20px; }`,
    tags: ['spatial', 'visionos', 'glass', 'frosted', 'dark', 'apple', 'capsule'],
  },
  {
    id: 'kinetic-typography',
    name: 'Kinetic Typography',
    vibe: 'Loud · Moving · Type Only',
    summary: 'Headlines that run from edge to edge replace the main photo, and move a little as people scroll.',
    fontPair: 'Anton + Archivo',
    radiusSpec: '0px everywhere',
    motionSpec: '700ms cubic-bezier(0.16, 1, 0.3, 1), tied to scroll or pointer',
    previewKind: 'kinetic-type',
    displayFontCss: '"Anton", Impact, sans-serif',
    bodyFontCss: '"Archivo", system-ui, sans-serif',
    radiusPx: 0,
    light: { bg: '#F1EEE6', surface: '#FFFFFF', accent: '#D4330C', ink: '#121210', muted: '#5A574F', border: 'rgba(18,18,16,0.16)' },
    designMdPrompt: `Adopt the Kinetic Typography look:
- Colors: #F1EEE6 page, #FFFFFF surface, #121210 text, #5A574F secondary text, and #D4330C for the main action.
- Typography: Anton in capitals at 12 to 20vw for one headline on each screen, and Archivo 400 to 600 for the rest.
- Motion: Lines move sideways with the scroll, by 10 to 20% of their width. Use transform only. Nothing loops without an end.
- Reduced motion: Show the lines at their last position. The page must work with no movement.
- Words: Three words or fewer in a moving line. Set long text still, in a normal size.
- Fits agencies, gyms, and fast food. Avoid it where people read or fill in forms.`,
    cssTokens: `:root { --bg:#f1eee6; --surface:#ffffff; --ink:#121210; --muted:#5a574f; --accent:#d4330c; --border:rgba(18,18,16,0.16); --radius:0px; }`,
    tags: ['kinetic', 'typography', 'motion', 'bold', 'agency', 'scroll'],
  },
  {
    id: 'hand-drawn-collage',
    name: 'Hand-Drawn Collage',
    vibe: 'Cut · Taped · Warm',
    summary: 'Paper pieces, tape, and pen marks over a clean layout, as if someone made the page at a kitchen table.',
    fontPair: 'Gaegu + Karla',
    radiusSpec: '0px paper cards, 4px buttons',
    motionSpec: '200ms ease-out, with a turn of 1 to 2 degrees',
    previewKind: 'collage',
    displayFontCss: '"Gaegu", "Comic Sans MS", cursive',
    bodyFontCss: '"Karla", system-ui, sans-serif',
    radiusPx: 0,
    light: { bg: '#F4EFE4', surface: '#FFFFFF', accent: '#C73E1D', ink: '#2B2A27', muted: '#6A655B', border: 'rgba(43,42,39,0.18)' },
    designMdPrompt: `Adopt the Hand-Drawn Collage look:
- Colors: #F4EFE4 page, #FFFFFF surface, #2B2A27 text, #6A655B secondary text, and #C73E1D for the main action.
- Typography: Gaegu 700 for headings and notes of up to eight words, and Karla for all facts, prices, and forms.
- Pieces: Photos and drawings are cut out and turned by 2 to 6 degrees. Use one kind of tape and one pen.
- Layout: The grid below the pieces stays strict, so that text lines up and nothing covers a control.
- Limit: Three pieces on each screen. Draw them for this brand, and do not use a stock set of doodles.
- Fits bakeries, dentists for children, and products for teenagers.`,
    cssTokens: `:root { --bg:#f4efe4; --surface:#ffffff; --ink:#2b2a27; --muted:#6a655b; --accent:#c73e1d; --border:rgba(43,42,39,0.18); --radius:0px; }`,
    tags: ['hand-drawn', 'collage', 'doodle', 'sticker', 'playful', 'craft'],
  },
  {
    id: 'maximalist-color',
    name: 'Maximalist Color',
    vibe: 'Saturated · Patterned · Full',
    summary: 'Five saturated colors with stripes and dots, held together by one strict grid.',
    fontPair: 'Bowlby One + Figtree',
    radiusSpec: '0px blocks that touch',
    motionSpec: '160ms ease-out, color only',
    previewKind: 'maximalist',
    displayFontCss: '"Bowlby One", Impact, sans-serif',
    bodyFontCss: '"Figtree", system-ui, sans-serif',
    radiusPx: 0,
    light: { bg: '#FFF6E0', surface: '#FFFFFF', accent: '#E5127D', ink: '#1F1147', muted: '#54477A', border: '#1F1147' },
    designMdPrompt: `Adopt the Maximalist Color look:
- Colors: #FFF6E0 page, #FFFFFF surface, #1F1147 text, #54477A secondary text, and #E5127D for the main action.
- Colors: Pink #E5127D, orange #FF6A13, yellow #FFD400, mint #7FE0C3, and blue #1FA2FF, with #1F1147 as the only dark color.
- Patterns: Stripes and dots fill whole blocks. Never put text on a pattern.
- Layout: Blocks touch, with no gaps, shadows, or round corners. One grid for the full page.
- Typography: Bowlby One for a short headline, and Figtree for the rest. Text is #1F1147 or white, with 4.5:1 contrast on each color.
- Fits lunch places, skincare for teenagers, and events.`,
    cssTokens: `:root { --bg:#fff6e0; --surface:#ffffff; --ink:#1f1147; --muted:#54477a; --accent:#e5127d; --border:#1f1147; --radius:0px; }`,
    tags: ['maximalist', 'colorful', 'pattern', 'stripes', 'dots', 'vibrant'],
  },
  {
    id: 'art-led-canvas',
    name: 'Art-Led Canvas',
    vibe: 'Painted · Calm · Crisp',
    summary: 'A painted scene frames one sharp product screen, so that the page has a place and not only a feature.',
    fontPair: 'Gloock + Instrument Sans',
    radiusSpec: '10px product panels, 0px art',
    motionSpec: '400ms ease-out fade',
    previewKind: 'art-led',
    displayFontCss: '"Gloock", Georgia, serif',
    bodyFontCss: '"Instrument Sans", system-ui, sans-serif',
    radiusPx: 12,
    light: { bg: '#F3EADB', surface: '#FFFFFF', accent: '#2F4A3F', ink: '#1E2A24', muted: '#566058', border: 'rgba(30,42,36,0.16)' },
    designMdPrompt: `Adopt the Art-Led Canvas look:
- Colors: #F3EADB page, #FFFFFF surface, #1E2A24 text, #566058 secondary text, and #2F4A3F for the main action.
- Art: One painting or drawing for each chapter, made for the brand or free to use. Name the artist on the page.
- Product: One real screen in front of it, on a solid white panel with a soft shadow. Keep the art out of the panel.
- Colors: Take the page color, the ink, and the accent from the art.
- Typography: Gloock for headings on plain areas. Do not put text on busy parts of the art.
- Fits software and agencies. Avoid famous paintings that people know from posters.`,
    cssTokens: `:root { --bg:#f3eadb; --surface:#ffffff; --ink:#1e2a24; --muted:#566058; --accent:#2f4a3f; --border:rgba(30,42,36,0.16); --radius:12px; }`,
    tags: ['art', 'painting', 'illustration', 'saas', 'serif', 'scene'],
  },
  {
    id: 'bento-grid',
    name: 'Bento Grid',
    vibe: 'Rounded · Dense · Clear',
    summary: 'Tiles of different sizes tell a product story in one look, with one fact in each tile.',
    fontPair: 'Onest + Onest',
    radiusSpec: '14px tiles, 20px frame, 8px gaps',
    motionSpec: '220ms cubic-bezier(0.22, 1, 0.36, 1)',
    previewKind: 'bento',
    displayFontCss: '"Onest", system-ui, sans-serif',
    bodyFontCss: '"Onest", system-ui, sans-serif',
    radiusPx: 20,
    light: { bg: '#E9EBEE', surface: '#FFFFFF', accent: '#2456E6', ink: '#14171C', muted: '#575D67', border: 'rgba(20,23,28,0.1)' },
    designMdPrompt: `Adopt the Bento Grid look:
- Colors: #E9EBEE page, #FFFFFF surface, #14171C text, #575D67 secondary text, and #2456E6 for the main action.
- Layout: 5 to 8 tiles on a grid of 4 columns. One tile is double size and holds the main claim. No two rows repeat.
- Content: One fact in each tile: a number, a picture, or a small working control. No icon with a title and two lines of text.
- Order: On a phone, tiles stack in the order of importance, at full width or half width.
- Colors: One dark tile, one accent tile, and white for the others.
- Fits software, hardware, and menus. Do not use it for text that people must read in order.`,
    cssTokens: `:root { --bg:#e9ebee; --surface:#ffffff; --ink:#14171c; --muted:#575d67; --accent:#2456e6; --border:rgba(20,23,28,0.1); --radius:20px; }`,
    tags: ['bento', 'grid', 'tiles', 'saas', 'product', 'dashboard'],
  },
  {
    id: 'interactive-3d',
    name: 'Interactive 3D',
    vibe: 'Tactile · Turnable · Real',
    summary: 'The product is an object that people turn, press, or open on the page.',
    fontPair: 'Sora + Sora',
    radiusSpec: '12px controls',
    motionSpec: 'Follows the hand, then a spring of 300ms',
    previewKind: 'turntable-3d',
    displayFontCss: '"Sora", system-ui, sans-serif',
    bodyFontCss: '"Sora", system-ui, sans-serif',
    radiusPx: 16,
    light: { bg: '#E7ECE8', surface: '#FFFFFF', accent: '#1F6B52', ink: '#17211D', muted: '#54605A', border: 'rgba(23,33,29,0.14)' },
    designMdPrompt: `Adopt the Interactive 3D look:
- Colors: #E7ECE8 page, #FFFFFF surface, #17211D text, #54605A secondary text, and #1F6B52 for the main action.
- Object: One product in 3D, with real materials and one light. It starts in its best position, as a still picture.
- Control: People turn it by drag, and also with a slider or buttons. Keep vertical swipes for the page (touch-action: pan-y).
- Weight: Load the 3D file after the page is ready, under 2 MB. Show a photo first, and keep it if 3D cannot start.
- Words: Put the name of the part beside it when people turn to it.
- Fits speakers, skincare, and hardware. Do not use it for software or services.`,
    cssTokens: `:root { --bg:#e7ece8; --surface:#ffffff; --ink:#17211d; --muted:#54605a; --accent:#1f6b52; --border:rgba(23,33,29,0.14); --radius:16px; }`,
    tags: ['3d', 'product', 'webgl', 'interactive', 'hardware', 'turntable'],
  },
  {
    id: 'pixel-art',
    name: 'Pixel Art',
    vibe: 'Gridded · Small · Exact',
    summary: 'Drawings on a visible pixel grid, with a pixel font for short words and a normal font for the rest.',
    fontPair: 'Pixelify Sans + Work Sans',
    radiusSpec: '0px everywhere',
    motionSpec: 'Steps of 80ms, with no easing',
    previewKind: 'pixel-art',
    displayFontCss: '"Pixelify Sans", monospace',
    bodyFontCss: '"Work Sans", system-ui, sans-serif',
    radiusPx: 0,
    light: { bg: '#E3E6DA', surface: '#F7F8F1', accent: '#3A5A9B', ink: '#1D2230', muted: '#555C6B', border: '#1D2230' },
    designMdPrompt: `Adopt the Pixel Art look:
- Colors: #E3E6DA page, #F7F8F1 surface, #1D2230 text, #555C6B secondary text, and #3A5A9B for the main action.
- Grid: Choose one pixel size, such as 4px. All drawings, lines, and gaps are a whole number of it.
- Drawing: Draw each picture by hand on the grid, with four colors or fewer. Do not run a dither filter over a photo and call it a style.
- Typography: Pixelify Sans from 18px up, for labels of up to four words. Use Work Sans for all other text.
- Motion: Two to four frames in steps. No easing and no blur.
- Fits developer tools, speakers, and agencies with a reason to look back. Avoid it in forms.`,
    cssTokens: `:root { --bg:#e3e6da; --surface:#f7f8f1; --ink:#1d2230; --muted:#555c6b; --accent:#3a5a9b; --border:#1d2230; --radius:0px; }`,
    tags: ['pixel', '8-bit', 'retro', 'dither', 'devtools', 'game'],
  },
];

export const LAYOUT_BLUEPRINTS: LayoutBlueprint[] = [
  {
    id: 'source-list-workspace',
    name: 'Source-List Workspace',
    bestFor: 'Libraries, docs, notes, macOS-style web apps',
    summary: 'Sticky 224px left navigation rail with recessed search paired against a generous unboxed reading/specimen canvas.',
    gridSpec: 'lg:grid-cols-[224px_minmax(0,1fr)] gap-10',
    kind: 'source-list',
    prompt: `Build a macOS-inspired Source-List Workspace layout:
- Left sidebar (224px, sticky, scrollable independently) with a recessed search input and contiguous zero-gap filter rows.
- Right main area with a crisp bottom-hairline header row and spacious 2-column unboxed specimen grid.
- On mobile (<1024px), collapse sidebar filters into a compact disclosure + single horizontal capsule strip.`,
    tailwindSnippet: `<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:grid lg:grid-cols-[224px_minmax(0,1fr)] lg:gap-10 items-start">
  <aside className="hidden lg:block sticky top-20 max-h-[calc(100dvh-96px)] overflow-y-auto space-y-6">...</aside>
  <main className="min-w-0 space-y-6">...</main>
</div>`,
    tags: ['sidebar', 'source-list', 'macos', 'workspace', 'docs'],
  },
  {
    id: 'full-viewport-bento-hero',
    name: 'Full-Viewport Bento Hero',
    bestFor: 'Product hubs, studios, flagship showcases',
    summary: 'Centered optical headline filling 100dvh with a compact 3×2 desktop / 2×3 mobile grid of visual section portals and scroll cue.',
    gridSpec: 'min-h-[100dvh] · grid-cols-2 lg:grid-cols-3',
    kind: 'bento-hero',
    prompt: `Build a Full-Viewport Bento Hero shell:
- Use min-h-[100dvh] flex flex-col justify-between so content breathes cleanly without clipping on short laptops or phones.
- Keep top chrome borderless (wordmark left, circular controls right).
- Present 4-6 concise visual portal cards in grid-cols-2 lg:grid-cols-3 with live miniature previews inside each tile.
- Pair with a gentle scroll-cue button and optional chapter-boundary scroll resistance.`,
    tailwindSnippet: `<section className="min-h-[100dvh] flex flex-col justify-between py-10 px-4">
  <div className="flex-1 flex flex-col justify-center">
    <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-center">...</h1>
    <div className="mt-8 grid grid-cols-2 lg:grid-cols-3 gap-3 max-w-5xl mx-auto w-full">...</div>
  </div>
  <button className="mx-auto text-xs text-neutral-500">Scroll to explore ↓</button>
</section>`,
    tags: ['hero', 'bento', 'viewport', 'landing', 'portal'],
  },
  {
    id: 'split-pane-ide',
    name: 'Three-Pane Inspector IDE',
    bestFor: 'Design tools, editors, email clients, dashboards',
    summary: 'Slim file/nav rail, fluid central canvas or feed, and crisp right-hand property inspector with quiet footer status bar.',
    gridSpec: 'grid-cols-[200px_1fr_280px] + 28px footer bar',
    kind: 'split-ide',
    prompt: `Build a Three-Pane Desktop Workspace shell:
- Left rail (200px): collapsible navigation tree.
- Center stage (1fr, overflow-y-auto): primary content or canvas.
- Right inspector (280px): tabular key-value properties and numeric scrubbers.
- Bottom status bar (28px): quiet background sync status. Add resizable dividers with wide 8px hit rails.`,
    tailwindSnippet: `<div className="h-[100dvh] grid grid-rows-[48px_1fr_28px]">
  <header className="border-b px-4 flex items-center justify-between">...</header>
  <div className="grid md:grid-cols-[200px_minmax(0,1fr)_280px] min-h-0">
    <aside className="hidden md:block border-r overflow-y-auto">...</aside>
    <main className="min-w-0 overflow-y-auto">...</main>
    <aside className="hidden lg:block border-l overflow-y-auto">...</aside>
  </div>
  <footer className="border-t px-3 flex items-center text-[11px]">Synced</footer>
</div>`,
    tags: ['ide', 'split-pane', 'desktop', 'inspector', 'dashboard'],
  },
  {
    id: 'settings-sheet',
    name: 'Grouped Settings Sheet',
    bestFor: 'Preferences, account controls, billing forms',
    summary: 'Single narrow column grouping related rows inside soft elevated surfaces with hairline inner dividers and aligned right controls.',
    gridSpec: 'max-w-2xl · divide-y hairline rows',
    kind: 'settings-sheet',
    prompt: `Build a calm Grouped Settings Sheet layout:
- Cap column width at max-w-2xl centered with generous breathing room.
- Group related controls inside rounded-[14px] subtle surface containers with internal divide-y hairline separators (no box around every row!).
- Keep label + short helper on left, switch/select/button aligned cleanly on right; commit button labels use specific verb+noun text.`,
    tailwindSnippet: `<div className="max-w-2xl mx-auto px-4 space-y-6">
  <section className="rounded-2xl bg-[var(--surface-subtle)] divide-y divide-[var(--ring)]">
    <div className="px-4 py-3.5 flex items-center justify-between gap-4">...</div>
    <div className="px-4 py-3.5 flex items-center justify-between gap-4">...</div>
  </section>
</div>`,
    tags: ['settings', 'forms', 'ios', 'preferences', 'sheet'],
  },
  {
    id: 'editorial-reader',
    name: 'Editorial Reading Column',
    bestFor: 'Articles, release notes, essays, documentation',
    summary: 'Optimal 62–68ch reading width with generous vertical cadence, floating side outline on wide screens, and crisp footnotes.',
    gridSpec: 'max-w-[65ch] · leading-[1.6]',
    kind: 'editorial-reader',
    prompt: `Build an Editorial Reading Column shell:
- Restrict prose width strictly to 62-68 characters (max-w-[65ch]) with 15-17px body text and 1.55-1.65 line height.
- Give H2 headings generous top spacing (mt-12) and subtle hairline breaks; keep interactive figures/demos wider than text when helpful.
- Avoid noisy sidebars or sticky promotional banners.`,
    tailwindSnippet: `<article className="max-w-[65ch] mx-auto px-5 py-12 space-y-6 text-[16px] leading-[1.6]">
  <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">...</h1>
  <p className="text-[var(--ink-muted)]">...</p>
</article>`,
    tags: ['editorial', 'reading', 'article', 'prose', 'typography'],
  },
  {
    id: 'mobile-bottom-dock',
    name: 'Adaptive Glass Island + Mobile Dock',
    bestFor: 'Cross-platform web apps, consumer tools, studios',
    summary: 'Top centered floating glass pill on desktop (≥768px) switching smoothly into a thumb-zone bottom frosted dock + detached search orb on phones.',
    gridSpec: 'Desktop: fixed top-3 · Mobile: fixed bottom-3',
    kind: 'mobile-dock',
    prompt: `Build an Adaptive Glass Island + Mobile Bottom Dock navigation shell:
- Desktop (>=768px): one centered floating frosted-glass pill at top-3 containing home mark, section tabs with sliding active indicator, search trigger, and theme toggle.
- Mobile (<768px): open top canvas + floating bottom frosted dock (icon + short label tabs) paired with a detached 44x44px circular Search orb right beside it, honoring env(safe-area-inset-bottom).
- Stack floating action/pack bars above the dock on mobile.`,
    tailwindSnippet: `{/* Desktop Glass Island */}
<nav className="hidden md:flex fixed top-3 left-1/2 -translate-x-1/2 z-30 rounded-full backdrop-blur-2xl px-2 py-1">...</nav>
{/* Mobile Bottom Dock + Detached Search Orb */}
<div className="md:hidden fixed bottom-[max(12px,env(safe-area-inset-bottom))] inset-x-3 z-30 flex justify-center gap-2">
  <nav className="rounded-full backdrop-blur-2xl px-1.5 py-1 flex items-center gap-0.5">...</nav>
  <button className="w-11 h-11 rounded-full backdrop-blur-2xl shrink-0">🔍</button>
</div>`,
    tags: ['dock', 'glass', 'adaptive', 'mobile', 'ios', 'thumb-zone'],
  },
];
