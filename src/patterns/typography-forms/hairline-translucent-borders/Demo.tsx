import { useState } from 'react';

export function Demo() {
  const [translucent, setTranslucent] = useState(true);
  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="p-3 rounded-xl bg-gradient-to-br from-blue-50 to-zinc-100 dark:from-zinc-900 dark:to-blue-950/40 flex gap-2.5">
        <div
          className={`w-24 h-16 rounded-lg bg-[var(--surface)] p-2.5 flex flex-col justify-center text-[11px] ${
            translucent
              ? 'shadow-[0_0_0_1px_rgba(17,17,19,0.08),0_2px_6px_-2px_rgba(0,0,0,0.06)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.1)]'
              : 'border-2 border-zinc-400 dark:border-zinc-500'
          }`}
        >
          <span className="font-semibold text-[var(--ink)]">Surface</span>
          <span className="text-[10px] text-[var(--ink-muted)]">{translucent ? 'Hairline' : 'Opaque'}</span>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setTranslucent((t) => !t)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        {translucent ? 'Compare harsh solid border' : 'Use translucent hairline'}
      </button>
    </div>
  );
}
