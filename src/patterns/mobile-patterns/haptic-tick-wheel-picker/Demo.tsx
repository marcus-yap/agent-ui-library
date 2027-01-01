import { useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { playUiSound } from '../../../utils/uiSoundEngine';

export function Demo() {
  const options = ['5 min', '10 min', '15 min', '20 min', '30 min', '45 min', '60 min'];
  const [selected, setSelected] = useState(2);
  const [soundOn, setSoundOn] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);
  const lastIdxRef = useRef(2);

  const toggleSound = () => {
    setSoundOn((prev) => {
      const next = !prev;
      if (next) {
        playUiSound('detent-dial-tick', { volume: 0.35 });
      }
      return next;
    });
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-40 h-28 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2 top-1/2 -translate-y-1/2 h-8 rounded-lg bg-[var(--accent-soft)]"
        />
        <div
          ref={listRef}
          onScroll={(e) => {
            const idx = Math.max(0, Math.min(options.length - 1, Math.round(e.currentTarget.scrollTop / 32)));
            if (idx !== lastIdxRef.current) {
              lastIdxRef.current = idx;
              setSelected(idx);
              if (soundOn) {
                playUiSound('detent-dial-tick', { volume: 0.4, pitchJitter: true });
              }
            }
          }}
          className="h-full overflow-y-auto demo-no-scrollbar snap-y snap-mandatory py-10 demo-fade-mask-y"
        >
          {options.map((opt, i) => (
            <button
              key={opt}
              type="button"
              onClick={() => listRef.current?.scrollTo({ top: i * 32, behavior: 'smooth' })}
              className={`w-full h-8 snap-center flex items-center justify-center text-xs tabular-nums transition-[color,scale] cursor-pointer ${
                i === selected
                  ? 'font-semibold text-[var(--accent-text)] scale-105'
                  : 'text-[var(--ink-muted)] scale-95 hover:text-[var(--ink)]'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
      <button
        type="button"
        aria-pressed={soundOn}
        onClick={toggleSound}
        className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium inline-flex items-center gap-1 transition cursor-pointer ${
          soundOn
            ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
            : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)] hover:text-[var(--ink)]'
        }`}
      >
        {soundOn ? <Volume2 className="w-3 h-3" /> : <VolumeX className="w-3 h-3" />}
        <span>{soundOn ? 'Tick sound: ON' : 'Tick sound: OFF'}</span>
      </button>
    </div>
  );
}
