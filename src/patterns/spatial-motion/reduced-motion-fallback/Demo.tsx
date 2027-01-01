import { useState } from 'react';

export function Demo() {
  const [reduced, setReduced] = useState(false);
  const [moved, setMoved] = useState(false);
  return (
    <div className="w-56 flex flex-col items-center gap-3">
      <div className="w-full h-14 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex items-center justify-center overflow-hidden px-3">
        <div
          className="px-3 py-1 rounded-lg bg-[var(--accent)] text-[var(--on-accent)] text-xs font-medium"
          style={{
            opacity: moved ? 1 : 0.35,
            transform: reduced ? 'none' : moved ? 'translateX(36px)' : 'translateX(-36px)',
            transition: reduced
              ? 'opacity 140ms ease'
              : 'transform 340ms cubic-bezier(0.34, 1.4, 0.64, 1), opacity 240ms ease',
          }}
        >
          Panel
        </div>
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setMoved((m) => !m)}
          className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--ink)] text-[var(--bg)] cursor-pointer"
        >
          Trigger
        </button>
        <button
          type="button"
          onClick={() => setReduced((r) => !r)}
          className={`px-3 py-1 rounded-full text-xs font-medium cursor-pointer ${
            reduced
              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 ring-1 ring-emerald-500/30'
              : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'
          }`}
        >
          {reduced ? 'Reduced: ON' : 'Reduced: OFF'}
        </button>
      </div>
    </div>
  );
}
