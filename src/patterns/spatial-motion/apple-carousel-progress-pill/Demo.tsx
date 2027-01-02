import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { prefersReducedMotion } from '../../../utils/motion';

export function Demo() {
  const slides = [
    { label: 'Display', tone: 'from-slate-700 to-slate-900' },
    { label: 'Audio', tone: 'from-amber-600 to-orange-800' },
    { label: 'Optics', tone: 'from-blue-600 to-indigo-800' },
  ];
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const [prog, setProg] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const start = performance.now();
    const dur = 2800;
    let raf = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / dur);
      setProg(ratio);
      if (ratio >= 1) {
        setIdx((i) => (i + 1) % slides.length);
      } else {
        raf = window.requestAnimationFrame(tick);
      }
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [idx, playing, slides.length]);

  return (
    <div className="w-56 flex flex-col items-center gap-2.5">
      <div className="w-full h-20 rounded-xl overflow-hidden relative">
        <div
          className="h-full flex motion-safe:transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${idx * 100}%)` }}
        >
          {slides.map((s) => (
            <div key={s.label} className={`w-full shrink-0 bg-gradient-to-br ${s.tone} text-white flex items-center justify-center text-xs font-semibold`}>
              {s.label}
            </div>
          ))}
        </div>
      </div>

      <div className="h-7 px-2 rounded-full bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex items-center gap-2">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause carousel' : 'Play carousel'}
          className="w-4 h-4 flex items-center justify-center text-[var(--ink)] cursor-pointer"
        >
          {playing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 fill-current" />}
        </button>
        <div className="flex items-center gap-1.5">
          {slides.map((s, i) => {
            const active = i === idx;
            return (
              <button
                key={s.label}
                type="button"
                aria-label={`Slide ${i + 1}`}
                aria-current={active}
                onClick={() => {
                  setIdx(i);
                  setProg(0);
                }}
                className="flex h-6 min-w-6 items-center justify-center cursor-pointer"
              >
                <span
                  className="relative h-2 rounded-full bg-[var(--ring-strong)] overflow-hidden motion-safe:transition-[width] duration-200"
                  style={{ width: active ? 32 : 8 }}
                >
                  {active && (
                    <span
                      className="absolute inset-0 bg-[var(--accent)] origin-left"
                      style={{ transform: `scaleX(${prog})` }}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
