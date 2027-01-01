import { useState } from 'react';

export function Demo() {
  const [active, setActive] = useState(true);
  return (
    <div className="flex flex-col items-center gap-2.5">
      <div
        className={`w-56 rounded-xl bg-[var(--surface)] overflow-hidden transition-[box-shadow,opacity] duration-180 ${
          active
            ? 'shadow-[0_0_0_1px_var(--ring-strong),0_12px_28px_-10px_rgba(0,0,0,0.28)]'
            : 'shadow-[0_0_0_1px_var(--ring)] opacity-85'
        }`}
      >
        <div className="h-7 px-2.5 bg-[var(--surface-subtle)] flex items-center justify-between border-b border-[var(--ring)]">
          <div className="flex gap-1.5">
            {['bg-red-500', 'bg-amber-400', 'bg-emerald-500'].map((c, i) => (
              <span key={i} className={`w-2.5 h-2.5 rounded-full transition-colors ${active ? c : 'bg-zinc-400/60'}`} />
            ))}
          </div>
          <span className={`text-[10.5px] font-medium ${active ? 'text-[var(--ink)]' : 'text-[var(--ink-subtle)]'}`}>
            {active ? 'Focused' : 'Background'}
          </span>
        </div>
        <div className="p-3 text-xs text-[var(--ink-muted)]">Document content stays legible.</div>
      </div>
      <button
        type="button"
        onClick={() => setActive((a) => !a)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        Toggle {active ? 'inactive' : 'active'} window
      </button>
    </div>
  );
}
