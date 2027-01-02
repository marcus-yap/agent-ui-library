import { useState } from 'react';

const PEOPLE = [
  ['You', 'bg-amber-200 text-amber-950'],
  ['Tom', 'bg-sky-200 text-sky-950'],
  ['Ines', 'bg-rose-200 text-rose-950'],
  ['Ravi', 'bg-emerald-200 text-emerald-950'],
  ['Mei', 'bg-violet-200 text-violet-950'],
] as const;
const SLOT = 52;
const OVERSHOOT = 'ease-[cubic-bezier(0.34,1.56,0.64,1)]';

export function Demo() {
  const [count, setCount] = useState(2);
  const [news, setNews] = useState('');
  const full = count === PEOPLE.length;

  const change = (next: number) => {
    setNews(next > count ? `${PEOPLE[next - 1][0]} joined. ` : `${PEOPLE[count - 1][0]} left. `);
    setCount(next);
  };

  return (
    <div className="w-[calc(100%-20px)] max-w-[300px] h-[172px] p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex flex-col">
      <p className="text-[13px] font-semibold text-[var(--ink)]">Design huddle</p>
      <ul aria-label="In the call" className="relative flex-1">
        {PEOPLE.slice(0, count).map(([name, color], i) => (
          <li
            key={name}
            className={`absolute left-1/2 top-1/2 -ml-5 -mt-7 w-10 transition-transform duration-[460ms] ${OVERSHOOT} motion-reduce:transition-none`}
            style={{ transform: `translateX(${(2 * i - count + 1) * (SLOT / 2)}px)` }}
          >
            {/* The move and the entrance are on two elements, so each has its own timing. */}
            <span
              className={`flex flex-col items-center gap-1 transition-[scale,opacity] duration-[420ms] ${OVERSHOOT} starting:scale-60 starting:opacity-0 motion-reduce:starting:scale-100`}
            >
              <span aria-hidden="true" className={`w-10 h-10 rounded-full text-sm font-semibold inline-flex items-center justify-center ${color}`}>
                {name[0]}
              </span>
              <span className="text-[11px] text-[var(--ink-muted)]">{name}</span>
            </span>
          </li>
        ))}
      </ul>
      <div className="flex gap-2">
        <button
          type="button"
          aria-disabled={full}
          onClick={() => !full && change(count + 1)}
          className={`flex-1 h-8 rounded-lg text-xs font-medium bg-[var(--ink)] text-[var(--bg)] ${full ? 'opacity-50 cursor-default' : 'cursor-pointer active:scale-[0.97] transition-transform duration-150'}`}
        >
          {full ? 'Call is full' : 'Add person'}
        </button>
        <button
          type="button"
          aria-disabled={count === 1}
          onClick={() => count > 1 && change(count - 1)}
          className={`h-8 px-3 rounded-lg text-xs font-medium bg-[var(--surface-hover)] text-[var(--ink)] ${count === 1 ? 'opacity-50 cursor-default' : 'cursor-pointer active:scale-[0.97] transition-transform duration-150'}`}
        >
          Remove
        </button>
      </div>
      <span role="status" className="sr-only">
        {news && `${news}${count} in the call`}
      </span>
    </div>
  );
}
