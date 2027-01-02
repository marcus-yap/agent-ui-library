import { H } from '../ui';
import { bannerPhoto, Choices, Photo, useStudio, type LookProps } from './shared';
import { PALETTES } from '../../data/industryLooks';

const TORN = 'polygon(0% 3%,6% 1%,14% 2.5%,23% .5%,34% 2%,45% 0%,57% 2.5%,68% .8%,80% 2.6%,91% .6%,100% 2.5%,98.8% 14%,100% 27%,98.6% 41%,99.8% 56%,98.4% 70%,99.7% 84%,98.5% 98%,89% 99.6%,77% 97.8%,65% 99.8%,52% 98%,40% 99.7%,28% 97.6%,16% 99.5%,5% 98%,0% 99.5%,1.4% 86%,0% 72%,1.6% 58%,.2% 43%,1.5% 29%,0% 15%)';
/** A light grain, from two sets of thin lines that do not line up. */
const GRAIN = 'repeating-linear-gradient(92deg,rgba(90,62,34,.028) 0 1px,transparent 1px 7px),repeating-linear-gradient(1deg,rgba(90,62,34,.026) 0 1px,transparent 1px 3px)';

/** Oat paper, a photo with torn edges, and two marks from one pen. */
export default function Artisanal({ industry }: LookProps) {
  const s = useStudio(industry);
  return (
    <div className="h-full p-4 @lg:p-6 flex flex-col @lg:flex-row gap-x-7 gap-y-3" style={{ backgroundImage: GRAIN }}>
      <div className="relative flex-1 min-h-0 @lg:flex-none @lg:w-[45%] overflow-hidden sepia-[0.2]" style={{ clipPath: TORN, backgroundColor: PALETTES[industry.id].paper }}>
        <Photo industry={industry} className={`${bannerPhoto(industry.id)} @lg:object-[50%_50%]`} />
      </div>
      <div className="shrink-0 @lg:shrink @lg:flex-1 min-w-0 flex flex-col">
        <p className="text-[14.5px] font-semibold">{s.business}</p>
        <h3 className={`${H} mt-1 @lg:mt-auto text-[26px] @lg:text-[35px] @2xl:text-[42px] leading-[1.08] tracking-[-0.01em]`}>{s.headline}</h3>
        <svg aria-hidden="true" viewBox="0 0 180 10" className="mt-1 w-[150px] h-[9px] text-[var(--t-accent-text)]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
          <path d="M2 6.5C26 2.5 48 3 72 5.2c26 2.3 50 .4 74-1.6 11-.9 21-.7 31 1.2" />
        </svg>
        <Choices
          label={s.question}
          choices={s.choices}
          index={s.index}
          onChoose={s.choose}
          className="mt-2 @lg:mt-4 flex flex-wrap gap-x-1 -ml-3"
          button={(on) => `relative h-11 px-3.5 text-[15.5px] whitespace-nowrap ${on ? 'font-semibold' : 'text-[var(--t-muted)]'}`}
        >
          {(choice, on) => (
            <>
              {on && (
                <svg aria-hidden="true" viewBox="0 0 100 44" preserveAspectRatio="none" className="absolute inset-0 w-full h-full text-[var(--t-accent-text)]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path vectorEffect="non-scaling-stroke" d="M17 8C38 2 74 2 90 11c12 8 7 22-14 27-24 5-58 3-69-7C-2 21 8 10 30 6" />
                </svg>
              )}
              <span className="relative">{choice.label}</span>
            </>
          )}
        </Choices>
        <p className="mt-1 [font-family:Caveat,cursive] text-[27px] leading-tight text-[var(--t-accent-text)]">{s.choice.value}</p>
        <p className="min-h-[44px] text-[14.5px] leading-[1.5] text-pretty" aria-live="polite">{s.line}</p>
        <button type="button" onClick={s.press} className="mt-2 @lg:mb-auto self-start min-h-11 px-5 rounded-[4px] bg-[var(--t-accent)] text-[var(--t-on-accent)] text-[15px] font-semibold cursor-pointer active:opacity-80">
          {s.action}
        </button>
      </div>
    </div>
  );
}
