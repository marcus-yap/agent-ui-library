import { useState } from 'react';

export function Demo() {
  const [openIdx, setOpenIdx] = useState<number | null>(1);
  const notes = [
    'Target >= 44×44pt on touch screens.',
    'Start popovers at scale(0.94), never 0.',
  ];

  return (
    <div className="relative w-56 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] p-3 space-y-2 text-[11px] leading-relaxed text-[var(--ink)]">
      <div>
        Keep controls tactile{' '}
        <button
          type="button"
          onClick={() => setOpenIdx((c) => (c === 0 ? null : 0))}
          className={`px-1 rounded text-[10px] font-mono font-semibold cursor-pointer ${
            openIdx === 0 ? 'bg-[var(--accent)] text-[var(--on-accent)]' : 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
          }`}
        >
          1
        </button>{' '}
        and grounded{' '}
        <button
          type="button"
          onClick={() => setOpenIdx((c) => (c === 1 ? null : 1))}
          className={`px-1 rounded text-[10px] font-mono font-semibold cursor-pointer ${
            openIdx === 1 ? 'bg-[var(--accent)] text-[var(--on-accent)]' : 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
          }`}
        >
          2
        </button>
        .
      </div>
      <div
        className="p-2 rounded-lg bg-[var(--surface-subtle)] shadow-[inset_0_0_0_1px_var(--ring)] text-[10.5px] text-[var(--ink-muted)] transition-[opacity,transform] duration-[170ms] ease-out origin-top-left"
        style={{
          opacity: openIdx !== null ? 1 : 0,
          transform: openIdx !== null ? 'scale(1)' : 'scale(0.94)',
        }}
      >
        {openIdx !== null ? `[${openIdx + 1}] ${notes[openIdx]}` : 'Click a badge above.'}
      </div>
    </div>
  );
}
