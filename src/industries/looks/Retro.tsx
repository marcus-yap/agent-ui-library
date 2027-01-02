import { PALETTES } from '../../data/industryLooks';
import { H } from '../ui';
import { Choices, Photo, useStudio, type LookProps } from './shared';

const STRIPES = ['#C8502B', '#E39A35', '#6E8B74'];

/** Three stripes bend around a round photo. The choices are tabs, like the buttons of an old radio. */
export default function Retro({ industry }: LookProps) {
  const s = useStudio(industry);
  return (
    <div className="relative h-full overflow-hidden flex flex-col @lg:flex-row-reverse">
      <div className="relative flex-1 min-h-0 @lg:flex-none @lg:w-[47%]">
        <div className="absolute left-1/2 -translate-x-1/2 @lg:left-[54%] bottom-0 @lg:bottom-auto @lg:top-1/2 @lg:-translate-y-1/2 h-[88%] @lg:h-auto @lg:w-[78%] aspect-square">
          {STRIPES.map((color, i) => (
            <span key={color} aria-hidden="true" className="absolute rounded-full" style={{ inset: `${-(3 - i) * 7}%`, backgroundColor: color }}>
              {/* In a wide space, each stripe leaves the circle at the bottom and runs off the page. */}
              <span className="hidden @lg:block absolute left-1/2 top-0 bottom-0 w-[120cqw]" style={{ backgroundColor: color, clipPath: `inset(${100 - [5.1, 5.6, 6.2][i]}% 0 0 0)` }} />
            </span>
          ))}
          <div className="absolute inset-0 rounded-full overflow-hidden" style={{ backgroundColor: PALETTES[industry.id].paper }}>
            <Photo industry={industry} className="absolute inset-0 w-full h-full object-cover sepia-[0.35] saturate-[1.15]" />
          </div>
        </div>
      </div>
      <div className="relative shrink-0 @lg:shrink @lg:flex-1 min-w-0 p-4 @lg:p-7 @lg:pr-0 flex flex-col bg-[var(--t-bg)] @lg:bg-transparent">
        <p className="text-[14px] font-semibold">{s.business}</p>
        <h3 className={`${H} mt-1 @lg:mt-auto text-[30px] @lg:text-[40px] @2xl:text-[48px] leading-none tracking-[-0.015em]`}>{s.headline}</h3>
        <Choices
          label={s.question}
          choices={s.choices}
          index={s.index}
          onChoose={s.choose}
          className="mt-3.5 @lg:mt-6 grid grid-cols-3 gap-1 p-1 rounded-[16px] bg-[var(--t-ink)]"
          button={(on) => `min-h-11 px-1 rounded-[12px] text-[13px] leading-tight font-medium ${on ? 'bg-[var(--t-surface)] text-[var(--t-ink)]' : 'text-[var(--t-surface)]'}`}
        />
        <div className="mt-3 flex items-baseline gap-4">
          <p className={`${H} text-[25px] @lg:text-[30px] leading-none shrink-0 whitespace-nowrap!`}>{s.choice.value}</p>
          <p className="min-h-[42px] text-[13.5px] leading-[1.5] text-[var(--t-muted)] text-pretty" aria-live="polite">{s.line}</p>
        </div>
        <button type="button" onClick={s.press} className="mt-2.5 @lg:mb-auto min-h-12 px-5 rounded-[16px] bg-[var(--t-accent)] text-[var(--t-on-accent)] text-[15px] font-semibold cursor-pointer active:scale-[0.985] transition-transform duration-150">
          {s.action}
        </button>
      </div>
    </div>
  );
}
