import { useState } from 'react';

export function Demo() {
  const [os, setOs] = useState<'macos' | 'windows'>('macos');
  return (
    <div className="w-56 flex flex-col items-center gap-2.5">
      <div className="w-full p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] space-y-2.5">
        <div className="text-[11px] font-semibold text-[var(--ink)]">Export preset?</div>
        <div className="flex justify-end gap-1.5 text-[10.5px] font-medium">
          {os === 'macos' ? (
            <>
              <span className="px-2.5 py-1 rounded-md bg-[var(--surface-subtle)] text-[var(--ink)]">Cancel</span>
              <span className="px-2.5 py-1 rounded-md bg-[var(--accent)] text-[var(--on-accent)]">Save</span>
            </>
          ) : (
            <>
              <span className="px-2.5 py-1 rounded-md bg-[var(--accent)] text-[var(--on-accent)]">Save</span>
              <span className="px-2.5 py-1 rounded-md bg-[var(--surface-subtle)] text-[var(--ink)]">Cancel</span>
            </>
          )}
        </div>
      </div>
      <div className="flex gap-1.5 text-[10.5px]">
        <button
          type="button"
          onClick={() => setOs('macos')}
          className={`px-2.5 py-0.5 rounded-full cursor-pointer ${os === 'macos' ? 'bg-[var(--ink)] text-[var(--bg)]' : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'}`}
        >
          macOS (right)
        </button>
        <button
          type="button"
          onClick={() => setOs('windows')}
          className={`px-2.5 py-0.5 rounded-full cursor-pointer ${os === 'windows' ? 'bg-[var(--ink)] text-[var(--bg)]' : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'}`}
        >
          Windows (left)
        </button>
      </div>
    </div>
  );
}
