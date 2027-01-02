import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { H, MainButton } from './ui';

const STORY = [
  { day: 'Mar 2', event: 'You send invoice 118', note: 'It takes two minutes.' },
  { day: 'Mar 16', event: 'It is due. Nora has not paid', note: 'You are working on something else.' },
  { day: 'Mar 18', event: 'We write to Nora', note: '“Hi Nora, invoice 118 was due on Monday. Here is the link to pay.”' },
  { day: 'Mar 25', event: 'We write again, a little firmer', note: '“This one is nine days late. Is something wrong with it?”' },
  { day: 'Mar 26', event: 'Nora pays', note: '$1,840 is in your account on Tuesday.' },
];

export default function Invoicing() {
  const [step, setStep] = useState(1);
  const paid = step === STORY.length - 1;
  const late = step > 0 && !paid;
  const storyRef = useRef<HTMLOListElement | null>(null);
  useEffect(() => {
    if (storyRef.current) storyRef.current.scrollTop = storyRef.current.scrollHeight;
  }, [step]);
  return (
    <div className="h-full p-5 flex flex-col">
      <div className="flex items-baseline justify-between text-[12px]">
        <span className={`${H} text-[15px]`}>Tallybird</span>
        <span className="text-[var(--t-muted)]">Free for three invoices a month</span>
      </div>
      <h3 className={`${H} mt-3 text-[27px] @lg:text-[38px] leading-[1.08] tracking-[-0.03em]`}>You did the work. We ask for the money.</h3>
      <div className="mt-4 flex-1 min-h-0 rounded-[12px] bg-[var(--t-surface)] shadow-[0_0_0_1px_var(--t-border)] flex flex-col overflow-hidden">
        <div className="px-4 py-3 flex items-center justify-between border-b border-[var(--t-border)]">
          <span className="text-[13px]">
            <span className="block font-semibold">Nora Lindqvist</span>
            <span className="text-[var(--t-muted)]">Invoice 118, website copy</span>
          </span>
          <span className="text-right">
            <span className="block text-[17px] font-semibold tabular-nums">$1,840.00</span>
            <span className={`text-[12px] font-semibold ${paid ? 'text-[var(--t-accent-text)]' : late ? 'text-[var(--t-danger)]' : 'text-[var(--t-muted)]'}`}>{paid ? 'Paid' : late ? 'Late' : 'Sent'}</span>
          </span>
        </div>
        <ol ref={storyRef} tabIndex={0} aria-label="What happens" className="flex-1 min-h-0 px-4 py-3 flex flex-col gap-2.5 overflow-y-auto focus-visible:-outline-offset-2" aria-live="polite">
          {STORY.slice(0, step + 1).map((s, i, shown) => {
            const last = i === shown.length - 1;
            return (
              <li key={s.day} className={`grid grid-cols-[46px_1fr] gap-2 text-[13px] @lg:text-[14px] leading-snug transition-opacity duration-200 starting:opacity-0`}>
                <span className="text-[12px] text-[var(--t-muted)] tabular-nums pt-px">{s.day}</span>
                <span>
                  <span className={`inline-flex items-center gap-1 ${last ? 'font-semibold' : 'text-[var(--t-muted)]'}`}>
                    {s.event === 'Nora pays' && <Check aria-hidden="true" strokeWidth={3} className="w-3.5 h-3.5 text-[var(--t-accent-text)]" />}
                    {s.event}
                  </span>
                  {last && <span className="block text-[var(--t-muted)] text-pretty">{s.note}</span>}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <button type="button" onClick={() => setStep(paid ? 0 : step + 1)} className="min-h-10 px-3.5 rounded-[8px] text-[13px] font-semibold shadow-[inset_0_0_0_1px_var(--t-control)] cursor-pointer">
          {paid ? 'Start again' : 'Some days go by'}
        </button>
        <MainButton done="Invoice sent">Send an invoice</MainButton>
      </div>
    </div>
  );
}
