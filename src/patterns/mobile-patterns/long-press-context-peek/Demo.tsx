import { useEffect, useRef, useState } from 'react';

export function Demo() {
  const [peeking, setPeeking] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (timerRef.current !== null) clearTimeout(timerRef.current);
  }, []);

  const down = () => {
    timerRef.current = window.setTimeout(() => setPeeking(true), 280);
  };
  const cancel = () => {
    if (timerRef.current !== null) clearTimeout(timerRef.current);
  };

  return (
    <div className="relative w-56 h-36 flex items-center justify-center">
      {peeking && (
        <div
          onClick={() => setPeeking(false)}
          className="absolute inset-0 bg-black/25 backdrop-blur-[2px] rounded-lg z-10 cursor-pointer"
        />
      )}
      <div className="relative z-20 flex flex-col items-center gap-1.5">
        <button
          type="button"
          onPointerDown={down}
          onPointerUp={cancel}
          onPointerLeave={cancel}
          onClick={() => setPeeking((p) => !p)}
          className={`w-28 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-[11px] font-medium shadow-md flex items-end p-2 transition-transform duration-200 ease-out cursor-pointer ${
            peeking ? 'scale-105 shadow-2xl' : 'scale-100'
          }`}
        >
          Hold or tap
        </button>
        {peeking && (
          <div className="w-28 rounded-lg bg-[var(--surface)] shadow-xl p-1 text-[10.5px] space-y-0.5 demo-fade-in">
            <button type="button" onClick={() => setPeeking(false)} className="w-full text-left px-2 py-1 rounded hover:bg-[var(--surface-subtle)] text-[var(--ink)] cursor-pointer">
              Copy
            </button>
            <button type="button" onClick={() => setPeeking(false)} className="w-full text-left px-2 py-1 rounded hover:bg-[var(--surface-subtle)] text-[var(--ink)] cursor-pointer">
              Share
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
