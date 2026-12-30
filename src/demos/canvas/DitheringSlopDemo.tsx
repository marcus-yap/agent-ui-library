import { useEffect, useRef } from 'react';
import { SlopCompareStage } from '../../components/SlopCompareStage';

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

function DitherCanvas() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = 224;
    const h = 112;
    canvas.width = w;
    canvas.height = h;
    const img = ctx.createImageData(w, h);
    const cell = 2;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const grad = (x / w) * 0.72 + (y / h) * 0.28;
        const threshold = (BAYER_4X4[Math.floor(y / cell) % 4][Math.floor(x / cell) % 4] + 0.5) / 16;
        const bright = grad > threshold;
        const i = (y * w + x) * 4;
        img.data[i] = bright ? 228 : 24;
        img.data[i + 1] = bright ? 228 : 24;
        img.data[i + 2] = bright ? 231 : 27;
        img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }, []);

  return <canvas ref={ref} className="w-full h-full object-cover block" aria-label="Noisy Bayer dithering example" />;
}

export function DitheringSlopDemo() {
  return (
    <SlopCompareStage
      slop={
        <div className="relative w-56 h-28 rounded-xl overflow-hidden shadow-[0_0_0_1px_var(--ring-strong)]">
          <DitherCanvas />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-3 text-center">
            <span className="text-sm font-bold text-zinc-900 bg-white/65 px-2 py-0.5 rounded">
              System overview
            </span>
            <span className="text-[11px] font-medium text-zinc-800 mt-1">
              Hard to scan over static
            </span>
          </div>
        </div>
      }
      crafted={
        <div className="w-56 h-28 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex flex-col items-center justify-center p-4 text-center">
          <span className="text-sm font-semibold text-[var(--ink)]">System overview</span>
          <span className="text-xs text-[var(--ink-muted)] mt-1">
            Clean surface keeps copy sharp.
          </span>
        </div>
      }
    />
  );
}
