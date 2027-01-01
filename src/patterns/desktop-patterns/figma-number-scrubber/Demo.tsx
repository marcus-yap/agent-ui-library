import { useRef, useState } from 'react';

export function Demo() {
  const [w, setW] = useState(240);
  const [r, setR] = useState(12);
  const dragRef = useRef<{ field: 'w' | 'r'; startX: number; startVal: number } | null>(null);

  const start = (e: React.PointerEvent<HTMLLabelElement>, field: 'w' | 'r') => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { field, startX: e.clientX, startVal: field === 'w' ? w : r };
  };
  const move = (e: React.PointerEvent<HTMLLabelElement>) => {
    if (!dragRef.current) return;
    const step = e.shiftKey ? 10 : 1;
    const delta = Math.round((e.clientX - dragRef.current.startX) / 3) * step;
    if (dragRef.current.field === 'w') setW(Math.max(40, Math.min(800, dragRef.current.startVal + delta)));
    else setR(Math.max(0, Math.min(64, dragRef.current.startVal + delta)));
  };

  return (
    <div className="flex gap-2.5">
      {[
        { id: 'w' as const, label: 'W', name: 'Width', val: w, set: setW },
        { id: 'r' as const, label: 'R', name: 'Corner radius', val: r, set: setR },
      ].map((f) => (
        <div key={f.id} className="flex items-center rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden">
          <label
            onPointerDown={(e) => start(e, f.id)}
            onPointerMove={move}
            onPointerUp={() => { dragRef.current = null; }}
            className="w-7 h-8 flex items-center justify-center text-[11px] font-semibold text-[var(--ink-subtle)] hover:text-[var(--accent-text)] cursor-ew-resize select-none touch-none"
          >
            {f.label}
          </label>
          <input
            type="text"
            aria-label={f.name}
            value={f.val}
            onChange={(e) => {
              const n = Number(e.target.value);
              if (!Number.isNaN(n)) f.set(n);
            }}
            className="w-14 h-8 pr-2 bg-transparent text-xs font-medium tabular-nums text-[var(--ink)] outline-none"
          />
        </div>
      ))}
    </div>
  );
}
