import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../../../utils/motion';

const REASONING_LINES = [
  'Reading layout constraints',
  'Checking color contrast ratios',
  'Pruning redundant borders',
  'Aligning tabular metrics',
  'Applying ease-out curves',
  'Verifying keyboard focus',
  'Running build check',
];

export function Demo() {
  const [offset, setOffset] = useState(0);
  const [running, setRunning] = useState(() => !prefersReducedMotion());

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setOffset((o) => (o + 1) % REASONING_LINES.length);
    }, 1100);
    return () => clearInterval(id);
  }, [running]);

  const extended = [...REASONING_LINES, ...REASONING_LINES];

  return (
    <div className="flex flex-col items-center gap-2 w-56">
      <div className="w-full h-[86px] overflow-hidden demo-fade-mask-y rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] px-3">
        <div
          className="motion-safe:transition-transform duration-350 ease-out"
          style={{ transform: `translateY(${-offset * 24 + 12}px)` }}
        >
          {extended.map((line, i) => (
            <div key={i} className="h-6 flex items-center gap-2 text-xs text-[var(--ink-muted)]">
              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${i === offset + 1 ? 'bg-[var(--accent)]' : 'bg-zinc-400/50'}`} />
              <span className={i === offset + 1 ? 'text-[var(--ink)] font-medium' : ''}>{line}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setOffset((o) => (o + 1) % REASONING_LINES.length)}
          className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink)] cursor-pointer"
        >
          Step
        </button>
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink-muted)] cursor-pointer"
        >
          {running ? 'Pause' : 'Play'}
        </button>
      </div>
    </div>
  );
}
