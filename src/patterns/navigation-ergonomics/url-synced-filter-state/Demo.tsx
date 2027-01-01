import { useState } from 'react';

export function Demo() {
  const [tab, setTab] = useState<'all' | 'open' | 'done'>('open');
  const queryPreview = tab === 'all' ? '/issues' : `/issues?status=${tab}`;
  return (
    <div className="w-56 flex flex-col items-center gap-2.5">
      <div className="w-full px-2.5 py-1.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] font-mono text-[10.5px] text-[var(--accent-text)] truncate">
        {queryPreview}
      </div>
      <div className="flex gap-1.5">
        {(['all', 'open', 'done'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-medium capitalize cursor-pointer ${
              tab === t ? 'bg-[var(--ink)] text-[var(--bg)]' : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}
