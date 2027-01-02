import { useState } from 'react';

export function Demo() {
  const [layered, setLayered] = useState(true);
  const [shift, setShift] = useState(0);

  return (
    <div className="w-56 flex flex-col items-center gap-2">
      <div
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setShift(((e.clientX - r.left) / r.width - 0.5) * 12);
        }}
        onPointerLeave={() => setShift(0)}
        className="touch-pan-y relative w-full h-28 rounded-xl overflow-hidden shadow-[0_0_0_1px_var(--ring-strong)] select-none"
        style={{
          background: 'linear-gradient(180deg, #1d3557 0%, #457b9d 58%, #d8e2dc 100%)',
        }}
      >
        <div
          className={`absolute inset-x-0 flex items-center justify-center font-bold text-white/95 text-[48px] leading-none tracking-[-0.04em] transition-transform duration-150 ${
            layered ? 'top-4 z-10' : 'bottom-2 z-30 text-[28px]'
          }`}
          style={{ transform: `translateX(${layered ? shift * -0.45 : 0}px)` }}
        >
          ALPS
        </div>
        <svg
          aria-hidden="true"
          viewBox="0 0 240 120"
          preserveAspectRatio="none"
          className={`absolute inset-0 w-full h-full pointer-events-none transition-transform duration-150 ${
            layered ? 'z-20' : 'z-10'
          }`}
          style={{ transform: `translateX(${layered ? shift * 0.65 : 0}px) scale(1.06)` }}
        >
          <path d="M-10,120 L48,54 L92,88 L138,40 L186,84 L216,60 L250,120 Z" fill="#1c2620" />
          <path d="M138,40 L152,55 L139,58 L128,53 Z" fill="rgba(244,241,233,0.8)" />
        </svg>
      </div>
      <button
        type="button"
        onClick={() => setLayered((l) => !l)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        {layered ? '3-layer depth (show flat)' : 'Flat text (enable 3-layer depth)'}
      </button>
    </div>
  );
}
