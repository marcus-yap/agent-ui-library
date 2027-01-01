import { useState } from 'react';

export function Demo() {
  const [opened, setOpened] = useState(false);

  return (
    <div className="w-56 flex flex-col gap-2">
      <button
        type="button"
        onClick={() => setOpened(true)}
        className="self-start text-[11px] font-medium text-[var(--accent-text)] underline underline-offset-2 cursor-pointer"
      >
        Jump to #refund-answer
      </button>
      <details
        open={opened}
        onToggle={(e) => setOpened(e.currentTarget.open)}
        className="rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] px-3 py-2 text-[11px]"
      >
        <summary className="font-medium text-[var(--ink)] cursor-pointer select-none">
          Refund policy
        </summary>
        <p
          id="demo-refund-answer"
          className={`mt-1.5 text-[10.5px] leading-snug text-[var(--ink-muted)] ${
            opened ? 'bg-[var(--accent-soft)]/70 rounded px-1.5 py-1 text-[var(--ink)]' : ''
          }`}
        >
          Full refund within 30 days.
        </p>
      </details>
    </div>
  );
}
