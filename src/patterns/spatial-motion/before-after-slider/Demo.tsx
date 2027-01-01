import { useEffect, useId, useRef, useState } from 'react';
import { DemoModeToggle } from '../../DemoModeToggle';

export function Demo() {
  const [crafted, setCrafted] = useState(true);
  const [pct, setPct] = useState(52);
  const [bend, setBend] = useState(0);
  const rawId = useId();
  const clipId = `compare-clip-${rawId.replace(/:/g, '')}`;
  const prevPctRef = useRef(52);
  const bendRef = useRef(0);
  const bendVelRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  const stopLoop = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  useEffect(() => () => stopLoop(), []);

  useEffect(() => {
    if (!crafted) {
      stopLoop();
      bendRef.current = 0;
      bendVelRef.current = 0;
      setBend(0);
    }
  }, [crafted]);

  const startSpring = () => {
    if (rafRef.current !== null) return;
    lastTimeRef.current = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTimeRef.current) / 1000));
      lastTimeRef.current = now;
      const stiffness = 210;
      const damping = 28;
      const force = -stiffness * bendRef.current - damping * bendVelRef.current;
      bendVelRef.current += force * dt;
      bendRef.current += bendVelRef.current * dt;
      if (Math.abs(bendRef.current) < 0.06 && Math.abs(bendVelRef.current) < 0.08) {
        bendRef.current = 0;
        bendVelRef.current = 0;
        setBend(0);
        rafRef.current = null;
        return;
      }
      setBend(bendRef.current);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  const handleChange = (nextPct: number) => {
    const delta = nextPct - prevPctRef.current;
    prevPctRef.current = nextPct;
    setPct(nextPct);
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (crafted && !reduced) {
      const nextBend = Math.max(-14, Math.min(14, bendRef.current + delta * 0.95));
      bendRef.current = nextBend;
      bendVelRef.current += delta * 1.4;
      setBend(nextBend);
      startSpring();
    }
  };

  const clamp01 = (v: number) => Math.max(0.04, Math.min(0.96, v));
  const midX = pct / 100;
  const edgeX = clamp01((pct - bend * 0.55) / 100);
  const ctrlX = Math.max(0, Math.min(1, 2 * midX - edgeX));
  const clipPathD = `M 0 0 L ${edgeX} 0 Q ${ctrlX} 0.5 ${edgeX} 1 L 0 1 Z`;
  const strokeD = `M ${edgeX * 100} 0 Q ${ctrlX * 100} 50 ${edgeX * 100} 100`;

  return (
    <div className="w-56 flex flex-col items-center gap-2">
      <DemoModeToggle
        crafted={crafted}
        onChange={setCrafted}
        craftedLabel="Follow-through"
        naiveLabel="Rigid"
      />
      <div className="relative w-full h-24 rounded-xl overflow-hidden shadow-[0_0_0_1px_var(--ring-strong)] select-none">
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <defs>
            <clipPath id={clipId} clipPathUnits="objectBoundingBox">
              <path d={clipPathD} />
            </clipPath>
          </defs>
        </svg>
        {/* After (crafted) */}
        <div className="absolute inset-0 bg-[var(--surface)] p-3 flex flex-col justify-center">
          <div className="text-xs font-semibold text-[var(--ink)]">Crafted</div>
          <div className="text-[11px] text-[var(--ink-muted)]">Clean surface + crisp hierarchy</div>
        </div>
        {/* Before (wireframe/slop) clipped */}
        <div
          className="absolute inset-0 bg-indigo-950 p-3 flex flex-col justify-center text-white"
          style={{
            clipPath: crafted ? `url(#${clipId})` : `inset(0 ${100 - pct}% 0 0)`,
          }}
        >
          <div className="text-xs font-bold">Before</div>
          <div className="text-[11px] text-purple-200">Noisy neon template</div>
        </div>
        {crafted ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 w-full h-full"
          >
            <path
              d={strokeD}
              fill="none"
              stroke="rgba(255,255,255,0.95)"
              strokeWidth={2}
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        ) : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow"
            style={{ left: `${pct}%` }}
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-6 rounded-full bg-white shadow-[0_1px_4px_rgba(0,0,0,0.35)] flex items-center justify-center"
          style={{ left: `${pct}%` }}
        >
          <span className="w-0.5 h-3 rounded-full bg-zinc-400" />
        </div>
        <input
          type="range"
          min={10}
          max={90}
          value={pct}
          onChange={(e) => handleChange(Number(e.target.value))}
          aria-label="Compare before and after"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>
    </div>
  );
}
