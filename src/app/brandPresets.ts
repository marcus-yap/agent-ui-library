import type { BrandPresetId } from '../components/BrandCheckoutDrawer';
import type { BrandBagState } from '../types/catalog';

type PresetBag = Omit<BrandBagState, 'customAccent' | 'previewTintOnSite'>;

/** One-tap starter kits in the Brand Checkout. IDs refer to entries in src/data. */
export const BRAND_PRESETS: Record<BrandPresetId, { label: string; bag: PresetBag }> = {
  'apple-native': {
    label: 'Apple Native',
    bag: {
      projectName: 'Native Studio',
      targetPlatform: 'ios',
      colorMode: 'both',
      styleKitId: 'apple-hig-clean',
      fontPairingId: 'sf-pro-native',
      blueprintId: 'mobile-bottom-dock',
      patternIds: ['liquid-glass-control-layer', 'apple-carousel-progress-pill', 'sliding-segmented-control'],
      soundIds: ['micro-click', 'soft-toggle-pop'],
      foundationIds: ['apple-hig-liquid-glass'],
      websiteIds: ['apple-dot-com'],
      promptIds: ['asd-ste100-plain-technical-english'],
    },
  },
  'warm-editorial': {
    label: 'Warm Editorial',
    bag: {
      projectName: 'Editorial Press',
      targetPlatform: 'web',
      colorMode: 'light',
      styleKitId: 'stripe-editorial',
      fontPairingId: 'newsreader-inter',
      blueprintId: 'editorial-reader',
      patternIds: ['scroll-text-highlight-reveal', 'pretty-wrap-and-ste-copy'],
      soundIds: [],
      foundationIds: ['typography-spacing-zindex'],
      websiteIds: ['stripe-press'],
      promptIds: ['three-step-unslop-workflow'],
    },
  },
  'dark-devtool': {
    label: 'Dark Devtool',
    bag: {
      projectName: 'Obsidian Console',
      targetPlatform: 'desktop',
      colorMode: 'dark',
      styleKitId: 'linear-obsidian',
      fontPairingId: 'inter-jetbrains',
      blueprintId: 'split-pane-ide',
      patternIds: ['command-menu', 'border-tracking-grid', 'vim-master-detail-list'],
      soundIds: ['micro-click'],
      foundationIds: ['oklch-color-dark-mode'],
      websiteIds: ['linear'],
      promptIds: ['twenty-point-ux-audit'],
    },
  },
  'swiss-minimal': {
    label: 'Swiss Industrial',
    bag: {
      projectName: 'Braun System',
      targetPlatform: 'web',
      colorMode: 'light',
      styleKitId: 'swiss-braun',
      fontPairingId: 'helvetica-ibm-mono',
      blueprintId: 'source-list-workspace',
      patternIds: ['tabular-numbers', 'alignment-line-reduction', 'concentric-border-radii'],
      soundIds: ['detent-dial-tick'],
      foundationIds: ['production-css-baseline', 'vercel-web-interface-guidelines'],
      websiteIds: ['teenage-engineering', 'us-graphics'],
      promptIds: ['design-md-brief-gate'],
    },
  },
  'playful-consumer': {
    label: 'Playful Consumer',
    bag: {
      projectName: 'Bento Consumer',
      targetPlatform: 'cross-platform',
      colorMode: 'both',
      styleKitId: 'expressive-consumer',
      fontPairingId: 'sf-pro-rounded',
      blueprintId: 'full-viewport-bento-hero',
      patternIds: ['overshoot-toggle', 'ease-out-resize', 'physics-drag-and-drop'],
      soundIds: ['soft-toggle-pop', 'confirm-chime'],
      foundationIds: ['motion-vocabulary-and-sync-rules'],
      websiteIds: ['family-co', 'amie-so'],
      promptIds: ['mobile-native-feel-pass'],
    },
  },
  'luxury-atelier': {
    label: 'Luxury Atelier',
    bag: {
      projectName: 'Atelier Maison',
      targetPlatform: 'web',
      colorMode: 'light',
      styleKitId: 'luxury-maison',
      fontPairingId: 'cormorant-instrument',
      blueprintId: 'editorial-reader',
      patternIds: ['optical-cap-height-trim', 'depth-layered-hero-type', 'eased-scrim-gradient'],
      soundIds: [],
      foundationIds: ['accent-color-and-non-ai-typography'],
      websiteIds: ['stripe-press', 'apple-dot-com'],
      promptIds: ['one-feeling-master-prompt'],
    },
  },
};

/** Project names that a preset may replace. */
export const PRESET_PROJECT_NAMES = new Set(['', ...Object.values(BRAND_PRESETS).map((preset) => preset.bag.projectName)]);
