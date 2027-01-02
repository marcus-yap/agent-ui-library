import { PALETTES } from '../../data/industryLooks';
import { H } from '../ui';
import { Choices, Photo, useStudio, type LookProps } from './shared';

/** One framed photo in the center. Words stand on each side of it, and below it in a narrow space. */
export default function Luxury({ industry }: LookProps) {
  const s = useStudio(industry);
  return (
    <div className="h-full flex flex-col px-5 @lg:px-7">
      <p className={`${H} py-3.5 @lg:py-5 text-center text-[21px] @lg:text-[25px] leading-none`}>{s.business}</p>
      <div className="flex-1 min-h-0 flex flex-col @lg:grid @lg:grid-cols-[1fr_minmax(0,38%)_1fr] gap-x-6">
        <div className="relative order-1 @lg:order-2 flex-1 min-h-0 mx-auto w-[62%] @lg:w-full @lg:mb-7 overflow-hidden" style={{ backgroundColor: PALETTES[industry.id].paper }}>
          <Photo industry={industry} className="absolute inset-0 w-full h-full object-cover object-[50%_60%]" />
        </div>
        <h3 className={`${H} order-2 @lg:order-1 @lg:self-center pt-3.5 @lg:pt-0 text-center @lg:text-left text-[29px] @lg:text-[38px] @2xl:text-[46px] leading-none tracking-[-0.01em]`}>{s.headline}</h3>
        <div className="order-3 @lg:self-center @lg:pb-7 pb-4 pt-2 text-center @lg:text-left">
          <Choices
            label={s.question}
            choices={s.choices}
            index={s.index}
            onChoose={s.choose}
            className="flex justify-center @lg:flex-col @lg:items-start gap-x-4"
            button={(on) => `h-10 text-[13.5px] tracking-[0.02em] underline-offset-[7px] decoration-1 whitespace-nowrap ${on ? 'underline' : 'text-[var(--t-muted)]'}`}
          />
          <p className={`${H} mt-1 @lg:mt-3 text-[26px] leading-tight`}>{s.choice.value}</p>
          <p className="min-h-[40px] @lg:min-h-[63px] text-[13px] leading-[1.55] text-[var(--t-muted)] text-pretty" aria-live="polite">{s.line}</p>
          <button type="button" onClick={s.press} className="mt-2.5 min-h-11 w-full px-3 bg-[var(--t-accent)] text-[var(--t-on-accent)] text-[13.5px] tracking-[0.02em] cursor-pointer active:opacity-80">
            {s.action}
          </button>
        </div>
      </div>
    </div>
  );
}
