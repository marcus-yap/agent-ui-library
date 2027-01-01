import { useState } from 'react';

export function Demo() {
  const [cls, setCls] = useState<'compact' | 'medium' | 'expanded'>('medium');
  return (
    <div className="w-56 flex flex-col items-center gap-2">
      <div className="w-full h-20 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden flex flex-col">
        <div className="flex-1 flex min-h-0">
          {cls === 'medium' && (
            <div className="w-7 bg-[var(--surface-subtle)] border-r border-[var(--ring)] flex flex-col items-center justify-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
              <span className="w-2 h-2 rounded-full bg-zinc-400/60" />
            </div>
          )}
          {cls === 'expanded' && (
            <div className="w-16 bg-[var(--surface-subtle)] border-r border-[var(--ring)] p-1.5 space-y-1 text-[9px]">
              <div className="px-1 rounded bg-[var(--accent-soft)] text-[var(--accent-text)] font-medium">Home</div>
              <div className="px-1 text-[var(--ink-subtle)]">Search</div>
            </div>
          )}
          <div className="flex-1 flex items-center justify-center text-[10.5px] font-medium text-[var(--ink)]">
            {cls === 'compact' ? 'Bottom bar' : cls === 'medium' ? 'Nav rail' : 'Side drawer'}
          </div>
        </div>
        {cls === 'compact' && (
          <div className="h-5 bg-[var(--surface-subtle)] border-t border-[var(--ring)] flex items-center justify-around">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
            <span className="w-2 h-2 rounded-full bg-zinc-400/60" />
            <span className="w-2 h-2 rounded-full bg-zinc-400/60" />
          </div>
        )}
      </div>
      <div className="flex gap-1 text-[10px]">
        {(['compact', 'medium', 'expanded'] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setCls(k)}
            className={`px-2 py-0.5 rounded-full capitalize cursor-pointer ${
              cls === k ? 'bg-[var(--ink)] text-[var(--bg)]' : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'
            }`}
          >
            {k}
          </button>
        ))}
      </div>
    </div>
  );
}
