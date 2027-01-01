import { useState } from 'react';

export function Demo() {
  const words = ['Designed', 'to', 'feel', 'effortless', 'at', 'every', 'single', 'scroll', 'pixel.'];
  const [p, setP] = useState(0.45);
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
          <div className="sticky top-0 h-28 p-4 flex items-center justify-center">
            <p className="font-display text-[15px] font-semibold leading-[1.28] tracking-[-0.02em] text-center">
              {words.map((w, i) => {
                const start = i / words.length;
                const lit = Math.min(1, Math.max(0, (p - start) * words.length));
                return (
                  <span
                    key={`${w}-${i}`}
                    style={{ opacity: 0.2 + lit * 0.8 }}
                    className="inline-block mr-1 text-[var(--ink)]"
                  >
                    {w}
                  </span>
                );
              })}
            </p>
          </div>
        </div>
      </div>
      <span className="text-[10px] text-[var(--ink-subtle)] text-center tabular-nums">
        Scroll progress: {Math.round(p * 100)}%
      </span>
    </div>
  );
}
