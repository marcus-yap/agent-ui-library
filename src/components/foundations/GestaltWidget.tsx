import { useState } from 'react';

/** Gestalt Law of Proximity comparator. */
export function GestaltWidget() {
  const [grouped, setGrouped] = useState(true);

  return (
    <div className="rounded-xl bg-[var(--stage)] p-4 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold text-[var(--ink)]">
          Law of Proximity: {grouped ? '4px label / 20px field gap' : 'Uniform 12px gap (ambiguous)'}
        </span>
        <button
          type="button"
          onClick={() => setGrouped((g) => !g)}
          className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[var(--accent)] text-[var(--on-accent)] cursor-pointer"
        >
          {grouped ? 'Show flat spacing' : 'Fix with proximity'}
        </button>
      </div>

      <div
        className="rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] p-3 max-w-sm"
        style={{ display: 'flex', flexDirection: 'column', gap: grouped ? 20 : 12 }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: grouped ? 4 : 12 }}>
          <span className="text-[11px] font-medium text-[var(--ink)]">Workspace name</span>
          <div className="h-8 rounded-lg bg-[var(--surface-subtle)] px-2.5 flex items-center text-xs text-[var(--ink-muted)]">
            Acme Studio
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: grouped ? 4 : 12 }}>
          <span className="text-[11px] font-medium text-[var(--ink)]">Billing email</span>
          <div className="h-8 rounded-lg bg-[var(--surface-subtle)] px-2.5 flex items-center text-xs text-[var(--ink-muted)]">
            team@acme.example
          </div>
        </div>
      </div>
    </div>
  );
}
