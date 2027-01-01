import { useState } from 'react';

export function Demo() {
  const [eased, setEased] = useState(true);
  return (
    <div className="w-56 flex flex-col items-center gap-2">
      <div
        className="relative w-full h-24 rounded-xl overflow-hidden shadow-[0_0_0_1px_var(--ring-strong)] flex items-end p-2.5"
        style={{
          background: 'linear-gradient(145deg, #60a5fa 0%, #fbbf24 55%, #f472b6 100%)',
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: eased
              ? 'linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.52) 22%, rgba(0,0,0,0.28) 44%, rgba(0,0,0,0.10) 68%, rgba(0,0,0,0.02) 86%, transparent 100%)'
              : 'linear-gradient(to top, rgba(0,0,0,0.72) 0%, transparent 55%)',
          }}
        />
        <span className="relative z-10 text-xs font-semibold text-white">
          Alpine summer guide
        </span>
      </div>
      <button
        type="button"
        onClick={() => setEased((e) => !e)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        {eased ? '6-stop eased scrim' : 'Harsh 2-stop fade'}
      </button>
    </div>
  );
}
