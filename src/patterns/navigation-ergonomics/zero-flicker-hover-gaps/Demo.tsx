import { useState } from 'react';
import { releaseTouch } from '../../touch';

export function Demo() {
  const rows = ['General', 'Billing', 'Members'];
  const [hovered, setHovered] = useState<number | null>(null);
  const [bridged, setBridged] = useState(true);

  return (
    <div className="w-56 flex flex-col items-center gap-2">
      <div
        onPointerDown={releaseTouch}
        onPointerLeave={() => setHovered(null)}
        className={`touch-none select-none w-full p-1.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex flex-col ${
          bridged ? 'gap-0' : 'gap-2.5'
        }`}
      >
        {rows.map((label, i) => (
          <div
            key={label}
            onPointerEnter={() => setHovered(i)}
            className={`${bridged ? 'py-1' : 'py-0'} cursor-pointer`}
          >
            <div
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors ${
                hovered === i
                  ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                  : 'text-[var(--ink-muted)]'
              }`}
            >
              {label}
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between w-full text-[10.5px]">
        <span className="text-[var(--ink-subtle)]">
          Over: <strong className="text-[var(--ink)]">{hovered !== null ? rows[hovered] : 'gap/none'}</strong>
        </span>
        <button
          type="button"
          onClick={() => setBridged((b) => !b)}
          className="text-[var(--accent-text)] font-medium cursor-pointer"
        >
          {bridged ? 'Zero-gap (show gap)' : 'Gapped (fix)'}
        </button>
      </div>
    </div>
  );
}
