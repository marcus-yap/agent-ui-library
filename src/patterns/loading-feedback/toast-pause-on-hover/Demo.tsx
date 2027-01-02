import { useState } from 'react';

export function Demo() {
  const [paused, setPaused] = useState(false);
  const [runId, setRunId] = useState(1);

  return (
    <div className="w-56 flex flex-col items-center gap-2.5">
      <div
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        className="touch-pan-y select-none relative w-full rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden p-2.5 flex items-center justify-between text-[11px]"
      >
        <span className="font-medium text-[var(--ink)]">
          {paused ? 'Timer paused' : 'Archived item'}
        </span>
        <span className="text-[var(--accent-text)] font-medium">Undo</span>
        <span
          key={runId}
          aria-hidden="true"
          className="demo-toast-timer absolute inset-x-0 bottom-0 h-[2px] bg-[var(--accent)]"
          style={{ animationPlayState: paused ? 'paused' : 'running' }}
        />
      </div>
      <button
        type="button"
        onClick={() => setRunId((r) => r + 1)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        Replay countdown
      </button>
    </div>
  );
}
