import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const WIDTH = 224;
const HEIGHT = 128;
const CELL = 16;
const COLUMNS = WIDTH / CELL;
const ROWS = HEIGHT / CELL;

interface Scene {
  name: string;
  sky: [string, string];
  sun: [x: number, y: number, radius: number, color: string];
  hills: [color: string, heights: number[]][];
}
const SCENES: Scene[] = [
  {
    name: 'Dunes at sunset',
    sky: ['#f7b267', '#f4845f'],
    sun: [150, 52, 20, '#fff1d6'],
    hills: [
      ['#c8553d', [86, 62, 78, 58, 74]],
      ['#7a2e2a', [104, 92, 100, 84, 98]],
    ],
  },
  {
    name: 'Harbor at night',
    sky: ['#0b1d3a', '#27517a'],
    sun: [62, 34, 12, '#f5f3e7'],
    hills: [
      ['#16324f', [82, 76, 88, 70, 80]],
      ['#0a1626', [102, 106, 96, 104, 98]],
    ],
  },
  {
    name: 'Forest at dawn',
    sky: ['#d9ead3', '#9cc5a1'],
    sun: [112, 44, 16, '#fffbe6'],
    hills: [
      ['#49a078', [80, 66, 74, 60, 78]],
      ['#1f4f40', [100, 88, 102, 90, 96]],
    ],
  },
];

function paint(scene: Scene) {
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH * 2;
  canvas.height = HEIGHT * 2;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(2, 2);
  const sky = ctx.createLinearGradient(0, 0, 0, HEIGHT);
  sky.addColorStop(0, scene.sky[0]);
  sky.addColorStop(1, scene.sky[1]);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  const [x, y, radius, color] = scene.sun;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  for (const [fill, heights] of scene.hills) {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(0, HEIGHT);
    heights.forEach((h, i) => ctx.lineTo((i * WIDTH) / (heights.length - 1), h));
    ctx.lineTo(WIDTH, HEIGHT);
    ctx.fill();
  }
  return canvas;
}

/** Draws a picture in square blocks: shrink it, then enlarge it with smoothing off. */
function drawBlocks(ctx: CanvasRenderingContext2D, picture: HTMLCanvasElement, block: number, small: HTMLCanvasElement) {
  if (block <= 1) return ctx.drawImage(picture, 0, 0, WIDTH, HEIGHT);
  small.width = Math.ceil(WIDTH / block);
  small.height = Math.ceil(HEIGHT / block);
  small.getContext('2d')!.drawImage(picture, 0, 0, small.width, small.height);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(small, 0, 0, small.width * block, small.height * block);
  ctx.imageSmoothingEnabled = true;
}

export function Demo() {
  const [index, setIndex] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pictures = useRef<HTMLCanvasElement[]>([]);
  const frame = useRef(0);

  const context = useCallback(() => canvasRef.current?.getContext('2d') ?? null, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = context();
    if (!canvas || !ctx) return;
    pictures.current = SCENES.map(paint);
    canvas.width = WIDTH * 2;
    canvas.height = HEIGHT * 2;
    ctx.scale(2, 2);
    ctx.drawImage(pictures.current[0], 0, 0, WIDTH, HEIGHT);
    return () => cancelAnimationFrame(frame.current);
  }, [context]);

  const next = () => {
    const ctx = context();
    if (!ctx) return;
    cancelAnimationFrame(frame.current); // a second press starts again from the finished picture
    const from = pictures.current[index];
    const nextIndex = (index + 1) % SCENES.length;
    const to = pictures.current[nextIndex];
    setIndex(nextIndex);

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = calm ? 150 : 750;
    const turn = Array.from({ length: COLUMNS * ROWS }, () => 0.25 + Math.random() * 0.5);
    const small = document.createElement('canvas');
    const began = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - began) / duration));
      if (calm) {
        ctx.drawImage(from, 0, 0, WIDTH, HEIGHT);
        ctx.globalAlpha = t;
        ctx.drawImage(to, 0, 0, WIDTH, HEIGHT);
        ctx.globalAlpha = 1;
      } else {
        // Blocks double in size up to the middle, then halve again: 1, 2, 4, 8, 16, 8, 4, 2, 1.
        const block = 2 ** Math.round(Math.log2(CELL) * Math.min(1, Math.sin(Math.PI * t) * 1.25));
        drawBlocks(ctx, from, block, small);
        ctx.save();
        ctx.beginPath();
        turn.forEach((when, i) => {
          if (t >= when) ctx.rect((i % COLUMNS) * CELL, Math.floor(i / COLUMNS) * CELL, CELL, CELL);
        });
        ctx.clip();
        drawBlocks(ctx, to, block, small);
        ctx.restore();
        if (t === 1) ctx.drawImage(to, 0, 0, WIDTH, HEIGHT);
      }
      if (t < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };

  const { name } = SCENES[index];
  return (
    <div className="w-56 flex flex-col gap-2.5">
      <canvas ref={canvasRef} role="img" aria-label={name} className="w-56 h-32 rounded-xl" />
      <div className="flex items-center justify-between">
        <span role="status" className="text-xs text-[var(--ink-muted)]">
          {name}
        </span>
        <button
          type="button"
          onClick={next}
          className="h-7 px-2.5 rounded-full text-xs font-medium bg-[var(--ink)] text-[var(--bg)] inline-flex items-center gap-1 cursor-pointer active:scale-[0.97] transition-transform duration-150"
        >
          Next photo
          <ArrowRight aria-hidden="true" className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
