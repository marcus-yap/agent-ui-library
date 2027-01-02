import { useState } from 'react';
import { H, MainButton, Top } from './ui';

/** `out` is the hour it leaves the oven. It is warm for an hour and a half and gone by `gone`. */
const BAKES = [
  { name: 'Buns', out: 7, gone: 10, shape: <path d="M8 34a22 18 0 0 1 44 0v4a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" />, marks: 'M30 18v9M21 24c4 2 14 2 18 0' },
  { name: 'Rye', out: 7.5, gone: 12, shape: <path d="M4 36c0-12 10-16 26-16s26 4 26 16c0 4-3 6-7 6H11c-4 0-7-2-7-6z" />, marks: 'M17 25l6 7M28 24l6 7M39 24l6 7' },
  { name: 'Croissants', out: 8, gone: 9.5, shape: <path d="M4 40c0-16 12-24 26-24s26 8 26 24c-4 2-9 0-11-4-3-5-8-7-15-7s-12 2-15 7c-2 4-7 6-11 4z" />, marks: 'M19 19l4 10M30 16v11M41 19l-4 10' },
  { name: 'Twists', out: 9.5, gone: 12, shape: <path d="M26 8c8 0 10 5 6 10 6 3 6 8 0 11 6 4 4 13-4 13s-10-6-5-11c-6-3-6-9 0-12-5-4-4-11 3-11z" />, marks: 'M26 18h8M26 29h8' },
];
const clock = (h: number) => `${Math.floor(h)}:${h % 1 ? '30' : '00'}`;

export default function Bakery() {
  const [hour, setHour] = useState(8);
  const state = (b: (typeof BAKES)[number]) => (hour < b.out ? 'later' : hour >= b.gone ? 'gone' : hour < b.out + 1.5 ? 'warm' : 'out');
  const warm = BAKES.filter((b) => state(b) === 'warm').map((b) => b.name.toLowerCase());
  const next = BAKES.find((b) => b.out > hour);

  return (
    <div className="h-full p-5 flex flex-col">
      <Top name="First Tray">Open till 15:00</Top>
      <h3 className={`${H} mt-4 text-[27px] @lg:text-[38px] leading-[1.1]`} aria-live="polite">
        {warm.length ? `Warm right now: ${new Intl.ListFormat('en').format(warm)}.` : 'Nothing warm. The bread is still good.'}
      </h3>
      <ul className="mt-4 flex-1 min-h-0 grid grid-cols-4 gap-2">
        {BAKES.map((b) => {
          const now = state(b);
          return (
            <li key={b.name} className={`rounded-[20px] flex flex-col items-center justify-center text-center ${now === 'warm' ? 'bg-[var(--t-accent)] text-white' : 'bg-[var(--t-surface)]'}`}>
              <svg viewBox="0 0 60 50" aria-hidden="true" className={`w-[82%] max-w-[108px] transition-[translate,opacity] duration-300 ease-[cubic-bezier(0.34,1.3,0.64,1)] motion-reduce:transition-none ${now === 'later' ? 'translate-y-2' : ''}`} fill={now === 'warm' ? '#F9DDE2' : now === 'out' ? 'var(--t-accent)' : 'none'} stroke={now === 'warm' ? '#F9DDE2' : 'var(--t-accent)'} strokeWidth="2" strokeDasharray={now === 'later' || now === 'gone' ? '3 3' : undefined}>
                {b.shape}
                {now !== 'later' && now !== 'gone' && <path d={b.marks} fill="none" stroke={now === 'warm' ? 'var(--t-accent)' : '#FFFFFF'} strokeLinecap="round" />}
              </svg>
              <span className="mt-2 text-[13px] font-semibold">{b.name}</span>
              <span className={`text-[11.5px] tabular-nums ${now === 'warm' ? '' : 'text-[var(--t-muted)]'}`}>{now === 'later' ? `at ${clock(b.out)}` : now === 'gone' ? 'gone' : now === 'warm' ? 'warm' : 'fresh'}</span>
            </li>
          );
        })}
      </ul>
      <label className="mt-4 block text-[12px] text-[var(--t-muted)]">
        <span className="flex justify-between">
          <span>Time of day</span>
          <span className="tabular-nums font-semibold text-[var(--t-ink)]">{clock(hour)}</span>
        </span>
        <input type="range" min={7} max={12} step={0.5} value={hour} onChange={(e) => setHour(Number(e.target.value))} aria-valuetext={clock(hour)} className="mt-1 w-full accent-[var(--t-accent)] cursor-pointer" />
      </label>
      <div className="mt-2 flex items-center justify-between gap-3 text-[13px]">
        <span>{next ? `Next out: ${next.name.toLowerCase()} at ${clock(next.out)}` : 'That was the last tray today'}</span>
        <MainButton done="Two are on hold" className="rounded-full shrink-0">Hold two for me</MainButton>
      </div>
    </div>
  );
}
