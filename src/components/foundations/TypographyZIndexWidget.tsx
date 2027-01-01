import { useState } from 'react';

/** Typography measure, line-height & Z-index stack. */
export function TypographyZIndexWidget() {
  const [measure, setMeasure] = useState(65);
  const [leading, setLeading] = useState(1.55);
  const inSweetSpot = measure >= 45 && measure <= 75;
  const zTiers = [
    { z: '0', label: 'Base canvas' },
    { z: '10', label: 'Sticky header' },
    { z: '100', label: 'Popover / Tooltip' },
    { z: '200', label: 'Drawer' },
    { z: '300', label: 'Modal' },
    { z: '999', label: 'Toast / Alert' },
  ];

  return (
    <div className="rounded-xl bg-[var(--stage)] p-4 space-y-3">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px]">
        <label className="flex items-center gap-2">
          <span className="text-[var(--ink-muted)]">Measure:</span>
          <input
            type="range"
            min={40}
            max={95}
            value={measure}
            onChange={(e) => setMeasure(Number(e.target.value))}
            className="w-24 accent-[var(--accent)]"
          />
          <span className={`font-mono font-semibold tabular-nums ${inSweetSpot ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}`}>
            {measure}ch {inSweetSpot ? '✓' : ''}
          </span>
        </label>
        <label className="flex items-center gap-2">
          <span className="text-[var(--ink-muted)]">Line-height:</span>
          <input
            type="range"
            min={1.1}
            max={1.9}
            step={0.05}
            value={leading}
            onChange={(e) => setLeading(Number(e.target.value))}
            className="w-20 accent-[var(--accent)]"
          />
          <span className="font-mono font-semibold tabular-nums text-[var(--ink)]">{leading.toFixed(2)}</span>
        </label>
      </div>

      <div className="rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] p-3 overflow-hidden">
        <p
          className="text-xs text-[var(--ink)]"
          style={{ maxWidth: `${measure}ch`, lineHeight: leading }}
        >
          Readable body paragraphs stay between 45 and 75 characters wide. Long full-screen lines tire the eye during the return sweep from the end of one line to the next.
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {zTiers.map((tier) => (
          <div
            key={tier.z}
            className="px-2 py-1 rounded-md bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[10.5px] inline-flex items-center gap-1.5"
          >
            <span className="font-mono font-semibold text-[var(--accent-text)] tabular-nums">z-{tier.z}</span>
            <span className="text-[var(--ink-muted)]">{tier.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
