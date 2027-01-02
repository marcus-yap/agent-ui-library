import { H } from '../ui';
import { Choices, Photo, useStudio, type LookProps } from './shared';

/** A magazine page in one ink. The headline lies over the edge of the photo. */
export default function Editorial({ industry }: LookProps) {
  const s = useStudio(industry);
  return (
    <div className="h-full flex flex-col @lg:flex-row">
      <div className="relative h-[37%] @lg:h-full @lg:w-[42%] shrink-0 overflow-hidden">
        <Photo industry={industry} className="absolute inset-0 w-full h-full object-cover object-[50%_78%] @lg:object-[50%_50%]" />
      </div>
      <div className="relative flex-1 min-h-0 min-w-0 px-5 pb-5 @lg:p-7 @lg:pl-8 flex flex-col">
        <p className="hidden @lg:flex justify-between gap-4 pb-2 border-b border-[var(--t-border)] text-[14px]">
          <span className="font-semibold">{s.business}</span>
          <span>{s.fact}</span>
        </p>
        <h3 className={`${H} -mt-7 @lg:mt-6 @lg:-ml-[92px] text-[50px] @lg:text-[72px] leading-[0.9] tracking-[-0.03em]`}>{s.headline}</h3>
        <div className="mt-auto pt-3">
          <p className="text-[15px] italic">{s.question}</p>
          <Choices
            label={s.question}
            choices={s.choices}
            index={s.index}
            onChoose={s.choose}
            className="mt-1 border-t border-[var(--t-border)]"
            button={(on) => `w-full h-10 flex items-baseline justify-between gap-3 border-b border-[var(--t-border)] text-[17px] leading-10 ${on ? 'font-semibold' : ''}`}
          >
            {(choice, on) => (
              <>
                <span className={on ? 'underline underline-offset-4 decoration-1' : ''}>{choice.label}</span>
                <span className="tabular-nums">{choice.value}</span>
              </>
            )}
          </Choices>
          <div className="mt-3 flex items-start justify-between gap-5">
            <p className="min-h-[42px] text-[15px] leading-[1.4] text-pretty" aria-live="polite">{s.line}</p>
            <button type="button" onClick={s.press} className="shrink-0 h-10 px-4 bg-[var(--t-accent)] text-[var(--t-on-accent)] text-[15px] font-semibold cursor-pointer active:opacity-80">
              {s.action}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
