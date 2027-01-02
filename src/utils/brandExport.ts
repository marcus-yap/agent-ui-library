import { onColor } from './contrast';
import type { CSSProperties } from 'react';
import type {
  BrandBagState,
  CatalogItem,
  CustomAccentSelection,
  FontPairing,
  FoundationChapter,
  Industry,
  LayoutBlueprint,
  PromptEntry,
  SoundEntry,
  StyleKit,
  WebsiteEntry,
} from '../types/catalog';

export { oklchToHex } from '../brand/palette';

export const EMPTY_BRAND_BAG: BrandBagState = {
  projectName: '',
  brief: '',
  targetPlatform: 'cross-platform',
  colorMode: 'both',
  styleKitId: null,
  fontPairingId: null,
  customAccent: null,
  blueprintId: null,
  industryId: null,
  industryLook: 'illustrated',
  patternIds: [],
  soundIds: [],
  foundationIds: [],
  websiteIds: [],
  promptIds: [],
  previewTintOnSite: false,
};

export interface ResolvedBrandBag {
  state: BrandBagState;
  styleKit: StyleKit | null;
  fontPairing: FontPairing | null;
  blueprint: LayoutBlueprint | null;
  industry: Industry | null;
  patterns: CatalogItem[];
  sounds: SoundEntry[];
  foundations: FoundationChapter[];
  websites: WebsiteEntry[];
  prompts: PromptEntry[];
}

export function countBrandBagItems(state: BrandBagState): number {
  return (
    (state.styleKitId ? 1 : 0) +
    (state.fontPairingId ? 1 : 0) +
    (state.customAccent ? 1 : 0) +
    (state.blueprintId ? 1 : 0) +
    (state.industryId ? 1 : 0) +
    state.patternIds.length +
    state.soundIds.length +
    state.foundationIds.length +
    state.websiteIds.length +
    state.promptIds.length
  );
}

function hexToRgb(hex: string): [number, number, number] | null {
  const clean = hex.trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
  return [
    Number.parseInt(clean.slice(0, 2), 16),
    Number.parseInt(clean.slice(2, 4), 16),
    Number.parseInt(clean.slice(4, 6), 16),
  ];
}

function shiftBrightness(hex: string, factor: number): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;
  const [r, g, b] = rgb.map((v) => Math.min(255, Math.max(0, Math.round(v * factor))));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

export function computeBrandTintVars(
  styleKit: StyleKit | null,
  customAccent: CustomAccentSelection | null,
  dark: boolean,
): CSSProperties | undefined {
  const rawAccent = customAccent?.hex ?? (dark ? styleKit?.dark?.accent ?? styleKit?.light.accent : styleKit?.light.accent);
  if (!rawAccent) return undefined;
  const rgb = hexToRgb(rawAccent);
  if (!rgb) return undefined;
  const [r, g, b] = rgb;
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

  // Keep text-link accent legible in both modes
  const accentText = dark
    ? luminance < 0.45
      ? shiftBrightness(rawAccent, 1.45)
      : rawAccent
    : luminance > 0.62
    ? shiftBrightness(rawAccent, 0.58)
    : rawAccent;

  return {
    '--accent': rawAccent,
    '--accent-hover': shiftBrightness(rawAccent, dark ? 1.15 : 0.88),
    '--accent-text': accentText,
    '--on-accent': onColor(rawAccent),
    '--accent-soft': `rgba(${r}, ${g}, ${b}, ${dark ? 0.18 : 0.11})`,
    '--studio-wash': `rgba(${r}, ${g}, ${b}, ${dark ? 0.14 : 0.09})`,
  } as CSSProperties;
}
