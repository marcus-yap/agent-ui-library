import { useRef, useState } from 'react';

export function Demo() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [pct, setPct] = useState(44);
  const [dragging, setDragging] = useState(false);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !wrapRef.current) return;
    const r = wrapRef.current.getBoundingClientRect();
    const next = ((e.clientX - r.left) / r.width) * 100;
    setPct(Math.max(25, Math.min(75, next)));
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={onMove}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      className="w-60 h-28 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex overflow-hidden select-none touch-none"
    >
      <div style={{ width: `${pct}%` }} className="p-2.5 bg-[var(--surface-subtle)] flex flex-col justify-between text-[10.5px]">
        <span className="font-semibold text-[var(--ink)]">Tree</span>
        <span className="tabular-nums text-[var(--ink-subtle)]">{Math.round(pct)}%</span>
      </div>
      <div
        role="separator"
        tabIndex={0}
        aria-label="Resize panes"
        aria-valuemin={25}
        aria-valuemax={75}
        aria-valuenow={Math.round(pct)}
        onKeyDown={(e) => {
          const step = { ArrowLeft: -5, ArrowRight: 5, Home: -100, End: 100 }[e.key];
          if (step === undefined) return;
          e.preventDefault();
          setPct((p) => Math.max(25, Math.min(75, p + step)));
        }}
        aria-orientation="vertical"
        onDoubleClick={() => setPct(50)}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
        }}
        className={`w-2 -mx-0.5 pointer-coarse:w-7 pointer-coarse:-mx-3 z-10 cursor-col-resize flex items-center justify-center group`}
      >
        <span className={`w-[2px] h-full transition-colors ${dragging ? 'bg-[var(--accent)]' : 'bg-[var(--ring-strong)] group-hover:bg-[var(--accent)]'}`} />
      </div>
      <div className="flex-1 p-2.5 flex flex-col justify-between text-[10.5px]">
        <span className="font-semibold text-[var(--ink)]">Editor</span>
        <span className="tabular-nums text-[var(--ink-subtle)]">{Math.round(100 - pct)}%</span>
      </div>
    </div>
  );
}
