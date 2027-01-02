import { useState } from 'react';
import { H, MainButton, Top, money } from './ui';

const ITEMS = [
  { name: 'Brown rice', price: 0, cal: 210, color: '#C9A26B', allergen: '' },
  { name: 'Kale', price: 0, cal: 35, color: '#3F7A3A', allergen: '' },
  { name: 'Roasted beets', price: 1.5, cal: 60, color: '#A3154F', allergen: '' },
  { name: 'Chickpeas', price: 1.5, cal: 120, color: '#E3BE6A', allergen: '' },
  { name: 'Salmon', price: 4.5, cal: 190, color: '#F08A6B', allergen: 'fish' },
  { name: 'Feta', price: 1.5, cal: 90, color: '#F7F3E6', allergen: 'milk' },
  { name: 'Tahini', price: 0.5, cal: 110, color: '#DCC7A0', allergen: 'sesame' },
  { name: 'Cucumber', price: 0, cal: 10, color: '#8CC07A', allergen: '' },
];

const point = (angle: number, r: number) => [100 + r * Math.cos(angle), 100 + r * Math.sin(angle)].map((n) => n.toFixed(1)).join(' ');

export default function FastCasual() {
  const [picked, setPicked] = useState(['Brown rice', 'Kale', 'Roasted beets', 'Chickpeas', 'Tahini']);
  const bowl = ITEMS.filter((item) => picked.includes(item.name));
  const price = 9 + bowl.reduce((sum, item) => sum + item.price, 0);
  const calories = bowl.reduce((sum, item) => sum + item.cal, 0);
  const allergens = bowl.map((item) => item.allergen).filter(Boolean);
  const slice = (Math.PI * 2) / Math.max(1, bowl.length);

  return (
    <div className="h-full p-5 flex flex-col">
      <Top name="Beet Street">Alder St, 9 min</Top>
      <div className="flex-1 min-h-0 flex flex-col justify-center @lg:grid @lg:grid-cols-[48%_1fr] gap-3 @lg:gap-4 @lg:items-center">
        <svg viewBox="0 0 200 200" role="img" aria-label={`A bowl with ${bowl.map((item) => item.name.toLowerCase()).join(', ') || 'nothing in it'}`} className="w-[230px] -mt-3 mx-auto @lg:mt-0 @lg:mx-0 @lg:w-[118%] @lg:-ml-[10%]">
          <circle cx="100" cy="104" r="97" fill="#1E3512" opacity=".12" />
          <circle cx="100" cy="100" r="96" fill="#FFFFFF" />
          <circle cx="100" cy="100" r="82" fill="#E4E9D8" />
          {bowl.map((item, i) => {
            const from = i * slice - Math.PI / 2;
            return bowl.length === 1 ? (
              <circle key={item.name} cx="100" cy="100" r="80" fill={item.color} />
            ) : (
              <g key={item.name} className="origin-center transition-[scale] duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)] starting:scale-90 motion-reduce:transition-none">
                <path d={`M100 100 L${point(from, 80)} A80 80 0 ${slice > Math.PI ? 1 : 0} 1 ${point(from + slice, 80)}Z`} fill={item.color} stroke="#E4E9D8" strokeWidth="3" strokeLinejoin="round" />
                {[0.28, 0.5, 0.72].map((share, k) => (
                  <circle key={share} cx={100 + (44 + k * 11) * Math.cos(from + slice * share)} cy={100 + (44 + k * 11) * Math.sin(from + slice * share)} r="5" fill="#FFFFFF" opacity=".22" />
                ))}
              </g>
            );
          })}
        </svg>
        <div>
          <h3 className={`${H} text-[21px] @lg:text-[30px] leading-[1.05] tracking-[-0.02em]`}>Build it here. Pick it up in nine minutes.</h3>
          <div role="group" aria-label="Ingredients" className="mt-2.5 @lg:mt-3 flex flex-wrap gap-1.5">
            {ITEMS.map((item) => {
              const on = picked.includes(item.name);
              return (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setPicked(on ? picked.filter((name) => name !== item.name) : [...picked, item.name])}
                  className={`h-7 px-2.5 rounded-full text-[12px] font-medium cursor-pointer ${on ? 'bg-[var(--t-ink)] text-[var(--t-bg)]' : 'bg-[var(--t-surface)] text-[var(--t-ink)]'}`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between gap-3">
        <p className="text-[12px] leading-snug text-[var(--t-muted)]" aria-live="polite">
          <span className="block tabular-nums">{calories} calories</span>
          {allergens.length ? `Contains ${allergens.join(', ')}` : 'No listed allergens'}
        </p>
        <MainButton done="Ready in 9 min" about={picked.join()} className="rounded-full tabular-nums shrink-0"><span>Order, {money(price)}</span></MainButton>
      </div>
    </div>
  );
}
