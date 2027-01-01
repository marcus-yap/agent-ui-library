import { useState } from 'react';

export function Demo() {
  const [concrete, setConcrete] = useState(true);
  return (
    <div className="w-56 flex flex-col items-center gap-2">
      {concrete ? (
        <div className="w-full p-2.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] space-y-2">
          <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-[10.5px] tabular-nums">
            <div><span className="font-semibold text-[var(--ink)]">74 km</span> <span className="text-[var(--ink-subtle)]">trail</span></div>
            <div><span className="font-semibold text-[var(--ink)]">5,210 m</span> <span className="text-[var(--ink-subtle)]">gain</span></div>
            <div><span className="font-semibold text-[var(--ink)]">CHF 2,350</span></div>
            <div className="text-emerald-700 dark:text-emerald-400 font-medium">8 spots left</div>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-1 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-[10.5px] font-medium">
              See summer dates
            </span>
            <span className="text-[10.5px] text-[var(--ink-muted)] underline underline-offset-2">
              Route map
            </span>
          </div>
        </div>
      ) : (
        <div className="w-full p-2.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex flex-col items-center gap-2 text-[10.5px] text-[var(--ink-muted)]">
          <div className="flex gap-2">
            <span>Fast</span><span>·</span><span>Secure</span><span>·</span><span>Easy</span>
          </div>
          <span className="px-3 py-1 rounded-lg bg-[var(--accent)] text-[var(--on-accent)] font-medium">
            Get Started
          </span>
        </div>
      )}
      <button
        type="button"
        onClick={() => setConcrete((c) => !c)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        {concrete ? 'Compare vague emoji claims' : 'Show concrete proof card'}
      </button>
    </div>
  );
}
