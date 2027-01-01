import { useState } from 'react';
import { X } from 'lucide-react';

export function Demo() {
  const [reveal, setReveal] = useState(true);
  const [clicks, setClicks] = useState(0);
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => setClicks((c) => c + 1)}
          aria-label="Close with expanded hit slop"
          className={`relative w-5 h-5 rounded-full bg-[var(--ink)] text-[var(--bg)] flex items-center justify-center cursor-pointer`}
        >
          <span
            aria-hidden="true"
            className={`absolute -inset-3 rounded-xl transition-[background-color,box-shadow] ${
              reveal
                ? 'bg-blue-500/18 ring-1 ring-dashed ring-[var(--accent)]'
                : 'bg-transparent'
            }`}
          />
          <X className="w-3 h-3 relative z-10" />
        </button>
        <div className="text-xs text-[var(--ink-muted)] leading-snug">
          <div>Visual: <span className="tabular-nums text-[var(--ink)] font-medium">20×20px</span></div>
          <div>Hit area: <span className="tabular-nums text-[var(--accent-text)] font-medium">44×44px</span> ({clicks} taps)</div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setReveal((r) => !r)}
        className="px-3 py-1 rounded-full text-[11px] font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink)] cursor-pointer"
      >
        {reveal ? 'Hide hit area' : 'Show hit area'}
      </button>
    </div>
  );
}
