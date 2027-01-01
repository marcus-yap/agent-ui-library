import { useState } from 'react';

export function Demo() {
  type Tone = 'neutral' | 'sarcastic' | 'excited' | 'whisper';
  const [tone, setTone] = useState<Tone>('excited');
  const styles: Record<Tone, { wow: string; okay: string }> = {
    neutral: {
      wow: 'text-sm font-medium text-[var(--ink)]',
      okay: 'text-sm font-medium text-[var(--ink)]',
    },
    sarcastic: {
      wow: 'text-base italic tracking-wide font-semibold text-amber-600 dark:text-amber-400',
      okay: 'text-xs font-normal tracking-[0.14em] text-[var(--ink-muted)]',
    },
    excited: {
      wow: 'text-2xl font-bold tracking-[-0.04em] text-[var(--accent-text)] inline-block -rotate-2',
      okay: 'text-base font-semibold text-[var(--ink)]',
    },
    whisper: {
      wow: 'text-xs font-normal tracking-[0.12em] text-[var(--ink-subtle)]',
      okay: 'text-[11px] italic font-normal text-[var(--ink-subtle)]',
    },
  };

  return (
    <div className="w-56 flex flex-col items-center gap-3">
      <div className="w-full h-14 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex items-center justify-center gap-1.5">
        <span className={`transition-[font-size,line-height,font-weight,letter-spacing,color,rotate] duration-200 ease-out ${styles[tone].wow}`}>wow,</span>
        <span className={`transition-[font-size,line-height,font-weight,letter-spacing,color] duration-200 ease-out ${styles[tone].okay}`}>okay</span>
      </div>
      <div className="flex flex-wrap justify-center gap-1">
        {(['neutral', 'sarcastic', 'excited', 'whisper'] as Tone[]).map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={tone === t}
            onClick={() => setTone(t)}
            className={`min-h-6 px-2 rounded-full text-[10.5px] font-medium capitalize cursor-pointer ${
              tone === t
                ? 'bg-[var(--ink)] text-[var(--bg)]'
                : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}
