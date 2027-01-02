import { useEffect, useRef, useState } from 'react';

const ARRIVES = 420; // milliseconds until the pass is in the slot

export function Demo() {
  const [inserted, setInserted] = useState(false);
  const edge = useRef<HTMLSpanElement | null>(null);
  const ring = useRef<HTMLSpanElement | null>(null);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const pulse = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      edge.current?.animate([{ opacity: 0 }, { opacity: 1, offset: 0.3 }, { opacity: 0 }], 700);
      return;
    }
    // Light leaves the slot, then runs up both edges of the frame and fades.
    ring.current?.animate(
      [
        { transform: 'scale(0.15)', opacity: 0.9 },
        { transform: 'scale(1)', opacity: 0 },
      ],
      { duration: 620, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
    );
    edge.current?.animate(
      [
        { clipPath: 'circle(12% at 50% 100%)', opacity: 1 },
        { clipPath: 'circle(125% at 50% 100%)', opacity: 1, offset: 0.55 },
        { clipPath: 'circle(125% at 50% 100%)', opacity: 0 },
      ],
      { duration: 900, easing: 'cubic-bezier(0.33, 1, 0.68, 1)' },
    );
  };

  const toggle = () => {
    window.clearTimeout(timer.current);
    if (!inserted) {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      timer.current = window.setTimeout(pulse, calm ? 0 : ARRIVES);
    }
    setInserted(!inserted);
  };

  return (
    <div className="relative w-[200px] h-[184px] rounded-[22px] bg-[#131316] overflow-hidden flex flex-col items-center shadow-[0_0_0_1px_rgba(255,255,255,0.12)]">
      {/* The pass goes behind the bottom of this box, so the slot hides it. */}
      <div aria-hidden="true" className="relative w-full h-[124px] overflow-hidden">
        <div
          className={`absolute left-1/2 -ml-[68px] top-5 w-[136px] h-[84px] rounded-xl p-2.5 bg-[#ecebe6] text-[#1b1b1e] flex flex-col justify-between transition-transform motion-reduce:transition-none ${
            inserted ? 'translate-y-[108px] duration-[420ms] ease-[cubic-bezier(0.5,0,0.2,1)]' : 'duration-300 ease-out'
          }`}
        >
          <span className="text-[11px] font-semibold">Night train</span>
          <span className="flex justify-between text-[11px] tabular-nums">
            <span>Car 7</span>
            <span>Seat 42</span>
          </span>
        </div>
      </div>
      <span aria-hidden="true" className="w-[152px] h-[3px] rounded-full bg-white/35" />
      <span
        ref={ring}
        aria-hidden="true"
        className="absolute left-1/2 -ml-[120px] top-[5px] w-60 h-60 rounded-full border-2 border-[#ffd9a0] opacity-0 pointer-events-none"
      />
      <span
        ref={edge}
        aria-hidden="true"
        className="absolute inset-0 rounded-[22px] opacity-0 pointer-events-none shadow-[inset_0_0_0_2px_#ffc980,inset_0_0_18px_2px_rgba(255,178,84,0.55)]"
      />
      <button
        type="button"
        onClick={toggle}
        className="relative mt-auto mb-3 h-8 px-4 rounded-full text-xs font-medium bg-white text-[#131316] cursor-pointer active:scale-[0.97] transition-transform duration-150"
      >
        {inserted ? 'Take pass' : 'Insert pass'}
      </button>
      <span role="status" className="sr-only">
        {inserted ? 'Pass accepted' : ''}
      </span>
    </div>
  );
}
