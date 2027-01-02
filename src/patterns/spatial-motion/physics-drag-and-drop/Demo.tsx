import { useRef, useState } from 'react';
import { DemoModeToggle } from '../../DemoModeToggle';

export function Demo() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [dropped, setDropped] = useState(false);
  const [crafted, setCrafted] = useState(true);
  const prevRef = useRef<{ x: number; y: number; t: number } | null>(null);
  const startRef = useRef({ x: 0, y: 0 });
  const fromX = useRef(0);

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    setDropped(false);
    fromX.current = pos.x;
    startRef.current = { x: e.clientX - pos.x, y: e.clientY - pos.y };
    prevRef.current = { x: e.clientX, y: e.clientY, t: performance.now() };
  };

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !prevRef.current) return;
    const now = performance.now();
    const dt = Math.max(8, now - prevRef.current.t);
    const vx = (e.clientX - prevRef.current.x) / dt;
    const nextX = Math.max(-24, Math.min(130, e.clientX - startRef.current.x));
    const nextY = Math.max(-24, Math.min(24, e.clientY - startRef.current.y));
    setPos({ x: nextX, y: nextY });
    setTilt(crafted ? Math.max(-15, Math.min(15, vx * 14)) : 0);
    prevRef.current = { x: e.clientX, y: e.clientY, t: now };
  };

  const place = (there: boolean) => {
    setDropped(there);
    setPos({ x: there ? 112 : 0, y: 0 });
  };

  const onUp = () => {
    setDragging(false);
    setTilt(0);
    // No movement is a tap: send the card across, or back.
    if (Math.abs(pos.x - fromX.current) < 4) return place(fromX.current === 0);
    if (pos.x > 68) {
      setDropped(true);
      setPos({ x: 112, y: 0 });
    } else {
      setPos({ x: 0, y: 0 });
    }
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <DemoModeToggle
        crafted={crafted}
        onChange={(v) => {
          setCrafted(v);
          setTilt(0);
        }}
        craftedLabel="Physics"
        naiveLabel="Flat"
      />
      <div className="relative w-60 h-24 flex items-center justify-between px-3">
        <div
          className={`absolute right-3 w-24 h-20 rounded-xl border-2 border-dashed flex items-center justify-center text-[10px] font-medium transition-colors ${
            dragging && pos.x > 68
              ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-text)]'
              : 'border-zinc-300 dark:border-zinc-700 text-[var(--ink-subtle)]'
          }`}
        >
          {dropped ? '' : 'Drop here'}
        </div>

        <div
          role="button"
          tabIndex={0}
          aria-pressed={dropped}
          onKeyDown={(e) => {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            e.preventDefault();
            place(!dropped);
          }}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          style={{
            transform: `translate3d(${pos.x}px, ${pos.y}px, 0) rotate(${crafted ? tilt : 0}deg) scale(${crafted && dragging ? 1.05 : 1})`,
            transition: dragging
              ? 'none'
              : crafted
                ? 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)'
                : 'transform 140ms linear',
          }}
          className="relative z-10 w-24 h-20 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-2.5 flex flex-col justify-between shadow-lg cursor-grab active:cursor-grabbing select-none touch-none"
        >
          <div className="flex items-center justify-between text-[10px] opacity-85">
            <span>Drag or tap</span>
            {crafted && dragging && (
              <span className="font-mono tabular-nums">{tilt.toFixed(0)}°</span>
            )}
          </div>
          <span className="text-xs font-semibold">Photo.jpg</span>
        </div>
      </div>
    </div>
  );
}
