import { useEffect, useRef, useState } from 'react';
import { Check, Trash2 } from 'lucide-react';
import { useLater } from '../../useLater';

export function Demo() {
  const later = useLater();
  const [progress, setProgress] = useState(0);
  const [deleted, setDeleted] = useState(false);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number>(0);

  const stop = (complete = false) => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (!complete) setProgress(0);
  };

  useEffect(() => () => stop(), []);

  const begin = () => {
    if (deleted || rafRef.current !== null) return;
    startRef.current = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - startRef.current) / 1100);
      setProgress(p);
      if (p >= 1) {
        stop(true);
        setDeleted(true);
        later(() => {
          setDeleted(false);
          setProgress(0);
        }, 1200);
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  return (
    <button
      type="button"
      onPointerDown={begin}
      onPointerUp={() => stop(false)}
      onPointerLeave={() => stop(false)}
      onPointerCancel={() => stop(false)}
      onKeyDown={(e) => {
        if (e.key !== ' ' && e.key !== 'Enter') return;
        e.preventDefault(); // Space must not scroll the page
        if (!e.repeat) begin();
      }}
      onKeyUp={() => stop(false)}
      onBlur={() => stop(false)}
      className="relative w-44 h-10 rounded-lg overflow-hidden bg-[var(--surface)] shadow-[0_0_0_1px_rgba(220,38,38,0.3)] text-red-600 dark:text-red-400 text-xs font-medium inline-flex items-center justify-center gap-1.5 select-none touch-none cursor-pointer"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-red-600 origin-left"
        style={{
          transform: `scaleX(${deleted ? 1 : progress})`,
          transition: progress === 0 ? 'transform 160ms ease-out' : 'none',
        }}
      />
      <span
        className={`relative z-10 inline-flex items-center gap-1.5 transition-colors ${
          progress > 0.5 || deleted ? 'text-white' : ''
        }`}
      >
        {deleted ? <Check className="w-3.5 h-3.5" /> : <Trash2 className="w-3.5 h-3.5" />}
        {deleted ? 'Deleted' : 'Hold to delete'}
      </span>
    </button>
  );
}
