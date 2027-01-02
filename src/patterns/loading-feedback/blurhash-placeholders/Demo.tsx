import { useEffect, useId, useRef, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { useLater } from '../../useLater';

const GRID = [
  ['#1e3a5f', '#2563eb', '#3b82f6', '#60a5fa'],
  ['#0f172a', '#0284c7', '#f59e0b', '#fbbf24'],
  ['#1e293b', '#0f766e', '#14b8a6', '#d97706'],
  ['#09090b', '#18181b', '#27272a', '#3f3f46'],
];

export function Demo() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const skyId = useId();
  const [loaded, setLoaded] = useState(false);
  const later = useLater();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = 196;
    const h = 112;
    canvas.width = w;
    canvas.height = h;

    // Render coarse color field directly then blur onto canvas
    const small = document.createElement('canvas');
    small.width = 4;
    small.height = 4;
    const sctx = small.getContext('2d');
    if (!sctx) return;
    GRID.forEach((row, ry) => {
      row.forEach((col, rx) => {
        sctx.fillStyle = col;
        sctx.fillRect(rx, ry, 1, 1);
      });
    });

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.filter = 'blur(18px)';
    ctx.drawImage(small, -18, -18, w + 36, h + 36);
    ctx.filter = 'none';
  }, []);

  const replay = () => {
    setLoaded(false);
    later(() => setLoaded(true), 700);
  };

  useEffect(() => {
    const t = window.setTimeout(() => setLoaded(true), 950);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="relative w-[196px] h-[112px] rounded-xl overflow-hidden shadow-[0_0_0_1px_var(--ring-strong)]">
        <canvas ref={canvasRef} className="w-[196px] h-[112px] block" aria-label="BlurHash placeholder canvas" />
        <div
          className={`absolute inset-0 transition-opacity duration-500 ease-out ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <svg viewBox="0 0 196 112" className="w-full h-full block" aria-hidden="true">
            <defs>
              <linearGradient id={skyId} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1e3a8a" />
                <stop offset="55%" stopColor="#0284c7" />
                <stop offset="100%" stopColor="#fbbf24" />
              </linearGradient>
            </defs>
            <rect width="196" height="112" fill={`url(#${skyId})`} />
            <circle cx="144" cy="40" r="16" fill="#fef3c7" />
            <path d="M0 78 L52 46 L104 72 L152 42 L196 66 L196 112 L0 112 Z" fill="#0f766e" opacity="0.88" />
            <path d="M0 90 L48 70 L98 86 L154 64 L196 82 L196 112 L0 112 Z" fill="#18181b" />
          </svg>
        </div>
        <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-black/55 text-white text-[10px] font-medium">
          {loaded ? 'Sharp image' : 'BlurHash'}
        </span>
      </div>
      <button
        type="button"
        onClick={replay}
        className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--surface)] text-[var(--ink)] shadow-[0_0_0_1px_var(--ring-strong)] hover:bg-[var(--surface-subtle)] active:scale-95 transition inline-flex items-center gap-1.5 cursor-pointer"
      >
        <RefreshCw className="w-3 h-3" />
        Reload image
      </button>
    </div>
  );
}
