import { useRef, useState } from 'react';
import { ArrowUp, GripVertical } from 'lucide-react';
import { DemoModeToggle } from '../../DemoModeToggle';

export function Demo() {
  const [items, setItems] = useState(['Design review', 'Ship tokens', 'Run audit']);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [overIdx, setOverIdx] = useState<number | null>(null);
  const [dragY, setDragY] = useState(0);
  const [crafted, setCrafted] = useState(true);
  const startYRef = useRef(0);
  const rowH = 34;

  const getVisualShift = (i: number) => {
    if (!crafted || dragIdx === null || overIdx === null || i === dragIdx) return 0;
    if (dragIdx < overIdx && i > dragIdx && i <= overIdx) return -rowH;
    if (dragIdx > overIdx && i >= overIdx && i < dragIdx) return rowH;
    return 0;
  };

  const startDrag = (e: React.PointerEvent<HTMLDivElement>, idx: number) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragIdx(idx);
    setOverIdx(idx);
    setDragY(0);
    startYRef.current = e.clientY;
  };

  const moveDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragIdx === null) return;
    const dy = e.clientY - startYRef.current;
    setDragY(dy);
    const nextOver = Math.max(0, Math.min(items.length - 1, dragIdx + Math.round(dy / rowH)));
    setOverIdx(nextOver);
  };

  const endDrag = () => {
    if (dragIdx !== null && overIdx !== null && dragIdx !== overIdx) {
      setItems((prev) => {
        const next = [...prev];
        const [moved] = next.splice(dragIdx, 1);
        next.splice(overIdx, 0, moved);
        return next;
      });
    }
    setDragIdx(null);
    setOverIdx(null);
    setDragY(0);
  };

  /** The same result without a drag. */
  const moveUp = (i: number) =>
    setItems((prev) => {
      const next = [...prev];
      [next[i - 1], next[i]] = [next[i], next[i - 1]];
      return next;
    });

  return (
    <div className="flex flex-col items-center gap-2">
      <DemoModeToggle
        crafted={crafted}
        onChange={setCrafted}
        craftedLabel="Gap slide"
        naiveLabel="Instant"
      />
      <div className="relative w-52" style={{ height: items.length * rowH }}>
        {items.map((label, i) => {
          const isDragging = dragIdx === i;
          const shift = isDragging ? dragY : getVisualShift(i);
          return (
            <div
              key={label}
              onPointerDown={(e) => startDrag(e, i)}
              onPointerMove={moveDrag}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              style={{
                top: i * rowH,
                height: rowH - 6,
                transform: `translateY(${shift}px) scale(${crafted && isDragging ? 1.03 : 1})`,
                transition: isDragging || !crafted ? 'none' : 'transform 190ms cubic-bezier(0.22, 1, 0.36, 1)',
                zIndex: isDragging ? 20 : 1,
              }}
              className={`absolute left-0 right-0 px-2.5 rounded-lg bg-[var(--surface)] flex items-center gap-2 text-xs font-medium text-[var(--ink)] select-none touch-none cursor-grab active:cursor-grabbing ${
                isDragging
                  ? 'shadow-[0_0_0_1px_var(--accent),0_10px_22px_-10px_rgba(0,0,0,0.3)]'
                  : 'shadow-[0_0_0_1px_var(--ring)]'
              }`}
            >
              <GripVertical className="w-3.5 h-3.5 text-[var(--ink-subtle)]" />
              <span>{label}</span>
              {i > 0 && (
                <button
                  type="button"
                  aria-label={`Move ${label} up`}
                  title="Move up"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => moveUp(i)}
                  className="ml-auto -mr-1.5 w-6 h-6 rounded-md text-[var(--ink-subtle)] hover:text-[var(--ink)] hover:bg-[var(--surface-subtle)] inline-flex items-center justify-center cursor-pointer"
                >
                  <ArrowUp aria-hidden="true" className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
