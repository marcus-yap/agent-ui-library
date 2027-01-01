import { useRef, useState } from 'react';
import { Check } from 'lucide-react';

export function Demo() {
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const full = digits.join('');

  const handleChange = (i: number, val: string) => {
    const clean = val.replace(/\D/g, '');
    if (clean.length > 1) {
      const next = clean.slice(0, 6).split('');
      setDigits(Array.from({ length: 6 }, (_, idx) => next[idx] ?? ''));
      refs.current[Math.min(5, next.length)]?.focus();
      return;
    }
    setDigits((prev) => prev.map((d, idx) => (idx === i ? clean : d)));
    if (clean && i < 5) refs.current[i + 1]?.focus();
  };

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="flex gap-1.5">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="text"
            inputMode="numeric"
            autoComplete={i === 0 ? 'one-time-code' : 'off'}
            maxLength={6}
            value={d}
            aria-label={`Digit ${i + 1}`}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Backspace' && !d && i > 0) refs.current[i - 1]?.focus();
            }}
            className="w-8 h-9 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-center text-sm font-semibold tabular-nums text-[var(--ink)] outline-none focus:shadow-[0_0_0_2px_var(--accent)]"
          />
        ))}
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setDigits('482910'.split(''))}
          className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer hover:underline"
        >
          Paste 482910
        </button>
        {full.length === 6 && (
          <span className="inline-flex items-center gap-0.5 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
            <Check className="w-3 h-3" /> Verified
          </span>
        )}
      </div>
    </div>
  );
}
