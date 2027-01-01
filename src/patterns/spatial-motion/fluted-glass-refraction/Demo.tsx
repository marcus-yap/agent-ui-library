import { useState } from 'react';

export function Demo() {
  const [textOnTop, setTextOnTop] = useState(true);
  return (
    <div className="w-56 flex flex-col items-center gap-2">
      <div
        className="relative w-full h-24 rounded-xl overflow-hidden shadow-[0_0_0_1px_var(--ring-strong)] flex items-center justify-center"
        style={{
          background: 'linear-gradient(120deg, #1d3557 0%, #2563eb 42%, #f59e0b 100%)',
        }}
      >
        <span
          className={`text-lg font-bold tracking-[-0.03em] text-white ${
            textOnTop ? 'relative z-20' : 'relative z-0 opacity-85'
          }`}
        >
          Sharp Type
        </span>
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              'repeating-linear-gradient(90deg, rgba(255,255,255,0.22) 0px, rgba(255,255,255,0.03) 5px, rgba(0,0,0,0.16) 10px)',
            backdropFilter: textOnTop ? 'blur(3px)' : 'blur(6px)',
          }}
        />
      </div>
      <button
        type="button"
        onClick={() => setTextOnTop((t) => !t)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        {textOnTop ? 'Type above glass (sharp)' : 'Type trapped below (blurry)'}
      </button>
    </div>
  );
}
