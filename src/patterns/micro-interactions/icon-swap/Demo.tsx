import { useState } from 'react';
import { Bookmark, Check } from 'lucide-react';

export function Demo() {
  const [saved, setSaved] = useState(false);
  const [useBlur, setUseBlur] = useState(false);
  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setSaved((s) => !s)}
          aria-label={saved ? 'Remove bookmark' : 'Save bookmark'}
          className="relative w-12 h-12 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex items-center justify-center active:scale-95 transition cursor-pointer"
        >
          <Bookmark
            className={`w-5 h-5 text-[var(--ink)] absolute transition-[opacity,scale,rotate,filter] duration-200 ease-out ${
              saved ? 'opacity-0 scale-50 -rotate-25' : 'opacity-100 scale-100 rotate-0'
            }`}
            style={{ filter: saved && useBlur ? 'blur(4px)' : 'blur(0px)' }}
          />
          <Check
            className={`w-5 h-5 text-emerald-600 dark:text-emerald-400 absolute transition-[opacity,scale,rotate,filter] duration-200 ease-out ${
              saved ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-50 rotate-25'
            }`}
            style={{ filter: !saved && useBlur ? 'blur(4px)' : 'blur(0px)' }}
          />
        </button>
        <span className="text-xs text-[var(--ink-muted)]">{saved ? 'Saved' : 'Click to save'}</span>
      </div>
      <button
        type="button"
        onClick={() => setUseBlur((b) => !b)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        {useBlur ? 'Blur: ON (4px exit)' : 'Blur: OFF (scale/rotate)'}
      </button>
    </div>
  );
}
