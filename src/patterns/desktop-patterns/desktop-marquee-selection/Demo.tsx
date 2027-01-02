import { useRef, useState } from 'react';

export function Demo() {
  const areaRef = useRef<HTMLDivElement | null>(null);
  const [box, setBox] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const [selected, setSelected] = useState<number[]>([]);
  const originRef = useRef<{ x: number; y: number } | null>(null);
  const items = [0, 1, 2, 3, 4, 5];
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const before = useRef<number[]>([]);
  const toggle = (list: number[], i: number) => (list.includes(i) ? list.filter((n) => n !== i) : [...list, i]);

  const updateBox = (clientX: number, clientY: number) => {
    const area = areaRef.current?.getBoundingClientRect();
    const orig = originRef.current;
    if (!area || !orig) return;
    const cx = Math.max(0, Math.min(area.width, clientX - area.left));
    const cy = Math.max(0, Math.min(area.height, clientY - area.top));
    const next = {
      x: Math.min(orig.x, cx),
      y: Math.min(orig.y, cy),
      w: Math.abs(cx - orig.x),
      h: Math.abs(cy - orig.y),
    };
    setBox(next);

    const hits: number[] = [];
    tileRefs.current.forEach((el, i) => {
      if (!el) return;
      const tr = el.getBoundingClientRect();
      const rel = { l: tr.left - area.left, r: tr.right - area.left, t: tr.top - area.top, b: tr.bottom - area.top };
      const overlap = !(rel.r < next.x || rel.l > next.x + next.w || rel.b < next.y || rel.t > next.y + next.h);
      if (overlap) hits.push(i);
    });
    setSelected(hits);
  };

  return (
    <div
      ref={areaRef}
      onPointerDown={(e) => {
        const area = areaRef.current?.getBoundingClientRect();
        if (!area) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        originRef.current = { x: e.clientX - area.left, y: e.clientY - area.top };
        setBox({ x: originRef.current.x, y: originRef.current.y, w: 0, h: 0 });
        before.current = selected;
        setSelected([]);
      }}
      onPointerMove={(e) => { if (originRef.current) updateBox(e.clientX, e.clientY); }}
      onPointerUp={(e) => {
        // A tap picks one file. A drag picks all that it touches.
        if (box && box.w < 4 && box.h < 4) {
          const hit = tileRefs.current.findIndex((el) => {
            const r = el?.getBoundingClientRect();
            return r && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
          });
          setSelected(hit < 0 ? [] : toggle(before.current, hit));
        }
        originRef.current = null;
        setBox(null);
      }}
      onPointerCancel={() => { originRef.current = null; setBox(null); }}
      className="relative w-60 h-28 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] p-3 grid grid-cols-3 gap-2 select-none touch-none cursor-crosshair overflow-hidden"
    >
      {items.map((i) => {
        const hit = selected.includes(i);
        return (
          <button
            key={i}
            type="button"
            aria-pressed={hit}
            ref={(el) => { tileRefs.current[i] = el; }}
            onKeyDown={(e) => {
              if (e.key !== 'Enter' && e.key !== ' ') return;
              e.preventDefault();
              setSelected((list) => toggle(list, i));
            }}
            className={`rounded-lg flex items-center justify-center text-[10px] font-medium transition-colors ${
              hit
                ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] ring-1 ring-[var(--accent)]'
                : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)]'
            }`}
          >
            File {i + 1}
          </button>
        );
      })}
      {box && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute border border-[var(--accent)] bg-[var(--accent)]/15 rounded-[2px]"
          style={{ left: box.x, top: box.y, width: box.w, height: box.h }}
        />
      )}
    </div>
  );
}
