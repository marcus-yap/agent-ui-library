import { useRef, useState } from 'react';
import type { PointerEvent } from 'react';

export function Demo() {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const containerRef = useRef<HTMLDivElement | null>(null);
  const track = (e: PointerEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };
  const cells = ['Edge', 'KV', 'Queues', 'Logs'];

  return (
    <div
      ref={containerRef}
      onPointerDown={track}
      onPointerMove={track}
      onPointerLeave={() => setPos({ x: -200, y: -200 })}
      className="touch-pan-y select-none relative w-56 grid grid-cols-2 gap-1.5"
    >
      {cells.map((label, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const relX = pos.x - col * 114;
        const relY = pos.y - row * 50;
        return (
          <div
            key={label}
            className="p-[1.5px] rounded-xl"
            style={{
              background: `radial-gradient(120px circle at ${relX}px ${relY}px, var(--accent), var(--ring-strong) 62%)`,
            }}
          >
            <div className="h-11 rounded-[10.5px] bg-[var(--surface)] flex items-center justify-center text-[11px] font-semibold text-[var(--ink)]">
              {label}
            </div>
          </div>
        );
      })}
    </div>
  );
}
