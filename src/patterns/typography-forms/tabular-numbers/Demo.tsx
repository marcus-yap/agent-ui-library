import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../../../utils/motion';

export function Demo() {
  const [ms, setMs] = useState(12480);
  const [running, setRunning] = useState(() => !prefersReducedMotion());
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setMs((v) => (v + 137) % 99999), 140);
    return () => clearInterval(id);
  }, [running]);
  const formatted = (ms / 1000).toFixed(2);
  return (
    <div className="w-56 space-y-2">
      <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]">
        <span className="text-[11px] text-[var(--ink-muted)]">Proportional</span>
        <span className="text-sm font-semibold text-[var(--ink)]" style={{ fontVariantNumeric: 'proportional-nums' }}>
          ${formatted}1
        </span>
      </div>
      <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--accent)]">
        <span className="text-[11px] text-[var(--accent-text)] font-medium">Tabular</span>
        <span className="text-sm font-semibold text-[var(--ink)] tabular-nums">
          ${formatted}1
        </span>
      </div>
      <button
        type="button"
        onClick={() => setRunning((r) => !r)}
        className="block mx-auto px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink-muted)] cursor-pointer"
      >
        {running ? 'Pause' : 'Play'}
      </button>
    </div>
  );
}
