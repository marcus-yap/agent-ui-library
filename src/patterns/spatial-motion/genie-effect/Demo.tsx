import { useState } from 'react';

export function Demo() {
  const [minimized, setMinimized] = useState(false);
  return (
    <div className="relative w-60 h-36">
      <div
        className="w-52 h-24 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong),0_10px_24px_-12px_rgba(0,0,0,0.22)] p-3 flex flex-col justify-between"
        style={{
          transformOrigin: 'bottom right',
          transform: minimized
            ? 'translate(26px, 32px) scale(0.12) skewX(-18deg)'
            : 'translate(0, 0) scale(1) skewX(0deg)',
          opacity: minimized ? 0 : 1,
          transition: 'transform 320ms cubic-bezier(0.4, 0, 0.2, 1), opacity 240ms ease',
          pointerEvents: minimized ? 'none' : 'auto',
        }}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[var(--ink)]">Quick note</span>
          <button
            type="button"
            onClick={() => setMinimized(true)}
            className="text-[11px] font-medium text-[var(--accent-text)] hover:underline cursor-pointer"
          >
            Minimize
          </button>
        </div>
        <p className="text-[11px] text-[var(--ink-muted)]">Pulls straight into the dock corner.</p>
      </div>

      <button
        type="button"
        onClick={() => setMinimized(false)}
        aria-label="Restore note from dock"
        className={`absolute right-0 bottom-0 px-2.5 h-8 rounded-lg text-[11px] font-medium transition-[background-color,color,box-shadow,scale] cursor-pointer ${
          minimized
            ? 'bg-[var(--accent)] text-[var(--on-accent)] shadow-md scale-105'
            : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'
        }`}
      >
        Dock
      </button>
    </div>
  );
}
