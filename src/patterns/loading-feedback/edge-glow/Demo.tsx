import { useState } from 'react';
import { Sparkles } from 'lucide-react';

export function Demo() {
  const [active, setActive] = useState(true);
  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="relative w-52 h-20 rounded-2xl p-[2px] overflow-hidden shadow-[0_0_0_1px_var(--ring)]">
        <div
          aria-hidden="true"
          className={`absolute -inset-[100%] demo-edge-glow-rotator transition-opacity duration-300 ${
            active ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'conic-gradient(from 0deg, transparent 42%, #f59e0b 65%, #3b82f6 82%, transparent 100%)',
          }}
        />
        <div className="relative z-10 w-full h-full rounded-[14px] bg-[var(--surface)] flex items-center justify-center gap-2 px-3">
          <Sparkles className={`w-4 h-4 ${active ? 'text-[var(--accent-text)]' : 'text-[var(--ink-subtle)]'}`} />
          <span className="text-xs font-medium text-[var(--ink)]">
            {active ? 'Drafting reply...' : 'Idle'}
          </span>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setActive((a) => !a)}
        className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
      >
        {active ? 'Set idle' : 'Activate glow'}
      </button>
    </div>
  );
}
