import { H } from '../ui';
import { Choices, Photo, useStudio, type LookProps } from './shared';

/** A dim photo fills the frame. The words are centered over its dark top and bottom. */
export default function DarkMoody({ industry }: LookProps) {
  const s = useStudio(industry);
  return (
    <div className="relative h-full overflow-hidden flex flex-col items-center text-center px-5 py-5 @lg:py-7">
      <Photo industry={industry} dark className="absolute left-1/2 -translate-x-1/2 top-[7%] h-[76%] @lg:top-[2%] @lg:h-[96%] w-auto max-w-none aspect-square brightness-[0.8] sepia-[0.25] [mask-image:radial-gradient(closest-side,#000_58%,transparent)]" />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(var(--t-bg)_4%,transparent_34%,transparent_48%,var(--t-bg)_76%)]" />
      <p className="relative text-[13.5px] font-medium">{s.business}</p>
      <h3 className={`${H} relative mt-2.5 max-w-[20ch] text-[28px] @lg:text-[38px] leading-[1.12]`}>{s.headline}</h3>
      <div className="relative mt-auto w-full max-w-[520px]">
        <p className={`${H} text-[34px] @lg:text-[42px] leading-none text-[var(--t-accent-text)]`}>{s.choice.value}</p>
        <p className="mt-2 mx-auto max-w-[44ch] min-h-[42px] text-[14px] leading-[1.55] text-balance" aria-live="polite">{s.line}</p>
        <Choices label={s.question} choices={s.choices} index={s.index} onChoose={s.choose} className="mt-1 grid grid-cols-3" button={(on) => `relative h-11 text-[13.5px] ${on ? 'font-semibold' : 'text-[var(--t-muted)]'}`}>
          {(choice, on) => (
            <>
              {choice.label}
              <span aria-hidden="true" className={`absolute inset-x-0 bottom-0 h-px ${on ? 'bg-[var(--t-accent)]' : 'bg-[var(--t-border)]'}`} />
            </>
          )}
        </Choices>
        <button type="button" onClick={s.press} className="mt-3.5 min-h-12 w-full @lg:w-auto px-8 rounded-full bg-[var(--t-accent)] text-[var(--t-on-accent)] text-[15px] font-semibold cursor-pointer active:scale-[0.98] transition-transform duration-150">
          {s.action}
        </button>
      </div>
    </div>
  );
}
