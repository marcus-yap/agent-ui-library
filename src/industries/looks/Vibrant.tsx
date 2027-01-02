import { PALETTES } from '../../data/industryLooks';
import { onColor } from '../../utils/contrast';
import { H } from '../ui';
import { Choices, TintedPhoto, useStudio, type LookProps } from './shared';

/** Four flat blocks that touch: headline, photo, choices, and the answer. */
export default function Vibrant({ industry }: LookProps) {
  const s = useStudio(industry);
  const { accent, glow } = PALETTES[industry.id];
  return (
    <div className="h-full grid grid-cols-2 grid-rows-[auto_minmax(0,1fr)_auto] @lg:grid-cols-[1.15fr_1fr] @lg:grid-rows-[minmax(0,1fr)_auto]">
      <div className="col-span-2 @lg:col-span-1 p-4 @lg:p-6 flex flex-col gap-4 justify-between" style={{ backgroundColor: accent, color: onColor(accent) }}>
        <p className="text-[14px] font-semibold">{s.business}</p>
        <h3 className={`${H} text-[30px] @lg:text-[44px] @2xl:text-[54px] leading-none tracking-[-0.03em]`}>{s.headline}</h3>
      </div>
      <TintedPhoto industry={industry} color={glow} className="relative col-span-2 @lg:col-span-1" />
      <Choices
        label={s.question}
        choices={s.choices}
        index={s.index}
        onChoose={s.choose}
        className="col-span-2 @lg:col-span-1 grid grid-cols-3 @lg:grid-cols-1 bg-[var(--t-surface)]"
        button={(on) => `min-h-11 @lg:min-h-[52px] px-3 @lg:px-6 text-[14px] @lg:text-[17px] font-semibold text-center @lg:text-left ${on ? 'bg-[var(--t-ink)] text-white' : ''}`}
      />
      <div className="col-span-2 @lg:col-span-1 p-4 @lg:px-6 bg-[var(--t-ink)] text-white flex flex-col">
        <div className="flex @lg:block items-baseline gap-4">
          <p className={`${H} text-[28px] @lg:text-[34px] leading-none tracking-[-0.03em] shrink-0 whitespace-nowrap!`}>{s.choice.value}</p>
          <p className="@lg:mt-2 min-h-[42px] text-[14px] leading-[1.45] text-pretty" aria-live="polite">{s.line}</p>
        </div>
        <button type="button" onClick={s.press} className="mt-2.5 min-h-11 px-5 rounded-full text-[15px] font-semibold cursor-pointer active:scale-[0.98] transition-transform duration-150" style={{ backgroundColor: glow, color: onColor(glow) }}>
          {s.action}
        </button>
      </div>
    </div>
  );
}
