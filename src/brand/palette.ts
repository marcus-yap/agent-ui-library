/**
 * Color math for the brand spec. api/pack.ts loads this file on the server,
 * so relative imports need a .js extension.
 */
import type { StyleKit, StylePalette } from '../types/catalog.js';
import { contrastRatio, hexToLuminance, onColor, readableOn } from '../utils/contrast.js';

export interface Theme {
  bg: string;
  surface: string;
  raised: string;
  ink: string;
  muted: string;
  /** Fills: buttons, switches, selected states. */
  accent: string;
  onAccent: string;
  /** Links and text in the accent color. Adjusted until it is readable on bg and surface. */
  accentText: string;
  /** Decorative lines and card edges. */
  border: string;
  /** The edge of an input or an empty checkbox: 3:1 against bg and surface. */
  control: string;
  /** Errors and destructive actions, as text or an icon. */
  danger: string;
}

export interface BrandThemes {
  light: Theme | null;
  dark: Theme | null;
  /** The mode that the kit has no colors for, so they were worked out from the other one. */
  derived: 'light' | 'dark' | null;
}

type Rgb = [number, number, number];
const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const toHex = (rgb: number[]) => `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`.toUpperCase();

/** `#RGB`, `#RGBA`, `#RRGGBB`, or `#RRGGBBAA` to `#RRGGBB`, or null. Alpha is dropped. */
export function normalizeHex(raw: string): string | null {
  const hex = raw.trim().replace(/^#/, '');
  if (!/^([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(hex)) return null;
  const full = hex.length < 6 ? [...hex.slice(0, 3)].map((c) => c + c).join('') : hex.slice(0, 6);
  return `#${full.toUpperCase()}`;
}

const hexToRgb = (hex: string): Rgb => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16)) as Rgb;

/** Red, green, and blue from 0 to 255, and alpha from 0 to 1. Reads hex and rgb(), with commas or spaces, and percentages. */
function parseColor(color: string): { rgb: Rgb; alpha: number } | null {
  const solid = normalizeHex(color);
  if (solid) {
    const digits = color.trim().replace(/^#/, '');
    const alpha = digits.length === 4 ? digits[3].repeat(2) : digits.slice(6);
    return { rgb: hexToRgb(solid), alpha: alpha ? Number.parseInt(alpha, 16) / 255 : 1 };
  }
  if (!/^\s*rgba?\(/i.test(color)) return null;
  const parts = [...color.matchAll(/([\d.]+)(%?)/g)].map(([, n, percent], i) => Number(n) * (percent ? (i < 3 ? 2.55 : 0.01) : 1));
  if (parts.length < 3) return null;
  return { rgb: parts.slice(0, 3).map((v) => clamp(v, 0, 255)) as Rgb, alpha: clamp(parts[3] ?? 1) };
}

/** A hex or rgb() color as the solid hex it shows over `under`. */
export function flatten(color: string, under: string): string {
  const parsed = parseColor(color);
  if (!parsed) return under;
  return toHex(hexToRgb(under).map((base, i) => base + (parsed.rgb[i] - base) * parsed.alpha));
}

const isSolid = (color: string) => parseColor(color)?.alpha === 1;

// Oklab conversions, after Björn Ottosson.
export function oklchToHex(l: number, c: number, hDeg: number): string {
  const h = (hDeg * Math.PI) / 180;
  const a = c * Math.cos(h);
  const b = c * Math.sin(h);
  const l3 = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m3 = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s3 = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return toHex(
    [
      4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3,
      -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3,
      -0.0041960863 * l3 - 0.7034186147 * m3 + 1.707614701 * s3,
    ].map((v) => {
      const x = clamp(v);
      return 255 * (x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055);
    }),
  );
}

export function hexToOklch(hex: string): { l: number; c: number; h: number } {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const x = v / 255;
    return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return {
    l: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    c: Math.hypot(A, B),
    h: ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360,
  };
}

const isDark = (palette: StylePalette) => (hexToLuminance(flatten(palette.bg, '#FFFFFF')) ?? 1) < 0.18;

/** Nudge an accent until a button in that color stands out from what is behind it (3:1). */
function visibleAccent(accent: string, behind: string[], dark: boolean): string {
  let { l, c, h } = hexToOklch(accent);
  let next = accent;
  while (behind.some((under) => (contrastRatio(next, under) ?? 21) < 3) && (dark ? l < 0.98 : l > 0.05)) {
    l += dark ? 0.02 : -0.02;
    next = oklchToHex(l, c, h);
  }
  return next;
}

/** The same brand in the other mode: same hues, new lightness. */
function otherMode(palette: StylePalette, toDark: boolean): StylePalette {
  const bg = flatten(palette.bg, '#FFFFFF');
  const tint = hexToOklch(bg);
  const inkTint = hexToOklch(flatten(palette.ink, bg));
  const hue = tint.c > 0.004 ? tint.h : inkTint.h;
  const chroma = Math.min(Math.max(tint.c, inkTint.c), 0.016);
  const shade = (l: number, c = chroma) => oklchToHex(l, c, hue);
  const solidBorder = isSolid(palette.border);
  const ink = shade(toDark ? 0.95 : 0.22);
  return {
    bg: shade(toDark ? 0.17 : 0.975),
    surface: toDark ? shade(0.215) : '#FFFFFF',
    ink,
    muted: shade(toDark ? 0.73 : 0.48),
    accent: palette.accent,
    border: solidBorder ? ink : toDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)',
  };
}

function toTheme(palette: StylePalette, dark: boolean, accentOverride: string | null, own: boolean, raised?: string): Theme {
  const bg = flatten(palette.bg, '#FFFFFF');
  const surface = flatten(palette.surface, bg);
  const chosen = accentOverride ?? flatten(palette.accent, bg);
  // Keep a color exactly as its author chose it. Adjust it only where it was never meant to go.
  const accent = own && !(accentOverride && dark) ? chosen : visibleAccent(chosen, [bg, surface], dark);
  const readable = (color: string) => {
    const onBg = readableOn(flatten(color, bg), bg);
    return readableOn(onBg, surface).toUpperCase();
  };
  const { l, c, h } = hexToOklch(surface);
  // Mix from the page toward the ink until the line is visible enough to mark a control.
  const inkRgb = hexToRgb(flatten(palette.ink, bg));
  const visibleLine = () => {
    for (let mix = 0.3; mix < 1; mix += 0.03) {
      const line = toHex(hexToRgb(bg).map((v, i) => v + (inkRgb[i] - v) * mix));
      if ([bg, surface].every((under) => (contrastRatio(line, under) ?? 0) >= 3)) return line;
    }
    return toHex(inkRgb);
  };
  return {
    bg: palette.bg,
    surface: palette.surface,
    raised: raised ?? (dark ? oklchToHex(clamp(l + 0.045), c, h) : surface),
    ink: palette.ink,
    muted: readable(palette.muted),
    accent,
    onAccent: onColor(accent).toUpperCase(),
    accentText: readable(accent),
    border: palette.border,
    control: isSolid(palette.border) ? flatten(palette.border, bg) : visibleLine(),
    danger: readable(dark ? '#FF6B5E' : '#C4281C'),
  };
}

const NEUTRAL: { light: StylePalette; dark: StylePalette } = {
  light: { bg: '#F7F7F9', surface: '#FFFFFF', accent: '#0071E3', ink: '#242428', muted: '#5B5B64', border: 'rgba(20,20,26,0.1)' },
  dark: { bg: '#18181B', surface: '#202024', accent: '#3B9EFF', ink: '#ECECF0', muted: '#A6A6B0', border: 'rgba(255,255,255,0.1)' },
};

/** Variables a kit defines beyond the shared set, such as `--sticker` or `--shadow`. */
export function kitExtras(kit: StyleKit | null): [string, string][] {
  const shared = new Set(['bg', 'surface', 'ink', 'muted', 'accent', 'border', 'radius', 'elev', 'accent-depth']);
  const root = kit?.cssTokens.match(/:root\s*\{([^}]*)\}/)?.[1] ?? '';
  return [...root.matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)]
    .filter(([, name]) => !shared.has(name))
    .map(([, name, value]) => [name, value.trim()]);
}

/** Colors for the modes the brand needs. A kit with one palette gets the other worked out from it. */
export function resolveThemes(kit: StyleKit | null, mode: 'light' | 'dark' | 'both', accent: string | null): BrandThemes {
  const own: { light?: StylePalette; dark?: StylePalette } = kit ? {} : { ...NEUTRAL };
  if (kit) {
    own[isDark(kit.light) ? 'dark' : 'light'] = kit.light;
    if (kit.dark) own.dark = kit.dark;
  }
  const elev = normalizeHex(kit?.cssTokens.match(/--elev\s*:\s*([^;]+);/)?.[1] ?? '') ?? undefined;
  const build = (want: 'light' | 'dark') => {
    const dark = want === 'dark';
    const palette = own[want] ?? otherMode((own.light ?? own.dark) as StylePalette, dark);
    return toTheme(palette, dark, accent, Boolean(own[want]), own[want] && dark ? elev : undefined);
  };
  return {
    light: mode === 'dark' ? null : build('light'),
    dark: mode === 'light' ? null : build('dark'),
    derived: mode !== 'dark' && !own.light ? 'light' : mode !== 'light' && !own.dark ? 'dark' : null,
  };
}
