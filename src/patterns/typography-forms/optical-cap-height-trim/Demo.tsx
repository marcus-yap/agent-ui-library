import { useState } from 'react';

export function Demo() {
  const [trimmed, setTrimmed] = useState(true);
  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="relative px-4 h-10 rounded-full bg-[var(--ink)] text-[var(--bg)] inline-flex items-center justify-center">
        <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px bg-red-400/55 pointer-events-none" />
        <span
          className="text-sm font-semibold tracking-tight leading-none transition-transform duration-150"
          style={{ transform: trimmed ? 'translateY(0px)' : 'translateY(2.5px)' }}
        >
          UPGRADE
        </span>
      </div>
      <button
        type="button"
        onClick={() => setTrimmed((t) => !t)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        {trimmed ? 'text-box-trim (centered)' : 'Default line-box (low)'}
      </button>
    </div>
  );
}
