import { useRef, useState } from 'react';
import type { PointerEvent } from 'react';

const SHEET = 112;
const DETENTS = [
  { label: 'Peek', height: 34 },
  { label: 'Half', height: 68 },
  { label: 'Full', height: SHEET },
];

export function Demo() {
  const [index, setIndex] = useState(1);
  const [pull, setPull] = useState(0); // pixels the finger has raised the sheet
  const drag = useRef<{ startY: number; y: number; time: number; speed: number } | null>(null);
  const [dragging, setDragging] = useState(false);

  const from = DETENTS[index].height;
  const wanted = from + pull;
  // Past the last stop, the sheet follows at a quarter of the speed.
  const height = wanted > SHEET ? SHEET + (wanted - SHEET) / 4 : Math.max(22, wanted);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { startY: e.clientY, y: e.clientY, time: e.timeStamp, speed: 0 };
    setDragging(true);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || e.timeStamp === d.time) return;
    d.speed = (d.y - e.clientY) / (e.timeStamp - d.time);
    d.y = e.clientY;
    d.time = e.timeStamp;
    setPull(d.startY - e.clientY);
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    setDragging(false);
    setPull(0);
    if (!d) return;
    // A flick counts as more distance, so a short fast swipe reaches the next stop.
    const speed = e.timeStamp - d.time > 80 ? 0 : d.speed;
    const end = from + (d.startY - e.clientY) + speed * 120;
    const distance = DETENTS.map((stop) => Math.abs(stop.height - end));
    setIndex(distance.indexOf(Math.min(...distance)));
  };

  return (
    <div className="relative w-52 h-[152px] rounded-2xl bg-zinc-200/70 dark:bg-zinc-900 shadow-[inset_0_0_0_1px_var(--ring-strong)] overflow-hidden">
      <div role="group" aria-label="Sheet height" className="p-2 flex justify-center gap-1">
        {DETENTS.map(({ label }, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
            className={`px-2.5 py-1 rounded-full text-[11px] leading-4 font-medium cursor-pointer ${
              index === i ? 'bg-[var(--ink)] text-[var(--bg)]' : 'bg-[var(--surface)]/80 text-[var(--ink-muted)]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="absolute inset-x-0 top-full h-44 px-3 rounded-t-2xl bg-[var(--surface)] shadow-[0_-4px_16px_-4px_rgba(0,0,0,0.2)] touch-none select-none cursor-grab active:cursor-grabbing motion-reduce:transition-none"
        style={{
          transform: `translateY(${-height}px)`,
          transition: dragging ? 'none' : 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <span aria-hidden="true" className="block mx-auto mt-2 w-9 h-1 rounded-full bg-[var(--ink-subtle)] opacity-50" />
        <p className="mt-2 text-xs font-semibold text-center text-[var(--ink)]">Nearby cafes</p>
        <p className="mt-2 h-7 rounded-lg bg-[var(--surface-subtle)] text-[11px] leading-7 text-center text-[var(--ink-muted)]">Corner Bakery, 4 min</p>
        <p className="mt-1.5 h-7 rounded-lg bg-[var(--surface-subtle)] text-[11px] leading-7 text-center text-[var(--ink-muted)]">Harbor Coffee, 9 min</p>
      </div>
    </div>
  );
}
