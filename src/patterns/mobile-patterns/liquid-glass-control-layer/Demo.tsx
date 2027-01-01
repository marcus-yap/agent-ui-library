import { useState } from 'react';
import { Home, Search, User } from 'lucide-react';

export function Demo() {
  const [opaque, setOpaque] = useState(false);
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-52 h-28 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-500/25 via-zinc-200 to-amber-500/25 dark:from-blue-900/50 dark:via-zinc-900 dark:to-indigo-900/40 p-2.5">
        <div className="rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] px-2.5 py-2 text-[10.5px] font-medium text-[var(--ink)]">
          Solid content card
        </div>
        <div
          className={`absolute bottom-2 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full flex items-center gap-2 transition ${
            opaque
              ? 'bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)]'
              : 'bg-white/60 dark:bg-zinc-900/55 backdrop-blur-lg shadow-[0_0_0_1px_rgba(255,255,255,0.5),0_6px_16px_-6px_rgba(0,0,0,0.22)]'
          }`}
        >
          <Home className="w-3.5 h-3.5 text-[var(--accent-text)]" />
          <Search className="w-3.5 h-3.5 text-[var(--ink)]" />
          <User className="w-3.5 h-3.5 text-[var(--ink)]" />
        </div>
      </div>
      <button
        type="button"
        onClick={() => setOpaque((o) => !o)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        {opaque ? 'Solid fallback ON' : 'Simulate Reduce Transparency'}
      </button>
    </div>
  );
}
