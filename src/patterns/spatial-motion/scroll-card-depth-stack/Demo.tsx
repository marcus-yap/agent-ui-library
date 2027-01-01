import { useState } from 'react';

export function Demo() {
  const [p, setP] = useState(0.3);
  const cards = [
    { label: '01 · Overview', bg: 'bg-[#0058b0] text-white' },
    { label: '02 · Optics', bg: 'bg-[#1d1d1f] text-white' },
    { label: '03 · Battery', bg: 'bg-[#3f5e4d] text-white' },
  ];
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
        className="relative h-28 rounded-xl bg-[var(--surface-subtle)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-y-auto demo-scroll overscroll-contain p-2"
      >
        <div className="h-[300px] space-y-6">
          {cards.map((c, idx) => {
            const burial = Math.max(0, Math.min(1, p * 2.2 - idx * 0.68));
            return (
              <div
                key={c.label}
                style={{
                  top: `${idx * 6}px`,
                  transform: `scale(${1 - burial * 0.08})`,
                  opacity: 1 - burial * 0.18,
                }}
                className={`sticky h-16 rounded-xl px-3 flex items-center text-xs font-semibold shadow-md ${c.bg}`}
              >
                {c.label}
              </div>
            );
          })}
        </div>
      </div>
      <span className="text-[10px] text-[var(--ink-subtle)] text-center">Scroll to stack cards</span>
    </div>
  );
}
