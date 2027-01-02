import { useState } from 'react';
import { moveWithArrows } from '../utils/moveWithArrows';
import { H, MainButton, Top } from './ui';

const SHADES = [
  ['Black', '#17120F'], ['Espresso', '#35231A'], ['Chestnut', '#5C3A25'], ['Walnut', '#855B38'],
  ['Honey', '#B58650'], ['Wheat', '#D6B27C'], ['Ice', '#EBDDC4'],
] as const;

function Strip({ legend, value, onChange }: { legend: string; value: number; onChange: (i: number) => void }) {
  return (
    <div>
      <p className="text-[12px] text-[var(--t-muted)]">
        {legend}: <strong className="font-semibold text-[var(--t-ink)]">{SHADES[value][0]}</strong>
      </p>
      <div role="radiogroup" aria-label={legend} onKeyDown={moveWithArrows} className="mt-1.5 flex gap-[3px] h-[84px] @lg:h-[100px]">
        {SHADES.map(([name, hex], i) => (
          <button
            key={name}
            type="button"
            role="radio"
            aria-checked={value === i}
            tabIndex={value === i ? 0 : -1}
            aria-label={name}
            onClick={() => onChange(i)}
            className="flex-1 min-w-0 cursor-pointer"
          >
            <span
              className={`block h-full rounded-[2px] origin-bottom transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${value === i ? '' : 'scale-y-[0.68]'}`}
              style={{ background: `repeating-linear-gradient(92deg, rgba(255,255,255,.10) 0 1px, transparent 1px 4px), ${hex}`, boxShadow: 'inset 0 0 0 1px rgba(38,27,46,.16)' }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Salon() {
  const [now, setNow] = useState(2);
  const [wanted, setWanted] = useState(5);
  const lift = wanted - now;
  const visits = lift >= 4 ? 2 : 1;
  const hours = lift === 0 ? 1 : lift < 0 ? 2 : Math.round(2 * (1.5 + lift * 0.75)) / 2;
  const price = lift === 0 ? 85 : lift < 0 ? 140 : 120 + lift * 45 + (visits - 1) * 60;
  const note = lift >= 4 ? `${lift} levels in one day breaks hair. We do it in two visits.` : lift < 0 ? 'Darker is kinder to hair. One visit is enough.' : lift === 0 ? 'Same shade: a gloss and a root touch-up.' : 'One visit, with a toner at the end.';

  return (
    <div className="h-full p-5 flex flex-col">
      <Top name="Ninth Street Hair">Next free: Thu 10:30</Top>
      <h3 className={`${H} mt-4 text-[30px] @lg:text-[42px] leading-[1.02] tracking-[-0.03em]`}>From this shade to that one.</h3>
      <div className="mt-4 flex-1 min-h-0 flex flex-col justify-center gap-4">
        <Strip legend="Your hair now" value={now} onChange={setNow} />
        <Strip legend="What you want" value={wanted} onChange={setWanted} />
      </div>
      <div className="mt-4 pt-3 border-t border-[var(--t-border)] flex items-end justify-between gap-4">
        <p className="text-[13px] leading-snug" aria-live="polite">
          <strong className="block font-semibold tabular-nums">
            {visits === 1 ? 'One visit' : 'Two visits'}, about {hours === 1 ? 'an hour' : `${hours} hours`}, from ${price}
          </strong>
          <span className="text-[var(--t-muted)]">{note}</span>
        </p>
        <MainButton done="Booked" about={`${now} ${wanted}`} className="shrink-0">Book it</MainButton>
      </div>
    </div>
  );
}
