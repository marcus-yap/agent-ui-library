import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';

const MIN = 5;
const MAX = 120;
const GAP = 10; // pixels between minutes
const SLOWDOWN = 300; // milliseconds; higher spins for longer
const clamp = (n: number, low: number, high: number) => Math.min(high, Math.max(low, n));
const leanFor = (speed: number) => clamp(speed * 900, -28, 28); // speed in minutes per millisecond

export function Demo() {
  const [minutes, setMinutes] = useState(30);
  const [lean, setLean] = useState(0);
  const at = useRef(30);
  const frame = useRef(0);
  const rest = useRef(0);
  const drag = useRef<{ x: number; time: number; speed: number } | null>(null);

  const stop = () => {
    cancelAnimationFrame(frame.current);
    window.clearTimeout(rest.current);
  };
  useEffect(() => stop, []);

  const show = (value: number, speed: number) => {
    at.current = value;
    setMinutes(value);
    setLean(leanFor(speed));
  };

  /** Slows down to a whole minute, so the dial never stops between two marks. */
  const glideTo = (wanted: number) => {
    stop();
    const end = clamp(Math.round(wanted), MIN, MAX);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return show(end, 0);
    const distance = end - at.current;
    const began = performance.now();
    const step = (now: number) => {
      const left = distance * Math.exp(-Math.max(0, now - began) / SLOWDOWN);
      if (Math.abs(left) < 0.02) return show(end, 0);
      show(end - left, left / SLOWDOWN);
      frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    stop(); // a touch catches a spinning dial
    setLean(0);
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, time: e.timeStamp, speed: 0 };
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const last = drag.current;
    if (!last || e.timeStamp === last.time) return;
    const moved = (last.x - e.clientX) / GAP;
    const speed = 0.6 * (moved / (e.timeStamp - last.time)) + 0.4 * last.speed;
    drag.current = { x: e.clientX, time: e.timeStamp, speed };
    show(clamp(at.current + moved, MIN, MAX), speed);
    window.clearTimeout(rest.current);
    rest.current = window.setTimeout(() => setLean(0), 80);
  };
  const onPointerEnd = (e: PointerEvent<HTMLDivElement>) => {
    const last = drag.current;
    if (!last) return;
    drag.current = null;
    // A finger that stopped before it lifted is not a flick.
    const speed = e.timeStamp - last.time > 60 ? 0 : last.speed;
    glideTo(at.current + speed * SLOWDOWN);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const now = Math.round(at.current);
    const next = {
      ArrowRight: now + 1,
      ArrowUp: now + 1,
      ArrowLeft: now - 1,
      ArrowDown: now - 1,
      PageUp: now + 10,
      PageDown: now - 10,
      Home: MIN,
      End: MAX,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    glideTo(next);
  };

  const value = Math.round(minutes);
  const marks = Array.from({ length: 41 }, (_, i) => value - 20 + i).filter((n) => n >= MIN && n <= MAX);

  return (
    <div className="w-[calc(100%-20px)] max-w-[300px] h-[176px] rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex flex-col overflow-hidden select-none">
      <p className="pt-4 text-center text-[var(--ink)]" aria-hidden="true">
        <span className="text-[34px] leading-none font-semibold tracking-tight tabular-nums">{value}</span>
        <span className="ml-1 text-xs text-[var(--ink-muted)]">min</span>
      </p>
      <div
        role="slider"
        tabIndex={0}
        aria-label="Timer"
        aria-valuemin={MIN}
        aria-valuemax={MAX}
        aria-valuenow={value}
        aria-valuetext={`${value} minutes`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onKeyDown={onKeyDown}
        className="relative mt-auto h-[104px] touch-pan-y cursor-grab active:cursor-grabbing rounded-b-xl focus-visible:-outline-offset-2"
      >
        <div className="absolute inset-0 demo-fade-mask-x" aria-hidden="true">
          {marks.map((n) => {
            const major = n % 10 === 0;
            return (
              <span
                key={n}
                className="absolute left-1/2 top-9 w-0 flex flex-col items-center"
                style={{ transform: `translateX(${(n - minutes) * GAP}px)` }}
              >
                <span className={`w-px ${major ? 'h-5 bg-[var(--ink-muted)]' : 'h-3 bg-[var(--ink-subtle)] opacity-60'}`} />
                {major && <span className="mt-1.5 text-[11px] tabular-nums text-[var(--ink-muted)]">{n}</span>}
              </span>
            );
          })}
        </div>
        {/* The needle turns around its foot, so the tip trails behind the dial. */}
        <span
          aria-hidden="true"
          className="absolute left-1/2 -ml-[5px] top-2 w-2.5 h-[52px] flex flex-col items-center origin-bottom transition-transform duration-100 ease-out motion-reduce:transition-none"
          style={{ transform: `rotate(${-lean}deg)` }}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)]" />
          <span className="w-0.5 flex-1 rounded-full bg-[var(--accent)]" />
        </span>
      </div>
    </div>
  );
}
