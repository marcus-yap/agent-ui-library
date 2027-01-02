import { useState } from 'react';

/** Fluent 2 macOS vs Windows dialog. */
export function Fluent2Widget() {
  const [os, setOs] = useState<'macos' | 'windows'>('macos');

  return (
    <div className="rounded-xl bg-[var(--stage)] p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex rounded-lg p-0.5 bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[11px] font-medium">
          <button
            type="button"
            onClick={() => setOs('macos')}
            className={`px-2.5 py-1 rounded-md cursor-pointer ${
              os === 'macos' ? 'bg-[var(--ink)] text-[var(--bg)]' : 'text-[var(--ink-muted)]'
            }`}
          >
            macOS (HIG)
          </button>
          <button
            type="button"
            onClick={() => setOs('windows')}
            className={`px-2.5 py-1 rounded-md cursor-pointer ${
              os === 'windows' ? 'bg-[var(--ink)] text-[var(--bg)]' : 'text-[var(--ink-muted)]'
            }`}
          >
            Windows (Fluent 2)
          </button>
        </div>
        <span className="text-[11px] font-mono text-[var(--ink-subtle)]">
          {os === 'macos' ? 'SF Pro · ⌘S' : 'Segoe UI · Ctrl+S'}
        </span>
      </div>

      <div className="rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong),0_10px_24px_-12px_rgba(0,0,0,0.18)] p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span
            className="text-sm font-semibold text-[var(--ink)]"
            style={{ fontFamily: os === 'macos' ? '-apple-system, BlinkMacSystemFont, sans-serif' : '"Segoe UI", system-ui, sans-serif' }}
          >
            Save changes to draft?
          </span>
          <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[var(--surface-subtle)] text-[var(--ink-subtle)]">
            Esc
          </kbd>
        </div>
        <p className="text-xs text-[var(--ink-muted)]">
          One filled primary action. Focus traps inside the dialog and returns to the trigger on close.
        </p>
        <div className="flex items-center justify-end gap-2 pt-1">
          {os === 'macos' ? (
            <>
              <button type="button" className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--surface-subtle)] text-[var(--ink)]">
                Cancel
              </button>
              <button type="button" className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--accent)] text-[var(--on-accent)] inline-flex items-center gap-1.5">
                Save <kbd className="text-[10px] font-mono">⌘S</kbd>
              </button>
            </>
          ) : (
            <>
              <button type="button" className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--accent)] text-[var(--on-accent)] inline-flex items-center gap-1.5">
                Save <kbd className="text-[10px] font-mono">Ctrl+S</kbd>
              </button>
              <button type="button" className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--surface-subtle)] text-[var(--ink)]">
                Cancel
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
