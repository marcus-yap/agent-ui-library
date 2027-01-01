import { useState } from 'react';

export function Demo() {
  const [width, setWidth] = useState(148);
  const stem = 'quarterly-product-review-final';
  const suffix = '-v2.pdf';

  return (
    <div className="w-56 flex flex-col items-center gap-2">
      <div className="space-y-1.5 flex flex-col items-center w-full">
        <div style={{ width }} className="px-2 py-1 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[10.5px] font-mono text-[var(--ink-muted)] truncate">
          {stem}{suffix}
        </div>
        <div style={{ width }} className="px-2 py-1 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--accent)] text-[10.5px] font-mono text-[var(--ink)] flex min-w-0">
          <span className="truncate">{stem}</span>
          <span className="shrink-0 font-semibold text-[var(--accent-text)]">{suffix}</span>
        </div>
      </div>
      <input
        type="range"
        min={96}
        max={220}
        value={width}
        onChange={(e) => setWidth(Number(e.target.value))}
        aria-label="Filename container width"
        className="w-full accent-[var(--accent)] cursor-pointer"
      />
    </div>
  );
}
