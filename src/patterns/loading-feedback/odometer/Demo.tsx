import { useState } from 'react';

function DigitReel({ digit }: { digit: string }) {
  const n = Number(digit);
  return (
    <span className="inline-block h-[1.15em] leading-[1.15em] overflow-hidden align-bottom tabular-nums">
      <span
        className="flex flex-col transition-transform duration-280 ease-out"
        style={{ transform: `translateY(${-n * 10}%)` }}
      >
        {Array.from({ length: 10 }).map((_, d) => (
          <span key={d} className="h-[1.15em] flex items-center justify-center">
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

export function Demo() {
  const [val, setVal] = useState(18);
  const str = String(val).padStart(2, '0');
  return (
    <div className="w-52 flex flex-col items-center gap-3">
      <span className="text-xs text-[var(--ink-muted)]">Daily reading goal</span>
      <div className="text-3xl font-semibold text-[var(--ink)] flex items-baseline gap-1.5">
        <span aria-label={`${val} minutes`} className="inline-flex">
          <DigitReel digit={str[0]} />
          <DigitReel digit={str[1]} />
        </span>
        <span className="text-sm font-normal text-[var(--ink-muted)]">min</span>
      </div>
      <input
        type="range"
        min={5}
        max={90}
        value={val}
        onChange={(e) => setVal(Number(e.target.value))}
        aria-label="Daily reading goal minutes"
        className="w-full accent-[var(--accent)] cursor-pointer"
      />
    </div>
  );
}
