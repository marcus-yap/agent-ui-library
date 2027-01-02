import { useState } from 'react';
import { H, MainButton } from './ui';

const MENU = [
  ['Radishes, cultured butter, salt', 9],
  ['Crab toast, green apple', 16],
  ['Plaice, brown butter, capers', 27],
  ['Hispi cabbage, hazelnut, comté', 21],
  ['Burnt cream, rhubarb', 11],
] as const;
/** Free tables by time, for each party size. */
const TIMES: Record<number, string[]> = { 2: ['18:00', '19:30', '21:15'], 4: ['18:15', '21:00'], 6: ['18:00'] };

export default function Bistro() {
  const [people, setPeople] = useState(2);
  const [time, setTime] = useState('19:30');
  const times = TIMES[people];
  const at = times.includes(time) ? time : times[0];

  return (
    <div className="h-full px-6 @lg:px-10 py-6 flex flex-col">
      <div className="flex items-baseline justify-between">
        <h3 className={`${H} text-[38px] @lg:text-[52px] leading-none tracking-[-0.01em]`}>Tonight</h3>
        <span className="text-[12px] text-[var(--t-muted)]">Oriel, Friday 6 March</span>
      </div>
      <ul className="mt-4 flex-1 min-h-0 flex flex-col">
        {MENU.map(([dish, price]) => (
          <li key={dish} className="flex-1 flex items-center justify-between gap-4 border-t border-[var(--t-border)] text-[16px] @lg:text-[19px]">
            <span className={`${H} leading-snug`}>{dish}</span>
            <span className="tabular-nums text-[13px]">{price}</span>
          </li>
        ))}
      </ul>
      <div className="pt-3 border-t border-[var(--t-border)]">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]">
          <div role="group" aria-label="People" className="flex gap-1">
            {[2, 4, 6].map((n) => (
              <button key={n} type="button" aria-pressed={people === n} onClick={() => setPeople(n)} className={`w-9 h-8 cursor-pointer tabular-nums ${people === n ? 'bg-[var(--t-ink)] text-[var(--t-bg)]' : 'text-[var(--t-ink)] shadow-[inset_0_0_0_1px_var(--t-control)]'}`}>
                <span className="sr-only">Table for </span>
                {n}
              </button>
            ))}
          </div>
          <div role="group" aria-label="Free tables" className="flex gap-1">
            {times.map((t) => (
              <button key={t} type="button" aria-pressed={at === t} onClick={() => setTime(t)} className={`h-8 px-2.5 cursor-pointer tabular-nums ${at === t ? 'bg-[var(--t-ink)] text-[var(--t-bg)]' : 'text-[var(--t-ink)] shadow-[inset_0_0_0_1px_var(--t-control)]'}`}>
                {t}
              </button>
            ))}
          </div>
        </div>
        <MainButton done={`Booked for ${at}`} about={`${people} ${at}`} className="mt-3 w-full rounded-none"><span>Book {at} for {people === 2 ? 'two' : people === 4 ? 'four' : 'six'}</span></MainButton>
      </div>
    </div>
  );
}
