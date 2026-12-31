import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

export function StripeMeshCanvasDemo() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const shouldAnimate = playing && !reduced;

    let rafId = 0;
    let t = 0;
    const blobs = [
      { cx: 0.2, cy: 0.3, rx: 0.26, ry: 0.2, speed: 0.7, r: 99, g: 91, b: 255, rad: 0.72 },
      { cx: 0.78, cy: 0.28, rx: 0.24, ry: 0.22, speed: 0.55, r: 0, g: 185, b: 255, rad: 0.68 },
      { cx: 0.55, cy: 0.78, rx: 0.28, ry: 0.18, speed: 0.62, r: 255, g: 122, b: 89, rad: 0.64 },
      { cx: 0.28, cy: 0.82, rx: 0.2, ry: 0.2, speed: 0.48, r: 255, g: 204, b: 77, rad: 0.58 },
    ];

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, w, h);

      for (const b of blobs) {
        const x = (b.cx + Math.sin(t * b.speed) * b.rx) * w;
        const y = (b.cy + Math.cos(t * b.speed * 0.9) * b.ry) * h;
        const radius = b.rad * Math.max(w, h);
        const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
        grad.addColorStop(0, `rgba(${b.r}, ${b.g}, ${b.b}, 0.82)`);
        grad.addColorStop(0.55, `rgba(${b.r}, ${b.g}, ${b.b}, 0.28)`);
        grad.addColorStop(1, `rgba(${b.r}, ${b.g}, ${b.b}, 0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      if (shouldAnimate) {
        t += 0.014;
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [playing]);

  return (
    <div className="relative w-56 h-32 rounded-2xl overflow-hidden shadow-[0_0_0_1px_var(--ring-strong)]">
      <canvas ref={canvasRef} width={320} height={184} className="w-full h-full block" />
      <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between">
        <span className="text-[10.5px] font-semibold text-white/95 drop-shadow-sm">
          Canvas fluid mesh
        </span>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause mesh' : 'Play mesh'}
          className="h-6 px-2 rounded-full bg-black/35 hover:bg-black/50 backdrop-blur-md text-white text-[10px] font-medium inline-flex items-center gap-1 cursor-pointer"
        >
          {playing ? <Pause className="w-2.5 h-2.5" /> : <Play className="w-2.5 h-2.5 fill-current" />}
          {playing ? 'Pause' : 'Play'}
        </button>
      </div>
    </div>
  );
}
