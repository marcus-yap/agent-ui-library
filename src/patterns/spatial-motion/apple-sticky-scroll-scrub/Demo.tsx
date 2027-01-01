import { useState } from 'react';

export function Demo() {
  const [p, setP] = useState(0.32);
  const beat = p < 0.34 ? 'Titanium shell' : p < 0.68 ? 'Precision tilt settle' : 'Full-bleed reveal';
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
        <div className="h-[340px] relative">
          <div className="sticky top-0 h-28 flex flex-col items-center justify-center p-2.5 overflow-hidden">
            <div
              className="w-28 h-14 rounded-xl bg-gradient-to-br from-[#2c2c34] to-[#121216] shadow-lg flex items-center justify-center text-[10px] font-semibold text-white/95"
              style={{
                transform: `perspective(420px) rotateX(${(1 - p) * 24}deg) scale(${0.82 + p * 0.18})`,
                boxShadow: `0 ${14 - p * 8}px ${22 - p * 6}px -10px rgba(0,0,0,0.45)`,
              }}
            >
              Studio Display
            </div>
            <div className="mt-1.5 flex items-center gap-2 text-[9.5px] font-medium text-[var(--accent-text)]">
              <span>{beat}</span>
              <span className="font-mono tabular-nums text-[var(--ink-subtle)]">{Math.round(p * 100)}%</span>
            </div>
          </div>
        </div>
      </div>
      <span className="text-[10px] text-[var(--ink-subtle)] text-center">Scroll inside box (reversible)</span>
    </div>
  );
}
