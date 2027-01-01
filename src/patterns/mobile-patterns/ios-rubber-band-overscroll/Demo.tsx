import { useRef, useState } from 'react';
import { DemoModeToggle } from '../../DemoModeToggle';

export function Demo() {
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [crafted, setCrafted] = useState(true);
  const [blocked, setBlocked] = useState(false);
  const startY = useRef(0);

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    startY.current = e.clientY;
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const raw = e.clientY - startY.current;
    if (!crafted) {
      setOffset(0);
      setBlocked(Math.abs(raw) > 6);
      return;
    }
    setBlocked(false);
    const damped = Math.sign(raw) * Math.min(48, Math.log1p(Math.abs(raw) * 0.08) * 26);
    setOffset(damped);
  };
  const onUp = () => {
    setDragging(false);
    setOffset(0);
    setBlocked(false);
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <DemoModeToggle
        crafted={crafted}
        onChange={(v) => {
          setCrafted(v);
          setOffset(0);
          setBlocked(false);
        }}
        craftedLabel="Rubber-band"
        naiveLabel="Hard stop"
      />
      <div
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className={`w-48 h-28 rounded-2xl bg-[var(--surface)] overflow-hidden p-2 flex flex-col justify-center cursor-grab active:cursor-grabbing select-none touch-none transition-shadow ${
          blocked
            ? 'shadow-[0_0_0_2px_rgba(225,29,72,0.7)]'
            : 'shadow-[0_0_0_1px_var(--ring-strong)]'
        }`}
      >
        <div
          className="space-y-1.5"
          style={{
            transform: `translateY(${offset}px)`,
            transition: dragging || !crafted ? 'none' : 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {['Messages', 'Drafts', 'Pinned'].map((row) => (
            <div key={row} className="h-7 px-2.5 rounded-lg bg-[var(--surface-subtle)] flex items-center justify-between text-[11px] text-[var(--ink)] font-medium">
              <span>{row}</span>
              <span className="text-[10px] text-[var(--ink-subtle)]">{blocked ? 'Dead stop' : 'Pull'}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
