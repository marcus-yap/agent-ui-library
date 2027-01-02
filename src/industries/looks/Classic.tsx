import { PALETTES } from '../../data/industryLooks';
import { H } from '../ui';
import { bannerPhoto, Choices, Photo, useStudio, type LookProps } from './shared';

/** A name band, the sections in a row, a table of facts, and a photo with a caption. */
export default function Classic({ industry }: LookProps) {
  const s = useStudio(industry);
  return (
    <div className="h-full flex flex-col">
      <div className="shrink-0 px-4 @lg:px-6 py-3 bg-[var(--t-accent)] text-[var(--t-on-accent)] flex items-baseline justify-between gap-4">
        <p className={`${H} text-[17px] @lg:text-[20px] leading-tight`}>{s.business}</p>
        <p className="text-right text-[13px] @lg:text-[14px]">{s.fact}</p>
      </div>
      <ul className="hidden @lg:flex shrink-0 px-6 gap-6 border-b border-[var(--t-border)] text-[14px] leading-[38px] whitespace-nowrap overflow-hidden">
        {industry.sections.slice(0, 4).map((section) => <li key={section.name}>{section.name}</li>)}
      </ul>
      <div className="flex-1 min-h-0 p-4 @lg:p-6 flex flex-col-reverse @lg:flex-row gap-x-7 gap-y-3">
        <div className="shrink-0 @lg:shrink @lg:flex-1 min-w-0 flex flex-col">
          <h3 className={`${H} text-[22px] @lg:text-[28px] @2xl:text-[33px] leading-[1.2] tracking-[-0.01em]`}>{s.headline}</h3>
          <p className="mt-2 @lg:mt-auto pb-1 text-[14px] text-[var(--t-muted)]">{s.question}</p>
          <Choices
            label={s.question}
            choices={s.choices}
            index={s.index}
            onChoose={s.choose}
            className="border-t border-[var(--t-border)]"
            button={(on) => `w-full h-10 px-2 flex items-center justify-between gap-3 border-b border-[var(--t-border)] text-[16px] ${on ? 'bg-[var(--t-surface)] font-semibold' : ''}`}
          >
            {(choice) => (
              <>
                <span className="underline underline-offset-[3px] decoration-1">{choice.label}</span>
                <span className="tabular-nums">{choice.value}</span>
              </>
            )}
          </Choices>
          <p className="mt-2.5 min-h-[45px] text-[15px] leading-[1.5] text-pretty" aria-live="polite">{s.line}</p>
          <button type="button" onClick={s.press} className="mt-2 self-start min-h-11 px-5 rounded-[2px] bg-[var(--t-accent)] text-[var(--t-on-accent)] text-[15.5px] font-semibold cursor-pointer active:opacity-80">
            {s.action}
          </button>
        </div>
        <figure className="flex-1 min-h-0 @lg:flex-none @lg:w-[42%] flex flex-col">
          <div className="relative flex-1 min-h-0 overflow-hidden" style={{ backgroundColor: PALETTES[industry.id].paper }}>
            <Photo industry={industry} className={`${bannerPhoto(industry.id)} @lg:object-[50%_50%]`} />
          </div>
          <figcaption className="hidden @lg:block pt-2 text-[13.5px] leading-snug text-[var(--t-muted)]">{industry.sections[0].purpose}</figcaption>
        </figure>
      </div>
    </div>
  );
}
