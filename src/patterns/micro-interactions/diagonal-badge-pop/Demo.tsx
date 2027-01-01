import { useState } from 'react';
import { Bell } from 'lucide-react';

export function Demo() {
  const [count, setCount] = useState(1);
  return (
    <div className="flex flex-col items-center gap-2.5">
      <button
        type="button"
        onClick={() => setCount((c) => (c >= 9 ? 0 : c + 1))}
        aria-label={`Add a notification, ${count} now`}
        className="relative w-12 h-12 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex items-center justify-center active:scale-95 transition cursor-pointer"
      >
        <Bell className="w-5 h-5 text-[var(--ink)]" />
        {count > 0 && (
          <span
            key={count}
            className="demo-badge-pop absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-red-600 text-white text-[10px] font-semibold tabular-nums flex items-center justify-center ring-2 ring-[var(--stage)]"
          >
            {count}
          </span>
        )}
      </button>
      <span className="text-xs text-[var(--ink-muted)]">Click bell ({count})</span>
    </div>
  );
}
