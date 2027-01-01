import { useState } from 'react';

export function Demo() {
  const [actionsOpen, setActionsOpen] = useState(false);
  return (
    <div className="relative w-60 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong),0_8px_20px_-12px_rgba(0,0,0,0.2)] overflow-hidden">
      <div className="p-2 space-y-1">
        <div className="px-2 py-1.5 rounded-lg bg-[var(--accent-soft)] text-xs font-medium text-[var(--accent-text)]">
          agent-ui-library
        </div>
        <div className="px-2 py-1 rounded-lg text-xs text-[var(--ink-muted)]">
          skills/ui-unslop
        </div>
      </div>
      {actionsOpen && (
        <div className="absolute right-2 bottom-9 w-36 p-1 rounded-lg bg-[var(--surface)] shadow-xl ring-1 ring-black/12 dark:ring-white/15 text-[11px] demo-fade-in">
          <button type="button" onClick={() => setActionsOpen(false)} className="w-full text-left px-2 py-1 rounded hover:bg-[var(--surface-subtle)] text-[var(--ink)] cursor-pointer">
            Copy GitHub URL
          </button>
          <button type="button" onClick={() => setActionsOpen(false)} className="w-full text-left px-2 py-1 rounded hover:bg-[var(--surface-subtle)] text-[var(--ink)] cursor-pointer">
            Open in editor
          </button>
        </div>
      )}
      <div className="h-8 px-2.5 border-t border-[var(--ring)] bg-[var(--surface-subtle)]/70 flex items-center justify-between text-[10px]">
        <span className="text-[var(--ink-subtle)]">Launcher</span>
        <div className="flex items-center gap-2">
          <span className="text-[var(--ink)] font-medium">↵ Open</span>
          <button
            type="button"
            onClick={() => setActionsOpen((o) => !o)}
            className="px-1.5 py-0.5 rounded bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[var(--ink)] font-medium cursor-pointer"
          >
            ⌘K Actions
          </button>
        </div>
      </div>
    </div>
  );
}
