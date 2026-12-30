import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw, X } from 'lucide-react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  rot: number;
  vr: number;
}

function drawScene(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  ctx.save();
  const r = 14;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.clip();

  // Warm canyon sunset gradient artwork
  const sky = ctx.createLinearGradient(x, y, x, y + h);
  sky.addColorStop(0, '#f59e0b');
  sky.addColorStop(0.42, '#fb7185');
  sky.addColorStop(0.7, '#4f46e5');
  sky.addColorStop(1, '#1e1b4b');
  ctx.fillStyle = sky;
  ctx.fillRect(x, y, w, h);

  // Sun disk
  ctx.fillStyle = 'rgba(255, 250, 235, 0.92)';
  ctx.beginPath();
  ctx.arc(x + w * 0.56, y + h * 0.36, 18, 0, Math.PI * 2);
  ctx.fill();

  // Far mountain ridge
  ctx.fillStyle = '#312e81';
  ctx.beginPath();
  ctx.moveTo(x, y + h * 0.72);
  ctx.lineTo(x + w * 0.24, y + h * 0.44);
  ctx.lineTo(x + w * 0.46, y + h * 0.62);
  ctx.lineTo(x + w * 0.72, y + h * 0.38);
  ctx.lineTo(x + w, y + h * 0.6);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x, y + h);
  ctx.closePath();
  ctx.fill();

  // Near ridge
  ctx.fillStyle = '#18181b';
  ctx.beginPath();
  ctx.moveTo(x, y + h * 0.85);
  ctx.lineTo(x + w * 0.32, y + h * 0.64);
  ctx.lineTo(x + w * 0.6, y + h * 0.8);
  ctx.lineTo(x + w, y + h * 0.56);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x, y + h);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

export function GravityDissolveDemo() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const [dissolved, setDissolved] = useState(false);

  const renderIntact = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = 260;
    const h = 160;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    drawScene(ctx, 64, 18, 132, 112);
  }, []);

  useEffect(() => {
    renderIntact();
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [renderIntact]);

  const triggerDissolve = () => {
    const canvas = canvasRef.current;
    if (!canvas || dissolved) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 260;
    const h = 160;
    const off = document.createElement('canvas');
    off.width = 132;
    off.height = 112;
    const octx = off.getContext('2d');
    if (!octx) return;
    drawScene(octx, 0, 0, 132, 112);
    const img = octx.getImageData(0, 0, 132, 112).data;

    const particles: Particle[] = [];
    const step = 5;
    for (let py = 0; py < 112; py += step) {
      for (let px = 0; px < 132; px += step) {
        const idx = (py * 132 + px) * 4;
        const a = img[idx + 3];
        if (a < 80) continue;
        particles.push({
          x: 64 + px,
          y: 18 + py,
          vx: (Math.random() - 0.5) * 2.2,
          vy: -0.8 - Math.random() * 1.8 + (112 - py) * -0.01,
          size: step - 0.5,
          color: `rgb(${img[idx]},${img[idx + 1]},${img[idx + 2]})`,
          alpha: 1,
          rot: 0,
          vr: (Math.random() - 0.5) * 0.18,
        });
      }
    }

    setDissolved(true);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      ctx.clearRect(0, 0, w, h);
      return;
    }

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      let alive = 0;
      for (const p of particles) {
        p.vy += 0.24;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        p.alpha -= 0.015;
        if (p.alpha <= 0 || p.y > h + 16) continue;
        alive++;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      }
      if (alive > 0) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  const restore = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setDissolved(false);
    renderIntact();
  };

  return (
    <div className="relative flex items-center justify-center w-full h-full">
      <div className="relative w-[260px] h-[160px]">
        <canvas ref={canvasRef} className="w-[260px] h-[160px] block" aria-label="Gravity dissolve canvas demo" />
        {!dissolved ? (
          <button
            type="button"
            onClick={triggerDissolve}
            aria-label="Delete photo"
            className="absolute top-[10px] right-[54px] w-7 h-7 rounded-full bg-white text-zinc-900 shadow-md flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={restore}
            className="absolute inset-0 m-auto h-8 w-fit px-3.5 rounded-full bg-[var(--surface)] text-[var(--ink)] text-xs font-medium shadow-[0_0_0_1px_var(--ring-strong)] inline-flex items-center gap-1.5 hover:bg-[var(--surface-subtle)] active:scale-95 transition cursor-pointer demo-fade-in"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Restore
          </button>
        )}
      </div>
    </div>
  );
}
