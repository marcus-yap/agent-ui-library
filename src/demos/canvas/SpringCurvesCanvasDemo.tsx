import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';

type CurveId = 'linear' | 'ease-out' | 'spring' | 'ease-in-out';
type ScenarioId = 'slide' | 'pop' | 'drawer';

const CURVES: { id: CurveId; label: string; color: string }[] = [
  { id: 'linear', label: 'linear', color: '#71717a' },
  { id: 'ease-out', label: 'ease-out', color: '#2563eb' },
  { id: 'spring', label: 'spring', color: '#10b981' },
  { id: 'ease-in-out', label: 'in-out', color: '#8b5cf6' },
];

const SCENARIOS: { id: ScenarioId; label: string }[] = [
  { id: 'slide', label: 'Slide' },
  { id: 'pop', label: 'Pop' },
  { id: 'drawer', label: 'Drawer' },
];

function cubicBezierAxis(u: number, p1: number, p2: number): number {
  const inv = 1 - u;
  return 3 * inv * inv * u * p1 + 3 * inv * u * u * p2 + u * u * u;
}

function cubicBezier(x1: number, y1: number, x2: number, y2: number, t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 12; i++) {
    const mid = (lo + hi) * 0.5;
    if (cubicBezierAxis(mid, x1, x2) < t) lo = mid;
    else hi = mid;
  }
  return cubicBezierAxis((lo + hi) * 0.5, y1, y2);
}

function sampleCurve(curve: CurveId, t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  switch (curve) {
    case 'linear':
      return clamped;
    case 'ease-out':
      return cubicBezier(0.16, 1, 0.3, 1, clamped);
    case 'ease-in-out':
      return cubicBezier(0.65, 0, 0.35, 1, clamped);
    case 'spring': {
      // Normalized damped cosine so f(0)=0, ~16% overshoot, f(1)~1
      const raw = 1 - Math.exp(-6.2 * clamped) * Math.cos(10.5 * clamped);
      const end = 1 - Math.exp(-6.2) * Math.cos(10.5);
      return raw / end;
    }
  }
}

const CANVAS_W = 112;
const CANVAS_H = 76;
const PAD_X = 8;
const PAD_TOP = 16; // headroom above y=1.0 for spring overshoot
const PAD_BOT = 10;
const PLOT_W = CANVAS_W - PAD_X * 2;
const PLOT_H = CANVAS_H - PAD_TOP - PAD_BOT;
const DURATION_MS = 720;

export function SpringCurvesCanvasDemo() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const [curve, setCurve] = useState<CurveId>('spring');
  const [scenario, setScenario] = useState<ScenarioId>('slide');
  const [progress, setProgress] = useState<{ t: number; val: number }>({ t: 1, val: 1 });
  const [runId, setRunId] = useState(0);

  const activeMeta = CURVES.find((c) => c.id === curve) ?? CURVES[2];

  const drawCanvas = useCallback(
    (activeCurve: CurveId, tNow: number, valNow: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== CANVAS_W * dpr || canvas.height !== CANVAS_H * dpr) {
        canvas.width = CANVAS_W * dpr;
        canvas.height = CANVAS_H * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

      const toX = (t: number) => PAD_X + t * PLOT_W;
      const toY = (v: number) => CANVAS_H - PAD_BOT - v * PLOT_H;

      // Dark neutral graph well matching canvas specimens
      ctx.fillStyle = '#141418';
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      // Baseline (y=0) and target (y=1.0) dashed reference lines
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 3]);
      ctx.beginPath();
      ctx.moveTo(PAD_X, toY(0));
      ctx.lineTo(CANVAS_W - PAD_X, toY(0));
      ctx.moveTo(PAD_X, toY(1));
      ctx.lineTo(CANVAS_W - PAD_X, toY(1));
      ctx.stroke();
      ctx.restore();

      // Inactive curves faintly for direct shape comparison
      for (const meta of CURVES) {
        if (meta.id === activeCurve) continue;
        ctx.beginPath();
        for (let i = 0; i <= 40; i++) {
          const t = i / 40;
          const x = toX(t);
          const y = toY(sampleCurve(meta.id, t));
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = 'rgba(255,255,255,0.15)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Full active curve track (dimmed ahead of playhead)
      const color = CURVES.find((c) => c.id === activeCurve)?.color ?? '#10b981';
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const t = i / 60;
        const x = toX(t);
        const y = toY(sampleCurve(activeCurve, t));
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `${color}55`;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Active traced segment up to tNow
      const steps = Math.max(1, Math.round(tNow * 60));
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * tNow;
        const x = toX(t);
        const y = toY(sampleCurve(activeCurve, t));
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Glowing playhead dot
      const dotX = toX(tNow);
      const dotY = toY(valNow);
      ctx.beginPath();
      ctx.arc(dotX, dotY, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = `${color}40`;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(dotX, dotY, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();

      // Subtle y=1 label
      ctx.fillStyle = 'rgba(255,255,255,0.42)';
      ctx.font = '8px ui-monospace, SFMono-Regular, monospace';
      ctx.fillText('1.0', PAD_X, toY(1) - 3);
    },
    [],
  );

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    if (reduced) {
      drawCanvas(curve, 1, 1);
      setProgress({ t: 1, val: 1 });
      return;
    }

    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION_MS);
      const val = sampleCurve(curve, t);
      drawCanvas(curve, t, val);
      setProgress({ t, val });
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [curve, scenario, runId, drawCanvas]);

  const replay = () => setRunId((r) => r + 1);

  const clampedOpacity = Math.max(0.18, Math.min(1, 0.25 + progress.val * 0.75));

  return (
    <div className="w-[264px] flex flex-col gap-2 pt-3">
      {/* Curve pills */}
      <div className="flex items-center justify-center gap-1" role="group" aria-label="Easing curve">
        {CURVES.map((c) => {
          const active = curve === c.id;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setCurve(c.id);
                setRunId((r) => r + 1);
              }}
              className={`px-2 py-0.5 rounded-full text-[9.5px] font-mono font-medium transition cursor-pointer ${
                active
                  ? 'text-white shadow-sm'
                  : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)] hover:text-[var(--ink)]'
              }`}
              style={active ? { backgroundColor: c.color } : undefined}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      {/* Canvas plotter + scenario preview */}
      <div className="flex items-center gap-2.5">
        <div className="rounded-xl overflow-hidden shadow-[0_0_0_1px_var(--ring-strong)] shrink-0">
          <canvas
            ref={canvasRef}
            width={CANVAS_W}
            height={CANVAS_H}
            className="w-[112px] h-[76px] block"
            aria-label={`${activeMeta.label} curve plot`}
          />
        </div>

        <div className="relative flex-1 h-[76px] rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden flex items-center justify-center px-2.5">
          {scenario === 'slide' && (
            <div className="w-full flex flex-col gap-1.5">
              <div className="h-3 w-full rounded-full bg-zinc-200/80 dark:bg-zinc-800 relative">
                <span
                  className="block w-5 h-3 rounded-full"
                  style={{
                    backgroundColor: activeMeta.color,
                    transform: `translateX(${progress.val * 82}px)`,
                  }}
                />
              </div>
              <div className="flex justify-between text-[9px] font-mono tabular-nums text-[var(--ink-subtle)]">
                <span>t={progress.t.toFixed(2)}</span>
                <span>{progress.val.toFixed(2)}</span>
              </div>
            </div>
          )}

          {scenario === 'pop' && (
            <div
              className="px-2.5 py-1.5 rounded-lg text-white text-[10px] font-medium shadow-sm"
              style={{
                backgroundColor: activeMeta.color,
                opacity: clampedOpacity,
                transform: `scale(${0.65 + progress.val * 0.35})`,
              }}
            >
              Saved!
            </div>
          )}

          {scenario === 'drawer' && (
            <div className="w-full h-full relative flex items-end justify-center pt-2">
              <div
                className="w-full h-11 rounded-t-lg px-2 pt-1.5 flex flex-col items-center gap-1 shadow-md"
                style={{
                  backgroundColor: activeMeta.color,
                  transform: `translateY(${(1 - progress.val) * 32}px)`,
                }}
              >
                <span className="w-6 h-0.5 rounded-full bg-white/60" />
                <span className="text-[9.5px] font-medium text-white">Sheet</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Scenario switcher + replay */}
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex rounded-full p-0.5 bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[9.5px] font-medium">
          {SCENARIOS.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={scenario === s.id}
              onClick={() => {
                setScenario(s.id);
                setRunId((r) => r + 1);
              }}
              className={`px-2 py-0.5 rounded-full cursor-pointer ${
                scenario === s.id
                  ? 'bg-[var(--ink)] text-[var(--bg)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={replay}
          className="px-2 py-0.5 rounded-full bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[9.5px] font-medium text-[var(--ink)] inline-flex items-center gap-1 hover:bg-[var(--surface-subtle)] active:scale-95 transition cursor-pointer"
        >
          <RotateCcw className="w-2.5 h-2.5" />
          Replay
        </button>
      </div>
    </div>
  );
}
