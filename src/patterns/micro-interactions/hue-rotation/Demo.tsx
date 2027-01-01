import { useState } from 'react';

export function Demo() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="flex flex-col items-center gap-3">
      <span
        className={`text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-600 via-violet-500 to-rose-500 bg-clip-text text-transparent ${
          paused ? '' : 'demo-hue-cycle'
        }`}
      >
        Pro Studio
      </span>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
      >
        {paused ? 'Resume cycle' : 'Pause cycle'}
      </button>
    </div>
  );
}
