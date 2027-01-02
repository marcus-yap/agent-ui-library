import { Choices, Photo, useStudio, type LookProps } from './shared';

const ROW = 52;

/** The dark photo fills the frame. The answer is large and thin, and the choices are marks on a dial. */
export default function Futuristic({ industry }: LookProps) {
  const s = useStudio(industry);
  return (
    <div className="relative h-full overflow-hidden flex flex-col p-5 @lg:p-7">
      <Photo industry={industry} dark className="absolute -left-[20%] top-[10%] w-full h-auto [mask-image:linear-gradient(transparent,#000_20%,#000_72%,transparent)] @lg:[mask-image:none] @lg:left-0 @lg:-top-[6%] @lg:w-[88%] @lg:h-full @lg:object-cover" />
      {/* Keeps the text readable where the object is bright. */}
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(270deg,var(--t-bg)_20%,transparent_50%),linear-gradient(var(--t-bg)_10%,transparent_30%,transparent_46%,var(--t-bg)_74%)] @lg:bg-[linear-gradient(270deg,var(--t-bg)_12%,transparent_48%),linear-gradient(var(--t-bg),transparent_30%,transparent_42%,var(--t-bg)_78%)]" />
      <div className="relative flex items-baseline justify-between gap-4 text-[13px]">
        <span className="font-medium">{s.business}</span>
        <span className="text-right text-[var(--t-muted)]">{s.fact}</span>
      </div>
      <h3 className="relative mt-3 max-w-[16ch] @lg:max-w-[15ch] text-[17px] @lg:text-[20px] font-light leading-[1.35]">{s.headline}</h3>
      <div className="absolute right-5 @lg:right-7 top-[46%] -translate-y-1/2">
        {/* The marker of the dial. */}
        <span
          aria-hidden="true"
          className="absolute right-0 w-10 h-[2px] bg-[var(--t-accent)] transition-transform duration-[480ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
          style={{ top: ROW / 2 - 1, transform: `translateY(${s.index * ROW}px)` }}
        />
        <span aria-hidden="true" className="absolute right-0 inset-y-0 w-4 opacity-50 bg-[repeating-linear-gradient(var(--t-ink)_0_1px,transparent_1px_13px)]" style={{ top: ROW / 2 - 0.5, bottom: ROW / 2 - 1 }} />
        <Choices
          label={s.question}
          choices={s.choices}
          index={s.index}
          onChoose={s.choose}
          className="relative flex flex-col items-end"
          button={(on) => `h-[52px] pl-4 pr-[52px] text-right text-[13px] [text-shadow:0_0_10px_var(--t-bg),0_0_3px_var(--t-bg)] ${on ? 'font-medium text-[var(--t-accent-text)]' : 'text-[var(--t-ink)]'}`}
        />
      </div>
      <div className="relative mt-auto">
        <p className="[font-family:var(--t-display)] font-extralight text-[58px] @lg:text-[92px] leading-[0.95] tracking-[-0.045em] whitespace-nowrap">{s.choice.value}</p>
        <div className="mt-3 flex items-end justify-between gap-5">
          <p className="min-h-[40px] max-w-[36ch] text-[13px] leading-[1.5]" aria-live="polite">{s.line}</p>
          <button type="button" onClick={s.press} className="shrink-0 h-11 px-4 rounded-[2px] bg-[var(--t-accent)] text-[var(--t-on-accent)] text-[13px] font-medium cursor-pointer active:opacity-80">
            {s.action}
          </button>
        </div>
      </div>
    </div>
  );
}
