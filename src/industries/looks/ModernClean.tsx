import { PALETTES } from '../../data/industryLooks';
import { H } from '../ui';
import { bannerPhoto, Choices, Photo, useStudio, type LookProps } from './shared';

/** Text and choices beside one large photo. In a narrow space, the photo is on top. */
export default function ModernClean({ industry }: LookProps) {
  const s = useStudio(industry);
  return (
    <div className="h-full p-3 flex flex-col @lg:flex-row-reverse gap-4 @lg:gap-0">
      <div className="relative flex-1 min-h-0 @lg:flex-none @lg:w-[46%] rounded-[20px] overflow-hidden" style={{ backgroundColor: PALETTES[industry.id].paper }}>
        <Photo industry={industry} className={`${bannerPhoto(industry.id)} @lg:object-[50%_50%]`} />
      </div>
      <div className="shrink-0 @lg:shrink @lg:flex-1 min-w-0 px-2 pb-2 @lg:p-5 @lg:pr-7 flex flex-col">
        <p className="hidden @lg:flex justify-between gap-3 text-[13px]">
          <span className="font-semibold">{s.business}</span>
        </p>
        <h3 className={`${H} @lg:mt-auto text-[27px] @lg:text-[38px] @2xl:text-[44px] leading-[1.02] tracking-[-0.035em]`}>{s.headline}</h3>
        <Choices
          label={s.question}
          choices={s.choices}
          index={s.index}
          onChoose={s.choose}
          className="mt-4 @lg:mt-6 flex flex-col gap-1.5"
          button={(on) =>
            `h-10 @lg:h-11 px-3.5 rounded-[12px] flex items-center justify-between gap-3 text-[14px] font-medium transition-colors duration-200 ${on ? 'bg-[var(--t-surface)] shadow-[inset_0_0_0_1.5px_var(--t-accent)]' : 'text-[var(--t-muted)] shadow-[inset_0_0_0_1px_var(--t-border)]'}`
          }
        >
          {(choice) => (
            <>
              <span>{choice.label}</span>
              <span className="tabular-nums">{choice.value}</span>
            </>
          )}
        </Choices>
        <p className="mt-2.5 min-h-[38px] text-[13px] leading-[1.45] text-[var(--t-muted)] text-pretty" aria-live="polite">{s.line}</p>
        <button type="button" onClick={s.press} className="mt-2 h-11 @lg:h-12 shrink-0 rounded-[12px] bg-[var(--t-accent)] text-[var(--t-on-accent)] text-[15px] font-semibold cursor-pointer active:scale-[0.985] transition-transform duration-150">
          {s.action}
        </button>
      </div>
    </div>
  );
}
