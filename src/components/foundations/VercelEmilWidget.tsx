import { useState } from 'react';

/** Vercel Web Interface + Emil's 7 Laws interactive QA checklist + scale(0) vs scale(0.94). */
export function VercelEmilWidget() {
  const checks = [
    'Mobile inputs >= 16px (no iOS zoom)',
    'Never block onPaste',
    'Never transition: all',
    'Zero scale(0) entrances',
    'Native <a>/<Link> for navigation',
    'URL query params hold filter state',
  ];
  const [checked, setChecked] = useState<boolean[]>([true, true, false, true, false, true]);
  const [openPop, setOpenPop] = useState(false);
  const score = checked.filter(Boolean).length;

  return (
    <div className="rounded-xl bg-[var(--stage)] p-4 space-y-3">
      <div className="grid sm:grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-[var(--ink)]">Release QA checklist</span>
            <span className="tabular-nums font-medium text-[var(--accent-text)]">
              {score}/{checks.length} passed
            </span>
          </div>
          {checks.map((label, i) => (
            <label key={label} className="flex min-h-6 items-center gap-2 text-[11px] text-[var(--ink)] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={checked[i]}
                onChange={() => setChecked((prev) => prev.map((v, idx) => (idx === i ? !v : v)))}
                className="size-4 accent-[var(--accent)] cursor-pointer"
              />
              <span className={checked[i] ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)]'}>{label}</span>
            </label>
          ))}
        </div>

        <div className="rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] p-3 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[var(--ink)]">scale(0) vs scale(0.94)</span>
            <button
              type="button"
              onClick={() => setOpenPop((o) => !o)}
              className="px-2 py-0.5 rounded-md bg-[var(--accent)] text-[var(--on-accent)] text-[10.5px] font-medium cursor-pointer"
            >
              {openPop ? 'Close' : 'Pop'}
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2 text-center text-[10px]">
            <div className="h-14 rounded-lg bg-[var(--surface-subtle)] flex flex-col items-center justify-center overflow-hidden">
              <span
                className="px-2 py-1 rounded bg-red-600/90 text-white font-medium transition-[transform,opacity] duration-260 ease-out"
                style={{ transform: openPop ? 'scale(1)' : 'scale(0)', opacity: openPop ? 1 : 0 }}
              >
                From 0
              </span>
            </div>
            <div className="h-14 rounded-lg bg-[var(--surface-subtle)] flex flex-col items-center justify-center overflow-hidden">
              <span
                className="px-2 py-1 rounded bg-emerald-700 text-white font-medium transition-[transform,opacity] duration-200 ease-out"
                style={{ transform: openPop ? 'scale(1)' : 'scale(0.94)', opacity: openPop ? 1 : 0 }}
              >
                From 0.94
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
