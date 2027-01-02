import { useState } from 'react';
import { Phone } from 'lucide-react';
import { moveWithArrows } from '../utils/moveWithArrows';
import { H, MainButton } from './ui';

const STEPS = ['Find the main valve: under the kitchen sink, or by the meter.', 'Turn it to the right until it stops.', 'Open the lowest tap, so that the pipes empty.'];
const SLOTS = ['Tue 8 to 10', 'Tue 14 to 16', 'Wed 8 to 10'];

export default function HomeServices() {
  const [running, setRunning] = useState<boolean | null>(null);
  const [slot, setSlot] = useState(SLOTS[0]);
  return (
    <div className="h-full flex flex-col">
      <div className="px-5 py-3 flex items-center justify-between text-[13px] bg-[var(--t-ink)] text-white">
        <span className="font-bold">Dry by Noon Plumbing</span>
        <span className="tabular-nums">555 0142</span>
      </div>
      <div className="flex-1 min-h-0 p-5 flex flex-col">
        {running === null && (
          <div className="flex-1 flex flex-col">
            <h3 className={`${H} text-[36px] @lg:text-[50px] leading-[1.02] tracking-[-0.02em]`}>Is water running right now?</h3>
            <div className="mt-5 flex-1 min-h-0 grid grid-rows-2 gap-3">
              <button type="button" onClick={() => setRunning(true)} className="rounded-[8px] bg-[#FFE14A] text-[#10202E] px-5 text-left cursor-pointer">
                <span className="block text-[26px] font-bold leading-tight">Yes</span>
                <span className="text-[14px]">Stop it first. Then we come.</span>
              </button>
              <button type="button" onClick={() => setRunning(false)} className="rounded-[8px] bg-[var(--t-surface)] shadow-[inset_0_0_0_1.5px_var(--t-control)] px-5 text-left cursor-pointer">
                <span className="block text-[26px] font-bold leading-tight">No</span>
                <span className="text-[14px] text-[var(--t-muted)]">A slow drain, a drip, a new tap. Book a visit.</span>
              </button>
            </div>
          </div>
        )}
        {running === true && (
          <div className="flex-1 flex flex-col">
            <h3 className={`${H} text-[28px] leading-tight`}>Close the main valve.</h3>
            <ol className="mt-4 flex-1 space-y-3.5">
              {STEPS.map((step, i) => (
                <li key={step} className="flex gap-3 text-[16px] leading-snug">
                  <span aria-hidden="true" className="w-8 h-8 shrink-0 rounded-[8px] bg-[#FFE14A] text-[#10202E] font-bold inline-flex items-center justify-center">{i + 1}</span>
                  <span className="pt-1">{step}</span>
                </li>
              ))}
            </ol>
            <MainButton done="Calling 555 0142" className="h-14 text-[18px]"><Phone aria-hidden="true" className="w-5 h-5" />Call 555 0142</MainButton>
          </div>
        )}
        {running === false && (
          <div className="flex-1 flex flex-col">
            <h3 className={`${H} text-[28px] leading-tight`}>$95 for the visit and the first half hour.</h3>
            <p className="mt-2 text-[14px] text-[var(--t-muted)]">Then $60 for each half hour. We say the total before we start.</p>
            <div role="radiogroup" aria-label="Time of the visit" onKeyDown={moveWithArrows} className="mt-4 flex-1 flex flex-col gap-2">
              {SLOTS.map((s) => (
                <button key={s} type="button" role="radio" aria-checked={slot === s} tabIndex={slot === s ? 0 : -1} onClick={() => setSlot(s)} className={`h-12 px-4 rounded-[8px] text-left text-[15px] font-bold cursor-pointer ${slot === s ? 'bg-[var(--t-ink)] text-white' : 'bg-[var(--t-surface)] shadow-[inset_0_0_0_1.5px_var(--t-control)]'}`}>
                  {s}
                </button>
              ))}
            </div>
            <MainButton done={`Booked, ${slot}`} about={slot} className="h-12 text-[15px]"><span>Book {slot}</span></MainButton>
          </div>
        )}
        {running !== null && (
          <button type="button" onClick={() => setRunning(null)} className="mt-3 self-start text-[13px] underline underline-offset-2 cursor-pointer">
            Back to the question
          </button>
        )}
      </div>
    </div>
  );
}
