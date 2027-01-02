import { useEffect, useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { OKLCH_HUE_PRESETS } from '../../data/styles';
import { useCopy } from '../../hooks/useCopy';
import type { CustomAccentSelection } from '../../types/catalog';
import { oklchToHex } from '../../utils/brandExport';
import { onColor } from '../../utils/contrast';
import { CopyButton } from '../CopyButton';

export interface Accent {
  hue: number;
  chroma: number;
}

const LIGHTNESS_BY_STEP = [
  ['100', 0.96],
  ['200', 0.88],
  ['300', 0.76],
  ['400', 0.62],
  ['500', 0.5],
  ['600', 0.38],
  ['700', 0.24],
] as const;

/** Seven lightness steps of one hue. The lightest and darkest steps use less chroma. */
function oklchRamp({ hue, chroma }: Accent) {
  return LIGHTNESS_BY_STEP.map(([step, l]) => {
    const c = chroma * (l > 0.85 ? 0.35 : l < 0.3 ? 0.72 : 1);
    return {
      step,
      value: `oklch(${l.toFixed(2)} ${c.toFixed(3)} ${hue})`,
      ink: onColor(oklchToHex(l, c, hue)),
    };
  });
}

interface OklchRampProps {
  accent: Accent;
  onChange: (next: Accent) => void;
  onSaveAccent?: (accent: CustomAccentSelection) => void;
}

export function OklchRamp({ accent, onChange, onSaveAccent }: OklchRampProps) {
  const { hue, chroma } = accent;
  const { copiedKey, copy } = useCopy(1200);
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    if (!saved) return;
    const timer = window.setTimeout(() => setSaved(false), 1500);
    return () => window.clearTimeout(timer);
  }, [saved]);
  const steps = oklchRamp(accent);
  const rampCss = `:root {\n${steps.map((s) => `  --accent-${s.step}: ${s.value};`).join('\n')}\n}`;
  const accentHex = oklchToHex(0.55, chroma, hue);

  return (
    <section className="rounded-[18px] bg-[var(--surface-subtle)] p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-[17px] font-semibold text-[var(--ink)]">
            Single-hue OKLCH ramp
          </h3>
          <p className="text-[12.5px] text-[var(--ink-muted)] mt-0.5">
            Perceptually uniform lightness across 7 steps. Click any swatch to copy its CSS value.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <CopyButton text={rampCss} label="Copy CSS ramp" />
          {onSaveAccent && (
            <button
              type="button"
              onClick={() => {
                onSaveAccent({ hue, chroma, hex: accentHex });
                setSaved(true);
              }}
              className="h-8 px-3 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-[12px] font-semibold inline-flex items-center gap-1.5 active:scale-[0.97] transition cursor-pointer"
            >
              {saved ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              <span>{saved ? 'Saved to Brand' : 'Save accent to Brand'}</span>
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {OKLCH_HUE_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => onChange({ hue: p.hue, chroma: p.chroma })}
            className="px-3 py-1 rounded-full bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] hover:bg-[var(--surface-hover)] text-[11.5px] font-medium text-[var(--ink)] cursor-pointer"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-4 text-[12px]">
        <label className="space-y-1.5">
          <div className="flex justify-between">
            <span className="text-[var(--ink-muted)] font-medium">Hue</span>
            <span className="font-mono tabular-nums text-[var(--ink)]">{hue}° · {accentHex}</span>
          </div>
          <input
            type="range"
            min={0}
            max={360}
            value={hue}
            onChange={(e) => onChange({ hue: Number(e.target.value), chroma })}
            className="w-full accent-[var(--accent)] cursor-pointer"
          />
        </label>
        <label className="space-y-1.5">
          <div className="flex justify-between">
            <span className="text-[var(--ink-muted)] font-medium">Chroma</span>
            <span className="font-mono tabular-nums text-[var(--ink)]">{chroma.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min={0.02}
            max={0.26}
            step={0.01}
            value={chroma}
            onChange={(e) => onChange({ hue, chroma: Number(e.target.value) })}
            className="w-full accent-[var(--accent)] cursor-pointer"
          />
        </label>
      </div>

      <div className="grid grid-cols-7 gap-1 sm:gap-2">
        {steps.map((s) => (
          <button
            key={s.step}
            type="button"
            title={`Copy ${s.value}`}
            aria-label={copiedKey === s.step ? `Copied ${s.value}` : `Copy step ${s.step}, ${s.value}`}
            onClick={() => copy(s.value, s.step)}
            className="h-16 rounded-xl flex items-end justify-center pb-1.5 font-mono text-[10px] font-semibold transition-transform active:scale-95 hover:scale-[1.03] cursor-pointer"
            style={{
              backgroundColor: s.value,
              color: s.ink,
            }}
          >
            {copiedKey === s.step ? <Check className="w-3.5 h-3.5" strokeWidth={3} /> : s.step}
          </button>
        ))}
      </div>
    </section>
  );
}
