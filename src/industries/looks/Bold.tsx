import { PALETTES } from '../../data/industryLooks';
import { H } from '../ui';
import { Choices, TintedPhoto, useStudio, type LookProps } from './shared';

/** One loud color. The headline is beside a light block with the photo, and the choices are thick blocks. */
export default function Bold({ industry }: LookProps) {
  const s = useStudio(industry);
  const { glow } = PALETTES[industry.id];
  return (
    <div className="relative h-full overflow-hidden flex flex-col">
      <div className="relative flex-1 min-h-0">
        <TintedPhoto industry={industry} color={glow} className="absolute right-0 bottom-0 w-full h-[56%] @lg:w-[54%] @lg:h-full" />
        <div className="relative h-full p-4 @lg:p-6 flex flex-col @lg:w-[46%] @lg:pr-3">
          <p className="text-[14px] font-bold">{s.business}</p>
          <h3 className={`${H} mt-1 @lg:mt-auto uppercase text-[34px] @lg:text-[46px] @2xl:text-[54px] leading-[1.06]`}>{s.headline}</h3>
        </div>
      </div>
      <Choices
        label={s.question}
        choices={s.choices}
        index={s.index}
        onChoose={s.choose}
        className="shrink-0 grid grid-cols-3 border-y-[3px] border-[var(--t-ink)]"
        button={(on) => `min-h-[66px] px-2.5 @lg:px-4 text-left border-l-[3px] first:border-l-0 border-[var(--t-ink)] ${on ? 'bg-[var(--t-accent)] text-[var(--t-on-accent)]' : ''}`}
      >
        {(choice) => (
          <>
            <span className="block text-[12.5px] font-semibold leading-tight">{choice.label}</span>
            <span className={`${H} block mt-1 text-[19px] @lg:text-[25px] leading-none uppercase`}>{choice.value}</span>
          </>
        )}
      </Choices>
      <div className="shrink-0 p-4 @lg:px-6 flex flex-col @lg:flex-row @lg:items-center gap-3 @lg:gap-6">
        <p className="flex-1 min-h-[40px] text-[14px] font-medium leading-[1.4] text-pretty" aria-live="polite">{s.line}</p>
        <button type="button" onClick={s.press} className="min-h-[52px] px-6 bg-[var(--t-accent)] text-[var(--t-on-accent)] text-[16px] font-bold cursor-pointer active:opacity-80">
          {s.action}
        </button>
      </div>
    </div>
  );
}
