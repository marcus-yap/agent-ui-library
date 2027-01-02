import { useState } from 'react';
import { Plus } from 'lucide-react';
import { contrastRatio } from '../../utils/contrast';

/** WCAG 2.2 real luminance contrast ratio & target size checker. */
export function Wcag22Widget() {
  const pairs = [
    { label: 'Body AA', fg: '#111113', bg: '#FFFFFF' },
    { label: 'Dark Safe', fg: '#E4E4E7', bg: '#121212' },
    { label: 'Cobalt CTA', fg: '#FFFFFF', bg: '#2563EB' },
    { label: 'Low Contrast', fg: '#A1A1AA', bg: '#FFFFFF' },
  ];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [enhancedTarget, setEnhancedTarget] = useState(true);
  const active = pairs[selectedIdx];
  const ratio = contrastRatio(active.fg, active.bg) ?? 1;
  const passNormal = ratio >= 4.5;
  const passLarge = ratio >= 3.0;

  return (
    <div className="rounded-xl bg-[var(--stage)] p-4 space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {pairs.map((p, i) => (
          <button
            key={p.label}
            type="button"
            onClick={() => setSelectedIdx(i)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium cursor-pointer ${
              i === selectedIdx
                ? 'bg-[var(--ink)] text-[var(--bg)]'
                : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-[1fr_auto] gap-3 items-center">
        <div
          style={{ backgroundColor: active.bg, color: active.fg }}
          className="rounded-xl p-3 shadow-[0_0_0_1px_var(--ring-strong)] flex items-center justify-between gap-3"
        >
          <div>
            <div className="text-sm font-semibold">Sample text</div>
            <div className="text-[11px] font-mono opacity-85">{active.fg} on {active.bg}</div>
          </div>
          <div className="text-right">
            <div className="text-base font-bold tabular-nums">{ratio.toFixed(2)}:1</div>
            <div className="text-[10px] font-semibold">
              {passNormal ? 'AA Normal ✓' : passLarge ? 'Large Only' : 'Fail ✕'}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setEnhancedTarget((e) => !e)}
          className="rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] p-2.5 flex items-center gap-2.5 cursor-pointer"
        >
          <span
            className={`rounded-lg bg-[var(--accent-soft)] ring-1 ring-dashed ring-[var(--accent)] flex items-center justify-center text-[var(--accent-text)] transition-[width,height] duration-150 ${
              enhancedTarget ? 'w-11 h-11' : 'w-6 h-6'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
          </span>
          <span className="text-[11px] text-left">
            <span className="block font-semibold text-[var(--ink)] tabular-nums">
              {enhancedTarget ? '44×44px' : '24×24px'}
            </span>
            <span className="text-[var(--ink-muted)]">
              {enhancedTarget ? 'Enhanced' : 'AA min'}
            </span>
          </span>
        </button>
      </div>
    </div>
  );
}
