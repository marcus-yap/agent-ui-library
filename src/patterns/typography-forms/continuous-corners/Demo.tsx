import { useState } from 'react';

export function Demo() {
  const [smooth, setSmooth] = useState(true);
  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="relative w-24 h-24 flex items-center justify-center">
        {smooth ? (
          <svg viewBox="0 0 100 100" className="w-24 h-24 drop-shadow-sm" aria-label="Continuous squircle corner">
            <path
              d="M50,4 C80,4 96,20 96,50 C96,80 80,96 50,96 C20,96 4,80 4,50 C4,20 20,4 50,4 Z"
              fill="var(--accent)"
            />
          </svg>
        ) : (
          <div className="w-[88px] h-[88px] rounded-[24px] bg-zinc-700 dark:bg-zinc-300 shadow-sm" />
        )}
      </div>
      <button
        type="button"
        onClick={() => setSmooth((s) => !s)}
        className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink)] cursor-pointer"
      >
        {smooth ? 'Continuous (squircle)' : 'Standard border-radius'}
      </button>
    </div>
  );
}
