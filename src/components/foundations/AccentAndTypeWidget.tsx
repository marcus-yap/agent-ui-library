import { useState } from 'react';

/** Accent Color Polarity, Chroma & Non-AI Typography. */
export function AccentAndTypeWidget() {
  const [surface, setSurface] = useState<'warm' | 'cool'>('cool');
  const [polarity, setPolarity] = useState<'light' | 'dark'>('light');
  const [chroma, setChroma] = useState(0.18);
  const [typeDir, setTypeDir] = useState<'swiss' | 'editorial' | 'utilitarian' | 'japandi'>('swiss');

  const hue = surface === 'cool' ? 28 : 252;
  const accentL = polarity === 'dark' ? 72 : 52;
  const bgHex =
    polarity === 'light'
      ? surface === 'warm'
        ? '#f5f2eb'
        : '#f4f6fa'
      : surface === 'warm'
      ? '#171512'
      : '#12151a';
  const cardHex =
    polarity === 'light'
      ? '#ffffff'
      : surface === 'warm'
      ? '#211e1a'
      : '#1b1f27';
  const inkHex = polarity === 'light' ? '#141416' : '#e4e4e7';
  const mutedHex = polarity === 'light' ? '#52525b' : '#a1a1aa';
  const accentOklch = `oklch(${accentL}% ${chroma.toFixed(2)} ${hue})`;

  const fonts: Record<typeof typeDir, { pair: string; sample: string; cls: string }> = {
    swiss: { pair: 'Switzer / ABC Diatype', sample: 'Calm technical precision.', cls: 'font-sans tracking-[-0.02em]' },
    editorial: { pair: 'Tiempos / EB Garamond', sample: 'Stories built to breathe.', cls: 'font-serif tracking-[-0.01em]' },
    utilitarian: { pair: 'IBM Plex Mono / Commit Mono', sample: 'SPEC 04 · 12.4 MS', cls: 'font-mono text-xs tracking-wide' },
    japandi: { pair: 'Cormorant Garamond / Mulish', sample: 'Quiet space, warm tone.', cls: 'font-serif tracking-normal font-normal' },
  };

  return (
    <div className="rounded-xl bg-[var(--stage)] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSurface((s) => (s === 'cool' ? 'warm' : 'cool'))}
            className="px-2.5 py-1 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] font-medium text-[var(--ink)] cursor-pointer capitalize"
          >
            Canvas: {surface}
          </button>
          <button
            type="button"
            onClick={() => setPolarity((p) => (p === 'light' ? 'dark' : 'light'))}
            className="px-2.5 py-1 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] font-medium text-[var(--ink)] cursor-pointer capitalize"
          >
            Mode: {polarity}
          </button>
        </div>
        <label className="flex items-center gap-2">
          <span className="text-[var(--ink-muted)]">Chroma:</span>
          <input
            type="range"
            min={0.06}
            max={0.24}
            step={0.01}
            value={chroma}
            onChange={(e) => setChroma(Number(e.target.value))}
            className="w-20 accent-[var(--accent)]"
          />
          <span className="font-mono tabular-nums text-[var(--ink)]">{chroma.toFixed(2)}</span>
        </label>
      </div>

      <div
        style={{ backgroundColor: bgHex, color: inkHex }}
        className="rounded-xl p-3.5 shadow-[0_0_0_1px_var(--ring)] grid sm:grid-cols-[1fr_auto] gap-3 items-center"
      >
        <div style={{ backgroundColor: cardHex }} className="rounded-lg p-3 space-y-1 shadow-[0_0_0_1px_rgba(128,128,128,0.18)]">
          <div className={`text-sm font-semibold leading-[1.1] ${fonts[typeDir].cls}`}>
            {fonts[typeDir].sample}
          </div>
          <div style={{ color: mutedHex }} className="text-[11px] leading-[1.6]">
            60% canvas · 30% surface · 10% accent · {fonts[typeDir].pair}
          </div>
        </div>
        <div className="flex flex-col items-start sm:items-end gap-1">
          <span
            style={{ backgroundColor: accentOklch, color: polarity === 'dark' ? '#111113' : '#ffffff' }}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold"
          >
            Focal CTA
          </span>
          <span style={{ color: mutedHex }} className="font-mono text-[10px]">
            {accentOklch}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {(['swiss', 'editorial', 'utilitarian', 'japandi'] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setTypeDir(k)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium capitalize cursor-pointer ${
              typeDir === k
                ? 'bg-[var(--ink)] text-[var(--bg)]'
                : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'
            }`}
          >
            {k}
          </button>
        ))}
      </div>
    </div>
  );
}
