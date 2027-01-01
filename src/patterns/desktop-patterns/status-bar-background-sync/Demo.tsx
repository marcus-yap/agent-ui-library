import { useState } from 'react';
import { GitBranch } from 'lucide-react';

export function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative w-60 h-28 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex flex-col justify-between overflow-hidden">
      <div className="p-3 text-xs text-[var(--ink-muted)]">Active workspace</div>
      {open && (
        <div className="absolute right-2 bottom-7 w-44 p-2 rounded-lg bg-[var(--surface)] shadow-xl ring-1 ring-black/10 dark:ring-white/15 text-[10.5px] space-y-1 demo-fade-in">
          <div className="flex justify-between"><span className="text-[var(--ink)]">Typecheck</span><span className="text-emerald-600 dark:text-emerald-400">OK</span></div>
          <div className="flex justify-between"><span className="text-[var(--ink)]">Index</span><span className="tabular-nums text-[var(--ink-subtle)]">180 items</span></div>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="h-6 px-2.5 border-t border-[var(--ring)] bg-[var(--surface-subtle)] flex items-center justify-between text-[10px] text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
      >
        <span className="inline-flex items-center gap-1"><GitBranch className="w-3 h-3" /> main</span>
        <span className="tabular-nums">Synced · 0 errors</span>
      </button>
    </div>
  );
}
