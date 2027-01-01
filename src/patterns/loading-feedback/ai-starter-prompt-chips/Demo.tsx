import { useState } from 'react';

export function Demo() {
  const [value, setValue] = useState('');
  const starters = ['Audit contrast', 'Trim filler copy', 'Add Esc trap'];

  return (
    <div className="w-56 flex flex-col gap-2">
      <div className="flex flex-wrap gap-1">
        {starters.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setValue(s)}
            className="min-h-6 px-2 rounded-full bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-text)] text-[10px] font-medium text-[var(--ink-muted)] transition-colors cursor-pointer"
          >
            {s}
          </button>
        ))}
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Ask anything…"
        className="w-full h-8 px-2.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-xs text-[var(--ink)] placeholder:text-[var(--ink-subtle)] outline-none focus:shadow-[0_0_0_2px_var(--accent)]"
      />
    </div>
  );
}
