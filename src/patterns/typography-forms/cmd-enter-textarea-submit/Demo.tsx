import { useState } from 'react';

export function Demo() {
  const [val, setVal] = useState('Line 1 — press Enter for newline');
  const [sent, setSent] = useState(0);
  const submit = () => {
    if (!val.trim()) return;
    setSent((s) => s + 1);
  };
  return (
    <div className="w-56 flex flex-col gap-1.5">
      <textarea
        rows={2}
        aria-label="Message"
        value={val}
        onChange={(e) => setVal(e.target.value)}
        onKeyDown={(e) => {
          if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
            e.preventDefault();
            submit();
          }
        }}
        className="w-full px-2.5 py-1.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-xs text-[var(--ink)] resize-none outline-none focus:shadow-[0_0_0_2px_var(--accent)]"
      />
      <div className="flex items-center justify-between">
        <span className="text-[10px] text-[var(--ink-subtle)] tabular-nums">
          {sent > 0 ? `Sent ${sent}×` : '⌘/Ctrl+Enter submits'}
        </span>
        <button
          type="button"
          onClick={submit}
          className="px-2.5 py-1 rounded-md bg-[var(--accent)] text-[var(--on-accent)] text-[10.5px] font-medium cursor-pointer"
        >
          Send <kbd className="font-mono opacity-80 ml-0.5">⌘↵</kbd>
        </button>
      </div>
    </div>
  );
}
