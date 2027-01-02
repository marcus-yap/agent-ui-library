import { PALETTES } from '../../data/industryLooks';
import { H } from '../ui';
import { bannerPhoto, Choices, Photo, useStudio, type LookProps } from './shared';

/** A magazine page in one ink. The headline lies over the edge of the photo. */
export default function Editorial({ industry }: LookProps) {
  const s = useStudio(industry);
  return (
    <div className="h-full flex flex-col @lg:flex-row">
      <div className="relative flex-1 min-h-0 @lg:flex-none @lg:w-[42%] overflow-hidden" style={{ backgroundColor: PALETTES[industry.id].paper }}>
        {/* In the tall format the object sits low, so that the headline can lie over the empty backdrop. */}
        <Photo industry={industry} className={`${bannerPhoto(industry.id)} @lg:!top-auto @lg:!bottom-[3%] @lg:!h-[69%] @lg:object-[50%_50%] @lg:![mask-image:linear-gradient(transparent,#000_14%)]`} />
      </div>
      <div className="relative shrink-0 @lg:shrink @lg:flex-1 min-w-0 px-5 pb-5 @lg:p-7 @lg:pl-8 flex flex-col">
        <p className="hidden @lg:flex justify-between gap-4 pb-2 border-b border-[var(--t-border)] text-[14px]">
          <span className="font-semibold">{s.business}</span>
          <span>{s.fact}</span>
        </p>
        <h3 className={`${H} mt-3 @lg:mt-5 @lg:-ml-[70px] text-[40px] @lg:text-[62px] leading-[0.9] tracking-[-0.03em]`}>{s.headline}</h3>
        <div className="mt-auto pt-3">
          <Choices
            label={s.question}
            choices={s.choices}
            index={s.index}
            onChoose={s.choose}
            className="border-t border-[var(--t-border)]"
            button={(on) => `w-full h-9 flex items-baseline justify-between gap-3 border-b border-[var(--t-border)] text-[17px] leading-9 ${on ? 'font-semibold' : ''}`}
          >
            {(choice, on) => (
              <>
                <span className={on ? 'underline underline-offset-4 decoration-1' : ''}>{choice.label}</span>
                <span className="tabular-nums">{choice.value}</span>
              </>
            )}
          </Choices>
          <div className="mt-2.5">
            <p className="min-h-[42px] text-[15px] leading-[1.4] text-pretty" aria-live="polite">{s.line}</p>
            <button type="button" onClick={s.press} className="mt-2.5 w-full h-10 px-4 bg-[var(--t-accent)] text-[var(--t-on-accent)] text-[15px] font-semibold cursor-pointer active:opacity-80">
              {s.action}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
