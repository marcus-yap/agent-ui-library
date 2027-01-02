import { useState } from 'react';
import { moveWithArrows } from '../utils/moveWithArrows';
import { H, MainButton, Top } from './ui';

const FORMULA = [
  { name: 'Water', inci: 'Aqua', share: 78, color: '#B9D6E3', does: 'Carries the rest. Most serums are mostly water, and say so quietly.' },
  { name: 'Glycerin', inci: 'Glycerin', share: 8, color: '#7FB3C4', does: 'Holds water in the skin. You feel it in a minute.' },
  { name: 'Propanediol', inci: 'Propanediol', share: 6, color: '#4F93A6', does: 'Keeps it light, so that it does not get sticky.' },
  { name: 'Niacinamide', inci: 'Niacinamide', share: 4, color: '#005F73', does: 'Calms redness. You will see it after about eight weeks.' },
  { name: 'Panthenol', inci: 'Panthenol', share: 3, color: '#D98E73', does: 'Helps dry or broken skin to heal.' },
  { name: 'Preservative', inci: 'Phenoxyethanol', share: 1, color: '#12232B', does: 'Stops mold for 12 months after opening. We need it.' },
];

export default function Skincare() {
  const [index, setIndex] = useState(3);
  const part = FORMULA[index];
  return (
    <div className="h-full p-5 flex flex-col">
      <Top name="Half Percent">Serum 01, 30 ml</Top>
      <div className="mt-4 flex-1 min-h-0 grid grid-cols-[104px_1fr] @lg:grid-cols-[150px_1fr] gap-5">
        {/* The bottle is the chart: each part has the height of its share. Small ones get a minimum, so a finger can hit them. */}
        <div className="min-h-0 flex flex-col items-center">
          <span aria-hidden="true" className="w-8 h-7 rounded-t-[4px] bg-[var(--t-ink)]" />
          <span aria-hidden="true" className="w-12 h-2.5 bg-[var(--t-ink)]" />
          <div role="radiogroup" aria-label="Ingredients, to scale" onKeyDown={moveWithArrows} className="touch-exact flex-1 min-h-0 w-full rounded-[12px] overflow-hidden bg-[var(--t-surface)] p-1.5 flex flex-col gap-[2px]">
            {FORMULA.map((f, i) => (
              <button
                key={f.name}
                type="button"
                role="radio"
                aria-checked={index === i}
                tabIndex={index === i ? 0 : -1}
                aria-label={`${f.name}, ${f.share}%`}
                onClick={() => setIndex(i)}
                className="w-full min-h-[25px] cursor-pointer rounded-[3px] text-[11.5px] font-semibold tabular-nums focus-visible:-outline-offset-2"
                style={{ flexGrow: f.share, flexBasis: 0, backgroundColor: f.color, color: i < 2 ? '#12232B' : i === 4 ? '#12232B' : i === 2 ? '#0B1B22' : '#FFFFFF', boxShadow: index === i ? 'inset 0 0 0 2px #12232B, inset 0 0 0 4px #FFFFFF' : undefined }}
              >
                {f.share}%
              </button>
            ))}
          </div>
        </div>
        <div className="min-w-0 flex flex-col">
          <h3 className={`${H} text-[30px] @lg:text-[44px] leading-[1.02] tracking-[-0.035em]`}>All 100% of it.</h3>
          <div className="mt-auto" aria-live="polite">
            <p className={`${H} text-[52px] @lg:text-[76px] leading-none tracking-[-0.05em] tabular-nums`}>{part.share}%</p>
            <p className="mt-1.5 text-[16px] font-semibold">{part.name}</p>
            {part.inci !== part.name && <p className="text-[12px] text-[var(--t-muted)]">On the label: {part.inci}</p>}
            <p className="mt-1.5 text-[14px] leading-snug min-h-[58px]">{part.does}</p>
          </div>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="text-[12px] leading-snug text-[var(--t-muted)]">Not for you if you react to niacin. Test a small spot first.</p>
        <MainButton done="In your bag" className="shrink-0">Add 30 ml, $28</MainButton>
      </div>
    </div>
  );
}
