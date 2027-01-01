import { useState } from 'react';

export function Demo() {
  const [p, setP] = useState(0.35);
  const rowA = ['HIG', 'Motion', 'Sound', 'OKLCH', 'SwiftUI'];
  const rowB = ['Web', 'iOS', 'macOS', 'WCAG', 'Tokens'];
  return (
    <div className="w-56 flex flex-col gap-1.5" data-scroll-isolated="true">
      <div
        onScroll={(e) => {
          const el = e.currentTarget;
          const max = Math.max(1, el.scrollHeight - el.clientHeight);
          setP(Math.min(1, Math.max(0, el.scrollTop / max)));
        }}
        tabIndex={0}
        role="group"
        aria-label="Scrollable example"
        className="relative h-28 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-y-auto demo-scroll overscroll-contain"
      >
        <div className="h-[300px] relative">
          <div className="sticky top-0 h-28 flex flex-col justify-center gap-2 overflow-hidden px-1">
            <div
              className="flex gap-1.5 whitespace-nowrap"
              style={{ transform: `translate3d(${-p * 42}%, 0, 0)` }}
            >
              {rowA.map((t) => (
                <span key={t} className="px-2.5 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent-text)] text-[10px] font-semibold shrink-0">
                  {t}
                </span>
              ))}
            </div>
            <div
              className="flex gap-1.5 whitespace-nowrap"
              style={{ transform: `translate3d(${(p - 1) * 32}%, 0, 0)` }}
            >
              {rowB.map((t) => (
                <span key={t} className="px-2.5 py-1 rounded-full bg-[var(--surface-subtle)] text-[var(--ink)] text-[10px] font-medium shrink-0">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <span className="text-[10px] text-[var(--ink-subtle)] text-center">Scroll vertically → opposing rows</span>
    </div>
  );
}
