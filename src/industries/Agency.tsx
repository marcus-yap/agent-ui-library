import { useState } from 'react';
import { H, MainButton } from './ui';

const CASES = [
  { client: 'Heating company', before: 'Empowering households to optimize their energy journey', after: 'Your boiler is costing you $40 a month', result: '31% more sign-ups in six weeks. Same budget.' },
  { client: 'City library', before: 'Discover a world of endless possibilities', after: 'Free, warm, and open until nine', result: '4,200 new cards in one winter.' },
  { client: 'Payroll software', before: 'Next-generation people solutions for modern teams', after: 'Everyone gets paid on Friday', result: 'Cost for each trial went from $88 to $51.' },
];

export default function Agency() {
  const [index, setIndex] = useState(0);
  const item = CASES[index];
  return (
    <div className="h-full p-5 @lg:p-7 flex flex-col">
      <div className="flex items-baseline justify-between text-[12px]">
        <span className={`${H} text-[16px]`}>Plainspoken</span>
        <span className="text-[var(--t-muted)]">Projects from $12,000</span>
      </div>
      <h3 className={`${H} mt-4 text-[34px] @lg:text-[50px] leading-[0.98] tracking-[-0.035em]`}>We cross things out.</h3>
      <div key={index} className="mt-4 flex-1 min-h-0 bg-[var(--t-surface)] px-5 py-4 flex flex-col justify-center -rotate-[0.6deg] shadow-[0_10px_24px_-18px_rgba(11,31,63,0.55)]">
        <p className="text-[12px] text-[var(--t-muted)]">{item.client}</p>
        <p className="mt-2 text-[16px] @lg:text-[19px] leading-snug">
          <span className="sr-only">Before: </span>
          <del className="agency-strike no-underline text-[var(--t-muted)]">{item.before}</del>
        </p>
        <p className={`${H} mt-2 text-[24px] @lg:text-[34px] leading-[1.08] tracking-[-0.025em] text-[var(--t-accent-text)]`}>
          <span className="sr-only">After: </span>
          <ins className="no-underline">{item.after}</ins>
        </p>
        <p className="mt-3 text-[13px] font-medium">{item.result}</p>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <div role="group" aria-label="Cases" className="flex gap-1">
          {CASES.map((c, i) => (
            <button key={c.client} type="button" aria-pressed={index === i} aria-label={`${i + 1}, ${c.client}`} onClick={() => setIndex(i)} className={`w-9 h-9 text-[13px] font-semibold tabular-nums cursor-pointer ${index === i ? 'bg-[var(--t-ink)] text-white' : 'bg-[var(--t-surface)]'}`}>
              {i + 1}
            </button>
          ))}
        </div>
        <MainButton done="Sent. Thank you">Send us a sentence</MainButton>
      </div>
    </div>
  );
}
