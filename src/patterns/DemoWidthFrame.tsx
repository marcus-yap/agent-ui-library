import { useId, useState, type ReactNode } from 'react';

interface DemoWidthFrameProps {
  /** Narrowest width in px. The widest is the width of the stage. */
  min: number;
  /** Starting point between the two, from 0 to 100. */
  initial?: number;
  children: ReactNode;
}

/** A frame that the visitor can resize, for demos that respond to their own width. */
export function DemoWidthFrame({ min, initial = 100, children }: DemoWidthFrameProps) {
  const id = useId();
  const [percent, setPercent] = useState(initial);
  return (
    <div className="w-[calc(100%-20px)] max-w-[340px] flex flex-col gap-2.5">
      <div style={{ width: `calc(${min}px + (100% - ${min}px) * ${percent / 100})` }}>{children}</div>
      <div className="flex items-center gap-2.5">
        <label htmlFor={id} className="text-[11px] text-[var(--ink-muted)] whitespace-nowrap">
          Container width
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          step={2}
          value={percent}
          aria-valuetext={`${percent}%`}
          onChange={(e) => setPercent(Number(e.target.value))}
          className="h-6 flex-1 min-w-0 accent-[var(--accent)] dark:scheme-dark cursor-ew-resize"
        />
      </div>
    </div>
  );
}
