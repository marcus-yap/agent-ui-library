import { Choices, Photo, useStudio, type LookProps } from './shared';
import { H } from '../ui';

/** A label from a laboratory: a table of names and amounts, and a scale beside the photo. */
export default function Clinical({ industry }: LookProps) {
  const s = useStudio(industry);
  return (
    <div className="h-full p-4 @lg:p-6 flex flex-col">
      <div className="shrink-0 pb-2.5 flex items-baseline justify-between gap-4 border-b border-[var(--t-ink)] text-[13.5px]">
        <span className="font-medium">{s.business}</span>
        <span className="text-right text-[var(--t-muted)]">{s.fact}</span>
      </div>
      <div className="flex-1 min-h-0 pt-3.5 @lg:pt-5 flex flex-col @lg:flex-row gap-x-7">
        <div className="relative flex-1 min-h-0 @lg:flex-none @lg:w-[38%] overflow-hidden">
          {/* White light: the backdrop of the photo becomes the page. */}
          <Photo industry={industry} className="absolute left-[54%] -translate-x-1/2 bottom-0 @lg:bottom-auto @lg:top-1/2 @lg:-translate-y-1/2 h-[120%] @lg:h-auto @lg:w-[128%] w-auto max-w-none aspect-square [filter:brightness(1.21)_contrast(1.04)] [mask-composite:intersect] [mask-image:linear-gradient(90deg,transparent_2%,#000_16%,#000_84%,transparent_98%),linear-gradient(transparent_4%,#000_24%,#000_88%,transparent)]" />
          <span aria-hidden="true" className="absolute left-0 inset-y-1 w-3 border-l border-[var(--t-ink)] bg-[repeating-linear-gradient(var(--t-ink)_0_1px,transparent_1px_10px)] [mask-image:linear-gradient(90deg,#000_55%,transparent_55%)]" />
          <span aria-hidden="true" className="absolute left-0 inset-y-1 w-3 bg-[repeating-linear-gradient(var(--t-ink)_0_1px,transparent_1px_50px)]" />
        </div>
        <div className="shrink-0 @lg:shrink @lg:flex-1 min-w-0 flex flex-col">
          <h3 className={`${H} mt-3 @lg:mt-0 text-[23px] @lg:text-[30px] @2xl:text-[36px] leading-[1.1] tracking-[-0.02em]`}>{s.headline}</h3>
          <p className="mt-2.5 @lg:mt-auto pb-1.5 text-[13px] text-[var(--t-muted)]">{s.question}</p>
          <Choices label={s.question} choices={s.choices} index={s.index} onChoose={s.choose} className="border-t border-[var(--t-ink)]" button={(on) => `relative w-full h-10 @lg:h-12 flex items-center justify-between gap-3 border-b border-[var(--t-border)] text-[15px] @lg:text-[16px] ${on ? 'font-medium' : 'text-[var(--t-muted)]'}`}>
            {(choice, on) => (
              <>
                <span>{choice.label}</span>
                <span className="tabular-nums">{choice.value}</span>
                <span aria-hidden="true" className={`absolute left-0 right-0 -bottom-px h-[3px] bg-[var(--t-ink)] origin-left transition-transform duration-[180ms] ease-linear motion-reduce:transition-none ${on ? '' : 'scale-x-0'}`} />
              </>
            )}
          </Choices>
          <p className="mt-3 min-h-[40px] text-[14px] leading-[1.45] text-pretty" aria-live="polite">{s.line}</p>
          <button type="button" onClick={s.press} className="mt-2 min-h-11 px-4 bg-[var(--t-accent)] text-[var(--t-on-accent)] text-[15px] font-medium cursor-pointer active:opacity-80">
            {s.action}
          </button>
        </div>
      </div>
    </div>
  );
}
