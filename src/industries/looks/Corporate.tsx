import { PALETTES } from '../../data/industryLooks';
import { H } from '../ui';
import { Choices, Photo, useStudio, type LookProps } from './shared';

/** A contact bar, the promise beside the photo, and a short form on a white panel. */
export default function Corporate({ industry }: LookProps) {
  const s = useStudio(industry);
  return (
    <div className="h-full flex flex-col">
      <div className="shrink-0 px-4 @lg:px-6 min-h-9 flex items-center justify-between gap-3 bg-[var(--t-ink)] text-white text-[13px]">
        <span className="font-semibold">{s.business}</span>
        <span className="text-right">{s.fact}</span>
      </div>
      <div className="relative flex-1 min-h-0 overflow-hidden p-4 @lg:p-6 bg-[var(--t-surface)] flex flex-col @lg:flex-row @lg:items-center gap-x-6">
        <div className="relative flex-1 min-h-0 @lg:h-full min-w-0 flex flex-col">
          <h3 className={`${H} relative z-10 text-[25px] @lg:text-[34px] @2xl:text-[40px] leading-[1.12] tracking-[-0.02em]`}>{s.headline}</h3>
          <div className="relative flex-1 min-h-0 -mb-4 @lg:-mb-6">
            <Photo industry={industry} className="absolute left-1/2 -translate-x-1/2 bottom-0 h-[125%] @lg:h-auto @lg:w-[112%] w-auto max-w-none aspect-square object-cover mix-blend-multiply [mask-composite:intersect] [mask-image:linear-gradient(90deg,transparent,#000_14%,#000_86%,transparent),linear-gradient(transparent,#000_26%)]" style={{ filter: `brightness(${PALETTES[industry.id].paper > '#D4' ? 1.17 : 1.2})` }} />
          </div>
        </div>
        <div className="relative z-10 shrink-0 @lg:w-[46%] p-3.5 @lg:p-5 rounded-[10px] bg-white shadow-[0_0_0_1px_var(--t-border),0_12px_28px_-16px_rgba(20,35,58,0.35)]">
          <p className="text-[15px] font-semibold">{s.question}</p>
          <Choices label={s.question} choices={s.choices} index={s.index} onChoose={s.choose} className="mt-2 flex flex-col gap-1.5" button={(on) => `w-full h-10 @lg:h-11 px-3 rounded-[6px] flex items-center gap-2.5 text-[14.5px] ${on ? 'shadow-[inset_0_0_0_2px_var(--t-accent)] font-semibold' : 'shadow-[inset_0_0_0_1px_var(--t-control)]'}`}>
            {(choice, on) => (
              <>
                <span aria-hidden="true" className={`w-4 h-4 shrink-0 rounded-full ${on ? 'shadow-[inset_0_0_0_5px_var(--t-accent)]' : 'shadow-[inset_0_0_0_1.5px_var(--t-control)]'}`} />
                <span>{choice.label}</span>
                <span className="ml-auto tabular-nums">{choice.value}</span>
              </>
            )}
          </Choices>
          <p className="mt-2.5 min-h-[40px] text-[13.5px] leading-[1.5] text-[var(--t-muted)] text-pretty" aria-live="polite">{s.line}</p>
          <button type="button" onClick={s.press} className="mt-2 w-full min-h-11 @lg:min-h-12 px-4 rounded-[6px] bg-[var(--t-accent)] text-[var(--t-on-accent)] text-[15.5px] font-semibold cursor-pointer active:opacity-90">
            {s.action}
          </button>
        </div>
      </div>
    </div>
  );
}
