import { useState } from 'react';

export function Demo() {
  const [hasItems, setHasItems] = useState(false);
  return (
    <div className="w-56 p-3.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-center">
      {!hasItems ? (
        <div className="flex flex-col items-center gap-1.5">
          <div className="text-xs font-semibold text-[var(--ink)]">No saved snippets</div>
          <p className="text-[11px] text-[var(--ink-muted)] leading-snug">
            Save a pattern prompt to reuse it later.
          </p>
          <button
            type="button"
            onClick={() => setHasItems(true)}
            className="mt-1 px-3 py-1 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-[11px] font-medium active:scale-95 transition cursor-pointer"
          >
            Create snippet
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between text-xs demo-fade-in">
          <span className="font-medium text-[var(--ink)]">Saved: Overshoot toggle</span>
          <button
            type="button"
            onClick={() => setHasItems(false)}
            className="text-[11px] text-[var(--ink-muted)] underline cursor-pointer"
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );
}
