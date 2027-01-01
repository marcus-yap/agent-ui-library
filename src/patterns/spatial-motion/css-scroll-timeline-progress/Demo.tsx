import { useState } from 'react';

export function Demo() {
  const [pct, setPct] = useState(0);
  return (
    <div className="w-56 flex flex-col gap-2">
      <div className="h-1.5 rounded-full bg-[var(--surface)] shadow-[inset_0_0_0_1px_var(--ring)] overflow-hidden">
        <div
          className="h-full bg-[var(--accent)] origin-left"
          style={{ transform: `scaleX(${Math.max(0.08, pct)})` }}
        />
      </div>
      <div
        onScroll={(e) => {
          const el = e.currentTarget;
          const max = el.scrollWidth - el.clientWidth;
          setPct(max > 0 ? el.scrollLeft / max : 0);
        }}
        tabIndex={0}
        role="group"
        aria-label="Scrollable example"
        className="flex gap-2 overflow-x-auto demo-no-scrollbar snap-x snap-mandatory pb-1"
      >
        {['Step 1', 'Step 2', 'Step 3', 'Step 4', 'Step 5'].map((s) => (
          <div
            key={s}
            className="w-24 h-16 shrink-0 snap-start rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex items-center justify-center text-[11px] font-medium text-[var(--ink)]"
          >
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}
