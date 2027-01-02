import { useRef, useState } from 'react';
import type { PointerEvent } from 'react';

export function Demo() {
  const [view, setView] = useState({ x: 0, y: 0, s: 1 });
  const dragRef = useRef<{ sx: number; sy: number; ox: number; oy: number } | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const fingers = useRef(new Map<number, { x: number; y: number }>());

  const zoomAt = (factor: number, mx = 112, my = 50) => {
    setView((prev) => {
      const nextS = Math.min(2.4, Math.max(0.6, prev.s * factor));
      const ratio = nextS / prev.s;
      return {
        x: mx - (mx - prev.x) * ratio,
        y: my - (my - prev.y) * ratio,
        s: nextS,
      };
    });
  };

  // After a pinch, the finger that stays must not make the canvas jump, so the drag ends too.
  const endDrag = (e: PointerEvent) => {
    fingers.current.delete(e.pointerId);
    dragRef.current = null;
  };

  return (
    <div className="w-56 flex flex-col gap-1.5">
      <div
        ref={stageRef}
        onWheel={(e) => {
          e.preventDefault();
          e.stopPropagation();
          const rect = stageRef.current?.getBoundingClientRect();
          const mx = rect ? e.clientX - rect.left : 112;
          const my = rect ? e.clientY - rect.top : 50;
          zoomAt(e.deltaY < 0 ? 1.12 : 0.89, mx, my);
        }}
        onPointerDown={(e) => {
          fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
          dragRef.current = { sx: e.clientX, sy: e.clientY, ox: view.x, oy: view.y };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!dragRef.current) return;
          const last = fingers.current.get(e.pointerId);
          const other = [...fingers.current].find(([id]) => id !== e.pointerId)?.[1];
          fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
          if (last && other) {
            // Two fingers: zoom around the point between them.
            const rect = e.currentTarget.getBoundingClientRect();
            const before = Math.hypot(last.x - other.x, last.y - other.y);
            const now = Math.hypot(e.clientX - other.x, e.clientY - other.y);
            zoomAt(now / Math.max(1, before), (e.clientX + other.x) / 2 - rect.left, (e.clientY + other.y) / 2 - rect.top);
            return;
          }
          setView((prev) => ({
            ...prev,
            x: dragRef.current!.ox + (e.clientX - dragRef.current!.sx),
            y: dragRef.current!.oy + (e.clientY - dragRef.current!.sy),
          }));
        }}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="relative h-24 rounded-xl bg-[var(--surface-subtle)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden cursor-grab active:cursor-grabbing select-none touch-none"
        style={{ backgroundImage: 'radial-gradient(var(--stage-dot) 1px, transparent 1px)', backgroundSize: '12px 12px' }}
      >
        <div
          className="absolute inset-0 flex items-center justify-center origin-top-left"
          style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.s})` }}
        >
          <div className="px-3 py-2 rounded-lg bg-[var(--surface)] shadow-md text-[10.5px] font-semibold text-[var(--ink)] border border-[var(--accent)]/40">
            Frame A
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between text-[10px]">
        <div className="flex gap-1">
          <button type="button" aria-label="Zoom out" onClick={() => zoomAt(0.85)} className="w-6 h-6 pointer-coarse:w-8 pointer-coarse:h-8 rounded bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] cursor-pointer">−</button>
          <button type="button" aria-label="Zoom in" onClick={() => zoomAt(1.18)} className="w-6 h-6 pointer-coarse:w-8 pointer-coarse:h-8 rounded bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] cursor-pointer">+</button>
        </div>
        <button type="button" onClick={() => setView({ x: 0, y: 0, s: 1 })} className="font-mono tabular-nums text-[var(--accent-text)] cursor-pointer">
          {Math.round(view.s * 100)}% · Reset
        </button>
      </div>
    </div>
  );
}
