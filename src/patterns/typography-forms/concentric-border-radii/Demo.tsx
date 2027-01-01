import { useState } from 'react';

export function Demo() {
  const [pad, setPad] = useState(12);
  const [matched, setMatched] = useState(true);
  const innerR = 10;
  const outerR = matched ? innerR + pad : innerR;

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div
        className="bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] transition-[padding,border-radius]"
        style={{ padding: pad, borderRadius: outerR }}
      >
        <div
          className="w-36 h-12 bg-[var(--accent-soft)] shadow-[inset_0_0_0_1px_rgba(37,99,235,0.3)] flex items-center justify-center text-[11px] font-medium text-[var(--accent-text)] tabular-nums"
          style={{ borderRadius: innerR }}
        >
          outer {outerR}px · inner {innerR}px
        </div>
      </div>
      <div className="flex items-center gap-2 w-52">
        <input
          type="range"
          min={4}
          max={20}
          value={pad}
          onChange={(e) => setPad(Number(e.target.value))}
          aria-label="Outer padding"
          className="flex-1 accent-[var(--accent)] cursor-pointer"
        />
        <button
          type="button"
          onClick={() => setMatched((m) => !m)}
          className="text-[11px] font-medium text-[var(--accent-text)] shrink-0 cursor-pointer"
        >
          {matched ? 'Concentric' : 'Equal'}
        </button>
      </div>
    </div>
  );
}
