import { useState, type ReactNode } from 'react';

interface SlopCompareStageProps {
  slop: ReactNode;
  crafted: ReactNode;
  defaultMode?: 'slop' | 'crafted';
}

export function SlopCompareStage({ slop, crafted, defaultMode = 'slop' }: SlopCompareStageProps) {
  const [mode, setMode] = useState<'slop' | 'crafted'>(defaultMode);

  return (
    <div className="relative h-full w-full flex flex-col justify-between p-3">
      <div className="flex-1 flex items-center justify-center min-h-0 overflow-hidden">
        <div
          key={mode}
          className="w-full flex items-center justify-center demo-fade-in"
        >
          {mode === 'slop' ? slop : crafted}
        </div>
      </div>

      <div className="pt-2 flex justify-center shrink-0">
        <div
          role="group"
          aria-label="Compare AI Slop vs Crafted"
          className="relative inline-grid grid-cols-2 p-0.5 rounded-full bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[11px] font-medium"
        >
          <span
            aria-hidden="true"
            className={`absolute top-0.5 bottom-0.5 w-[calc(50%-2px)] rounded-full transition-transform duration-200 ease-out ${
              mode === 'slop'
                ? 'left-0.5 translate-x-0 bg-red-500/12 ring-1 ring-red-500/25'
                : 'left-0.5 translate-x-full bg-emerald-500/14 ring-1 ring-emerald-500/30'
            }`}
          />
          <button
            type="button"
            onClick={() => setMode('slop')}
            aria-pressed={mode === 'slop'}
            className={`relative z-10 px-3 py-1 rounded-full transition-colors cursor-pointer ${
              mode === 'slop' ? 'text-red-600 dark:text-red-400' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            Slop
          </button>
          <button
            type="button"
            onClick={() => setMode('crafted')}
            aria-pressed={mode === 'crafted'}
            className={`relative z-10 px-3 py-1 rounded-full transition-colors cursor-pointer ${
              mode === 'crafted' ? 'text-emerald-700 dark:text-emerald-400' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            Crafted
          </button>
        </div>
      </div>
    </div>
  );
}
