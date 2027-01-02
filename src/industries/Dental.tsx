import { useState } from 'react';
import { Check } from 'lucide-react';
import { H, MainButton } from './ui';

const HELPS = [
  ['Tell me before you start', 'please tell me before you start anything'],
  ['Numb it first', 'I want it numb, even for small things'],
  ['A stop signal', 'I will raise my left hand if I need a break'],
  ['No lecture', 'I know it has been a while'],
  ['Headphones', 'I will bring headphones'],
] as const;

export default function Dental() {
  const [picked, setPicked] = useState<number[]>([0, 3]);
  const lines = picked.length ? HELPS.filter((_, i) => picked.includes(i)).map(([, line]) => line) : ['nothing special, thank you'];
  const text = lines.join('. ');

  return (
    <div className="h-full p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between text-[12px]">
        <span className={`${H} text-[15px]`}>Tansley Dental</span>
        <span className="h-7 px-3 rounded-full bg-[var(--t-surface)] inline-flex items-center font-medium">In pain? 555 0119</span>
      </div>
      <h3 className={`${H} text-[29px] @lg:text-[40px] leading-[1.08] tracking-[-0.025em]`}>It has been a while. That is fine.</h3>
      <div role="group" aria-label="What helps you" className="flex flex-wrap gap-2">
        {HELPS.map(([label], i) => {
          const on = picked.includes(i);
          return (
            <button
              key={label}
              type="button"
              aria-pressed={on}
              onClick={() => setPicked(on ? picked.filter((n) => n !== i) : [...picked, i])}
              className={`h-9 px-3 rounded-[12px] text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer ${on ? 'bg-[var(--t-ink)] text-white' : 'bg-[var(--t-surface)]'}`}
            >
              {on && <Check aria-hidden="true" strokeWidth={2.6} className="w-3.5 h-3.5" />}
              {label}
            </button>
          );
        })}
      </div>
      <div className="flex-1 min-h-0 rounded-[18px] bg-[var(--t-surface)] p-4 flex flex-col" aria-live="polite">
        <span className="text-[12px] text-[var(--t-muted)]">Your note to Dr. Okafor</span>
        <p tabIndex={0} className="mt-1.5 min-h-0 overflow-y-auto text-[15px] @lg:text-[18px] leading-[1.4]">Hello. {text[0].toUpperCase() + text.slice(1)}.</p>
        <span className="hidden @lg:block mt-auto text-[12px] text-[var(--t-muted)]">Goes with your booking. Only the dentist reads it.</span>
      </div>
      <div className="flex items-center justify-between gap-4">
        <p className="text-[12px] leading-snug text-[var(--t-muted)]">First visit: 40 minutes, $65. A talk and a plan, no treatment.</p>
        <MainButton done="Booked" about={text} className="shrink-0">Send and book</MainButton>
      </div>
    </div>
  );
}
