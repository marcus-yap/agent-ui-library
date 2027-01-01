import { useState } from 'react';

export function Demo() {
  const [open, setOpen] = useState(false);
  const [last, setLast] = useState('Click stage');
  const items = [
    { label: 'Select', x: 0, y: -32 },
    { label: 'Cut', x: 42, y: 0 },
    { label: 'Fill', x: 0, y: 32 },
    { label: 'Note', x: -42, y: 0 },
  ];

  return (
    <div
      onClick={() => setOpen((o) => !o)}
      className="relative w-56 h-28 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex items-center justify-center cursor-pointer select-none overflow-hidden"
    >
      {!open ? (
        <span className="text-[11px] font-medium text-[var(--ink-muted)]">
          {last} · open wheel
        </span>
      ) : (
        <div className="relative flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="w-7 h-7 rounded-full bg-[var(--ink)] text-[var(--bg)] text-[10px] font-semibold cursor-pointer"
          >
            ×
          </button>
          {items.map((it) => (
            <button
              key={it.label}
              type="button"
              onClick={() => {
                setLast(`Picked ${it.label}`);
                setOpen(false);
              }}
              className="absolute px-2 py-0.5 rounded-full bg-[var(--surface-subtle)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] text-[10px] font-medium text-[var(--ink)] shadow-sm transition-colors cursor-pointer"
              style={{ transform: `translate(${it.x}px, ${it.y}px)` }}
            >
              {it.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
