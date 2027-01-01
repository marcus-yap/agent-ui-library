import { useState } from 'react';

export function Demo() {
  const [stuck, setStuck] = useState(false);
  return (
    <div
      onScroll={(e) => setStuck(e.currentTarget.scrollTop > 2)}
      tabIndex={0}
      role="group"
      aria-label="Scrollable example"
      className="w-56 h-32 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] overflow-y-auto demo-scroll"
    >
      <div
        className={`sticky top-0 px-3 py-2 bg-[var(--surface)] text-[11px] font-semibold text-[var(--ink)] transition-shadow duration-150 ${
          stuck ? 'shadow-[0_1px_0_var(--ring-strong),0_6px_12px_-6px_rgba(0,0,0,0.16)]' : ''
        }`}
      >
        Name · Status
      </div>
      <div className="px-3 pb-2 space-y-1.5">
        {['Auth API', 'Billing', 'Search', 'Sync', 'Worker', 'Cache'].map((row) => (
          <div key={row} className="h-7 rounded-md bg-[var(--surface-subtle)] px-2 flex items-center justify-between text-[11px] text-[var(--ink-muted)]">
            <span className="text-[var(--ink)]">{row}</span>
            <span>OK</span>
          </div>
        ))}
      </div>
    </div>
  );
}
