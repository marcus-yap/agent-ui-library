import { useState } from 'react';
import { H } from './ui';

const CLASSES = [
  { time: '12:15', name: 'Row and carry', coach: 'Dana', effort: 4, spots: 10, taken: 7 },
  { time: '17:00', name: 'Slow strength', coach: 'Iker', effort: 3, spots: 10, taken: 10 },
  { time: '18:00', name: 'Jump and land', coach: 'Dana', effort: 5, spots: 12, taken: 9 },
  { time: '19:15', name: 'Stretch it out', coach: 'Wren', effort: 1, spots: 14, taken: 4 },
];

export default function Fitness() {
  const [held, setHeld] = useState<string | null>(null);
  return (
    <div className="h-full flex flex-col">
      <div className="px-5 pt-5 pb-3 flex items-end justify-between gap-3">
        <h3 className={`${H} text-[30px] @lg:text-[46px] leading-[0.95] uppercase [font-stretch:125%]`}>Today on the floor</h3>
        <span className="text-[12px] text-[var(--t-muted)] text-right shrink-0">Baseline Gym<br />First class free</span>
      </div>
      <ul className="flex-1 min-h-0 flex flex-col border-t-2 border-white">
        {CLASSES.map((c) => {
          const mine = held === c.time;
          const taken = c.taken + (mine ? 1 : 0);
          const full = c.taken >= c.spots;
          return (
            <li key={c.time} className={`flex-1 min-h-0 px-5 grid grid-cols-[52px_1fr_auto] items-center gap-3 border-b-2 border-white ${mine ? 'bg-[var(--t-surface)]' : ''}`}>
              <span className="text-[15px] font-semibold tabular-nums">{c.time}</span>
              <span className="min-w-0">
                <span className={`${H} block text-[15px] @lg:text-[20px] leading-tight [font-stretch:115%]`}>{c.name}</span>
                <span className="block text-[12px] text-[var(--t-muted)]">{c.coach}, effort {c.effort} of 5</span>
                {/* One mark for each place on the line. */}
                <span className="mt-1.5 flex gap-[3px]" role="img" aria-label={full ? 'Full' : `${c.spots - taken} of ${c.spots} spots free`}>
                  {Array.from({ length: c.spots }, (_, i) => (
                    <span key={i} className={`w-2 h-2 ${i < c.taken ? 'bg-white/35' : mine && i === c.taken ? 'bg-[var(--t-accent)]' : 'shadow-[inset_0_0_0_1.5px_#fff]'}`} />
                  ))}
                </span>
              </span>
              <button
                type="button"
                disabled={full}
                aria-pressed={full ? undefined : mine}
                aria-label={full ? `${c.name} is full` : `${mine ? 'Let go of' : 'Hold'} a spot in ${c.name} at ${c.time}`}
                onClick={() => setHeld(mine ? null : c.time)}
                className={`h-10 px-3.5 text-[13px] font-bold ${full ? 'text-[var(--t-muted)]' : mine ? 'text-white shadow-[inset_0_0_0_2px_#fff] cursor-pointer' : 'bg-[var(--t-accent)] text-[var(--t-on-accent)] cursor-pointer'}`}
              >
                {full ? 'Full' : mine ? 'Held' : 'Hold'}
              </button>
            </li>
          );
        })}
      </ul>
      <p role="status" className="px-5 py-3.5 text-[13px]">
        {held ? `You are on the line at ${held}. Cancel free until two hours before.` : 'Hold a spot. Pay when you come.'}
      </p>
    </div>
  );
}
