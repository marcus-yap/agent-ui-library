import { PALETTES } from '../../data/industryLooks';
import { H } from '../ui';
import { Choices, Photo, useStudio, type LookProps } from './shared';

/** The photo is cut out in a soft shape, and the answer is a sticker on it. */
export default function Playful({ industry }: LookProps) {
  const s = useStudio(industry);
  const { glow } = PALETTES[industry.id];
  return (
    <div className="h-full overflow-hidden p-4 @lg:p-7 flex flex-col @lg:flex-row @lg:items-center gap-x-7">
      <div className="relative flex-1 min-h-0 @lg:h-[82%] flex items-center justify-center">
        <div className="relative h-full @lg:h-auto @lg:w-full max-w-full aspect-square overflow-hidden rounded-[58%_42%_48%_52%/46%_55%_45%_54%] border-2 border-[var(--t-ink)]" style={{ backgroundColor: glow }}>
          <Photo industry={industry} className="absolute inset-0 w-full h-full object-cover scale-[1.04] mix-blend-multiply" />
        </div>
        <p
          key={s.index}
          className={`${H} absolute right-[6%] @lg:right-0 top-[4%] px-4 py-2.5 rounded-[18px] bg-[var(--t-accent)] text-[var(--t-on-accent)] text-[24px] @lg:text-[30px] leading-none rotate-[7deg] border-2 border-[var(--t-ink)] animate-[sticker_320ms_cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:animate-none`}
        >
          {s.choice.value}
        </p>
      </div>
      <div className="shrink-0 @lg:shrink @lg:flex-1 min-w-0">
        <p className="mt-2 text-[14px] font-extrabold">{s.business}</p>
        <h3 className={`${H} mt-1 text-[28px] @lg:text-[38px] @2xl:text-[46px] leading-[1.02] tracking-[-0.01em]`}>{s.headline}</h3>
        <Choices
          label={s.question}
          choices={s.choices}
          index={s.index}
          onChoose={s.choose}
          className="mt-3.5 flex flex-wrap gap-1.5"
          button={(on) => `h-10 px-3.5 rounded-full border-2 border-[var(--t-ink)] text-[14px] font-bold whitespace-nowrap ${on ? 'bg-[var(--t-ink)] text-[var(--t-bg)]' : 'bg-[var(--t-surface)]'}`}
        />
        <p className="mt-2.5 min-h-[42px] text-[14.5px] font-semibold leading-[1.45] text-pretty" aria-live="polite">{s.line}</p>
        <button
          type="button"
          onClick={s.press}
          className="mt-2 mb-1 w-full @lg:w-auto min-h-12 px-6 rounded-full border-2 border-[var(--t-ink)] bg-[var(--t-accent)] text-[var(--t-on-accent)] text-[16px] font-extrabold shadow-[0_4px_0_var(--t-ink)] active:translate-y-[3px] active:shadow-[0_1px_0_var(--t-ink)] transition-[transform,box-shadow] duration-100 cursor-pointer"
        >
          {s.action}
        </button>
      </div>
    </div>
  );
}
