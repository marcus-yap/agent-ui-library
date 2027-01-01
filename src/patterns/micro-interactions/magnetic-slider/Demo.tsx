import { useRef, useState } from 'react';

export function Demo() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [ratio, setRatio] = useState(0.25);
  const [dragging, setDragging] = useState(false);
  const stops = 5;

  const updateFromClientX = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return;
    const raw = (clientX - rect.left) / rect.width;
    setRatio(Math.max(0, Math.min(1, raw)));
  };

  const snapRatio = (value: number) => Math.round(value * (stops - 1)) / (stops - 1);
  const currentStep = Math.round(snapRatio(ratio) * (stops - 1)) + 1;

  return (
    <div className="w-56 flex flex-col gap-3">
      <div className="flex items-baseline justify-between">
        <span className="text-xs text-[var(--ink-muted)]">Level</span>
        <span className="text-sm font-semibold tabular-nums text-[var(--ink)]">{currentStep} / {stops}</span>
      </div>
      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-valuemin={1}
        aria-valuemax={stops}
        aria-valuenow={currentStep}
        aria-label="Magnetic level slider"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') setRatio((r) => Math.min(1, snapRatio(r) + 1 / (stops - 1)));
          if (e.key === 'ArrowLeft') setRatio((r) => Math.max(0, snapRatio(r) - 1 / (stops - 1)));
        }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!dragging) return;
          updateFromClientX(e.clientX);
        }}
        onPointerUp={() => {
          setDragging(false);
          setRatio((r) => snapRatio(r));
        }}
        onPointerCancel={() => {
          setDragging(false);
          setRatio((r) => snapRatio(r));
        }}
        className="relative h-8 flex items-center cursor-pointer touch-none select-none"
      >
        <div className="w-full h-1.5 rounded-full bg-zinc-200 dark:bg-zinc-800 relative">
          <div
            className="h-full rounded-full bg-[var(--accent)]"
            style={{
              width: `${ratio * 100}%`,
              transition: dragging ? 'none' : 'width 240ms cubic-bezier(0.34, 1.4, 0.64, 1)',
            }}
          />
          {Array.from({ length: stops }).map((_, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-zinc-400/70 dark:bg-zinc-500/70"
              style={{ left: `${(i / (stops - 1)) * 100}%` }}
            />
          ))}
        </div>
        <span
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.14),0_2px_6px_rgba(0,0,0,0.16)]"
          style={{
            left: `${ratio * 100}%`,
            transition: dragging ? 'none' : 'left 240ms cubic-bezier(0.34, 1.4, 0.64, 1)',
          }}
        />
      </div>
    </div>
  );
}
