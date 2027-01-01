const INK = '#18181b';

/** WCAG relative luminance of a #rrggbb colour, or null if the value is not a 6-digit hex. */
export function hexToLuminance(hex: string): number | null {
  const clean = hex.trim().replace(/^#/, '');
  if (!/^[0-9a-f]{6}$/i.test(clean)) return null;
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = Number.parseInt(clean.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(a: string, b: string): number | null {
  const l1 = hexToLuminance(a);
  const l2 = hexToLuminance(b);
  if (l1 === null || l2 === null) return null;
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

/** White or near-black text, whichever has more contrast. Mid-tones where neither reaches 4.5:1 get pure black, which always does. */
export function onColor(background: string): string {
  const white = contrastRatio('#ffffff', background) ?? 1;
  const ink = contrastRatio(INK, background) ?? 1;
  if (Math.max(white, ink) < 4.5) return '#000000';
  return white >= ink ? '#ffffff' : INK;
}

/** Darkens or lightens a colour in small steps until it reads as text (4.5:1) on the background. */
export function readableOn(color: string, background: string): string {
  const bg = hexToLuminance(background);
  if (bg === null || hexToLuminance(color) === null) return color;
  const target = bg > 0.18 ? 0 : 255;
  const channels = [1, 3, 5].map((i) => Number.parseInt(color.trim().slice(i, i + 2), 16));
  for (let mix = 0; mix < 1; mix += 0.04) {
    const next = `#${channels.map((c) => Math.round(c + (target - c) * mix).toString(16).padStart(2, '0')).join('')}`;
    if ((contrastRatio(next, background) ?? 0) >= 4.5) return next;
  }
  return target === 0 ? '#000000' : '#ffffff';
}
