import { useState } from 'react';

export function Demo() {
  const rows = [
    { id: 'UI-12', title: 'Audit contrast', detail: 'Check dark surface text ratios.' },
    { id: 'UI-18', title: 'Add split pane', detail: 'Persist width in localStorage.' },
    { id: 'UI-24', title: 'Fix focus ring', detail: 'Restore focus on Escape.' },
  ];
  const [idx, setIdx] = useState(0);

  return (
    <div
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'j' || e.key === 'ArrowDown') {
          e.preventDefault();
          setIdx((i) => Math.min(rows.length - 1, i + 1));
        } else if (e.key === 'k' || e.key === 'ArrowUp') {
          e.preventDefault();
          setIdx((i) => Math.max(0, i - 1));
        }
      }}
      className="w-60 h-28 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] grid grid-cols-2 overflow-hidden outline-none focus:shadow-[0_0_0_2px_var(--accent)]"
    >
      <div className="border-r border-[var(--ring)] p-1 flex flex-col justify-center gap-0.5">
        {rows.map((r, i) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setIdx(i)}
            className={`px-2 py-1 rounded-md text-left text-[10.5px] truncate cursor-pointer ${
              i === idx ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] font-medium' : 'text-[var(--ink-muted)]'
            }`}
          >
            {r.title}
          </button>
        ))}
      </div>
      <div className="p-2.5 flex flex-col justify-center">
        <span className="text-[10px] font-mono text-[var(--ink-subtle)]">{rows[idx].id}</span>
        <span className="text-[11px] font-semibold text-[var(--ink)] mt-0.5">{rows[idx].title}</span>
        <span className="text-[10px] text-[var(--ink-muted)] mt-0.5 leading-snug">{rows[idx].detail}</span>
      </div>
    </div>
  );
}
