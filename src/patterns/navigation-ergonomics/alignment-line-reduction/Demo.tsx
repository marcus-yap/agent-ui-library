import { useState } from 'react';

export function Demo() {
  const [snapped, setSnapped] = useState(true);
  const rows = [
    { label: 'Account', count: '2', messyIndent: 0, messyEnd: 8 },
    { label: 'Notifications', count: '14', messyIndent: 14, messyEnd: 2 },
    { label: 'Security', count: 'OK', messyIndent: 26, messyEnd: 16 },
  ];

  return (
    <div className="w-56 flex flex-col items-center gap-2">
      <div className="relative w-full p-2.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] space-y-1.5 overflow-hidden">
        {snapped ? (
          <>
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[18px] w-px bg-[var(--accent)]/45" />
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[38px] w-px bg-[var(--accent)]/45" />
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-[14px] w-px bg-[var(--accent)]/45" />
          </>
        ) : (
          [14, 28, 42, 68, 180, 200].map((lx) => (
            <span
              key={lx}
              aria-hidden="true"
              style={{ left: lx }}
              className="pointer-events-none absolute inset-y-0 w-px bg-red-500/35"
            />
          ))
        )}
        {rows.map((row) => (
          <div
            key={row.label}
            className="relative z-10 h-6 flex items-center text-[11px]"
            style={{
              paddingLeft: snapped ? 4 : row.messyIndent,
              paddingRight: snapped ? 4 : row.messyEnd,
            }}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-400/70 shrink-0 mr-2.5" />
            <span className="font-medium text-[var(--ink)] flex-1 truncate">{row.label}</span>
            <span className="text-[10px] tabular-nums text-[var(--ink-subtle)]">{row.count}</span>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setSnapped((s) => !s)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        {snapped ? '3 snapped rails (show 6 messy)' : '6 messy rails (snap to 3)'}
      </button>
    </div>
  );
}
