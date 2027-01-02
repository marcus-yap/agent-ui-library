import { PALETTES } from '../../data/industryLooks';
import { H } from '../ui';
import { Choices, Cutout, useStudio, type LookProps } from './shared';

/** Centered type, the product under it, and one floating glass bar. */
export default function SleekPremium({ industry }: LookProps) {
  const s = useStudio(industry);
  return (
    <div
      className="h-full overflow-hidden flex flex-col text-center"
      style={{ background: `linear-gradient(var(--t-bg), ${PALETTES[industry.id].paper} 40%)` }}
    >
      <div className="relative z-10 px-6 pt-7 @lg:pt-9">
        <p className="text-[13px] font-medium text-[var(--t-muted)]">{s.business}</p>
        <h3 className={`${H} mt-1.5 text-[32px] @lg:text-[46px] leading-[1.06] tracking-[-0.022em]`}>{s.headline}</h3>
        <p className="mt-2.5 mx-auto max-w-[44ch] min-h-[44px] text-[15px] @lg:text-[17px] leading-[1.45] text-[var(--t-muted)] text-balance" aria-live="polite">
          <strong className="font-semibold text-[var(--t-ink)] tabular-nums">{s.choice.value}.</strong> {s.line}
        </p>
      </div>
      <Cutout industry={industry} />
      <div className="relative -mt-3 px-3 pb-3 @lg:pb-5 flex justify-center">
        <div className="w-full max-w-[520px] p-1.5 rounded-[26px] @lg:rounded-full flex flex-col @lg:flex-row @lg:items-center gap-1.5 bg-white/75 backdrop-blur-xl backdrop-saturate-150 shadow-[0_0_0_0.5px_rgba(0,0,0,0.12),0_10px_30px_-10px_rgba(0,0,0,0.3)]">
          <Choices
            label={s.question}
            choices={s.choices}
            index={s.index}
            onChoose={s.choose}
            className="flex-1 grid grid-cols-3 gap-1"
            button={(on) => `h-10 px-1 rounded-full text-[12.5px] whitespace-nowrap transition-colors duration-200 ${on ? 'bg-black/[0.09] font-semibold text-[#1D1D1F]' : 'font-medium text-[#3A3A3D]'}`}
          />
          <button type="button" onClick={s.press} className="h-10 px-4 rounded-full bg-[var(--t-accent)] text-[var(--t-on-accent)] text-[13.5px] font-semibold whitespace-nowrap cursor-pointer active:scale-[0.97] transition-transform duration-150">
            {s.action}
          </button>
        </div>
      </div>
    </div>
  );
}
