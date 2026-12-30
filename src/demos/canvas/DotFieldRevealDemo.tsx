import { useEffect, useRef, useState } from 'react';
import { RefreshCw } from 'lucide-react';

interface Dot {
  x: number;
  y: number;
  phase: number;
  speed: number;
}

export function DotFieldRevealDemo() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 196;
    const h = 112;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const dots: Dot[] = [];
    const gap = 10;
    for (let y = 10; y <= h - 10; y += gap) {
      for (let x = 10; x <= w - 10; x += gap) {
        dots.push({
          x,
          y,
          phase: Math.random() * Math.PI * 2,
          speed: 0.002 + Math.random() * 0.004,
        });
      }
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#141417';
      ctx.fillRect(0, 0, w, h);
      for (const dot of dots) {
        const wave = reduced ? 0.45 : 0.5 + 0.5 * Math.sin(time * dot.speed + dot.phase);
        const alpha = 0.14 + wave * 0.72;
        ctx.fillStyle = `rgba(212, 212, 216, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduced && !revealed) {
        raf = requestAnimationFrame(draw);
      }
    };

    if (!revealed) {
      raf = requestAnimationFrame(draw);
    } else {
      draw(0);
    }
    return () => cancelAnimationFrame(raf);
  }, [revealed]);

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="relative w-[196px] h-[112px] rounded-xl overflow-hidden shadow-[0_0_0_1px_var(--ring-strong)]">
        <canvas ref={canvasRef} className="w-[196px] h-[112px] block" aria-label="Dot field placeholder canvas" />
        <div
          className={`absolute inset-0 transition-opacity duration-500 ease-out flex items-end p-3 ${
            revealed ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          style={{
            background: 'linear-gradient(145deg, #0f172a 0%, #1d4ed8 52%, #60a5fa 100%)',
          }}
        >
          <div className="w-full flex items-center justify-between text-white">
            <span className="text-xs font-medium">Coastal ridge</span>
            <span className="text-[10px] opacity-80 tabular-nums">1280×720</span>
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setRevealed((r) => !r)}
        className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--surface)] text-[var(--ink)] shadow-[0_0_0_1px_var(--ring-strong)] hover:bg-[var(--surface-subtle)] active:scale-95 transition inline-flex items-center gap-1.5 cursor-pointer"
      >
        <RefreshCw className="w-3 h-3" />
        {revealed ? 'Show dot field' : 'Reveal photo'}
      </button>
    </div>
  );
}
