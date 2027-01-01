import { useEffect, useRef, useState } from 'react';
import { Archive, Check, Heart, Loader2, RefreshCw, Sparkles, Undo2 } from 'lucide-react';
import { DotFieldRevealDemo } from './canvas/DotFieldRevealDemo';
import { BlurHashDemo } from './canvas/BlurHashDemo';
import { DemoModeToggle } from './DemoModeToggle';

function EdgeGlowDemo() {
  const [active, setActive] = useState(true);
  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="relative w-52 h-20 rounded-2xl p-[2px] overflow-hidden shadow-[0_0_0_1px_var(--ring)]">
        <div
          aria-hidden="true"
          className={`absolute -inset-[100%] demo-edge-glow-rotator transition-opacity duration-300 ${
            active ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'conic-gradient(from 0deg, transparent 42%, #f59e0b 65%, #3b82f6 82%, transparent 100%)',
          }}
        />
        <div className="relative z-10 w-full h-full rounded-[14px] bg-[var(--surface)] flex items-center justify-center gap-2 px-3">
          <Sparkles className={`w-4 h-4 ${active ? 'text-[var(--accent-text)]' : 'text-[var(--ink-subtle)]'}`} />
          <span className="text-xs font-medium text-[var(--ink)]">
            {active ? 'Drafting reply...' : 'Idle'}
          </span>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setActive((a) => !a)}
        className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
      >
        {active ? 'Set idle' : 'Activate glow'}
      </button>
    </div>
  );
}

const DOT_PATTERNS: Record<string, number[]> = {
  wave: [0, 80, 160, 240, 80, 160, 240, 320, 160, 240, 320, 400, 240, 320, 400, 480],
  pulse: [240, 160, 160, 240, 160, 0, 0, 160, 160, 0, 0, 160, 240, 160, 160, 240],
  spiral: [0, 60, 120, 180, 660, 720, 780, 240, 600, 900, 840, 300, 540, 480, 420, 360],
  corners: [0, 280, 280, 0, 280, 560, 560, 280, 280, 560, 560, 280, 0, 280, 280, 0],
  orbit: [0, 70, 140, 210, 770, 420, 490, 280, 700, 630, 560, 350, 630, 560, 490, 420],
  scan: [0, 110, 220, 330, 0, 110, 220, 330, 0, 110, 220, 330, 0, 110, 220, 330],
};

function DotMatrixLoadersDemo() {
  const names = Object.keys(DOT_PATTERNS);
  const [selected, setSelected] = useState('wave');
  const [tempo, setTempo] = useState<'calm' | 'snappy'>('calm');
  const delays = DOT_PATTERNS[selected];
  const duration = tempo === 'snappy' ? '0.72s' : '1.25s';
  const delayScale = tempo === 'snappy' ? 0.62 : 1;

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="flex items-center gap-3">
        <div className="grid grid-cols-4 gap-1.5 p-2.5 rounded-xl bg-zinc-900 dark:bg-zinc-950 shadow-[0_0_0_1px_var(--ring)]" role="status" aria-label={`${selected} loader`}>
          {delays.map((d, i) => (
            <span
              key={`${selected}-${tempo}-${i}`}
              className="demo-dot-pulse w-2 h-2 rounded-[2px] bg-white"
              style={{
                animation: `ui-dot-pulse ${duration} ease-in-out ${Math.round(d * delayScale)}ms infinite`,
              }}
            />
          ))}
        </div>
        <div className="inline-flex flex-col rounded-xl p-0.5 bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[10px] font-medium">
          <button
            type="button"
            aria-pressed={tempo === 'calm'}
            onClick={() => setTempo('calm')}
            className={`min-h-6 px-2 py-1 rounded-lg cursor-pointer ${
              tempo === 'calm' ? 'bg-[var(--ink)] text-[var(--bg)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            Calm
          </button>
          <button
            type="button"
            aria-pressed={tempo === 'snappy'}
            onClick={() => setTempo('snappy')}
            className={`min-h-6 px-2 py-1 rounded-lg cursor-pointer ${
              tempo === 'snappy' ? 'bg-[var(--ink)] text-[var(--bg)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            Snappy
          </button>
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-1 max-w-[244px]">
        {names.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={selected === name}
            onClick={() => setSelected(name)}
            className={`min-h-6 px-2 rounded-full text-[10.5px] font-medium capitalize transition cursor-pointer ${
              selected === name
                ? 'bg-[var(--ink)] text-[var(--bg)]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)] bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]'
            }`}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}

const REASONING_LINES = [
  'Reading layout constraints',
  'Checking color contrast ratios',
  'Pruning redundant borders',
  'Aligning tabular metrics',
  'Applying ease-out curves',
  'Verifying keyboard focus',
  'Running build check',
];

function ReasoningScrollDemo() {
  const [offset, setOffset] = useState(0);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setOffset((o) => (o + 1) % REASONING_LINES.length);
    }, 1100);
    return () => clearInterval(id);
  }, [running]);

  const extended = [...REASONING_LINES, ...REASONING_LINES];

  return (
    <div className="flex flex-col items-center gap-2 w-56">
      <div className="w-full h-[86px] overflow-hidden demo-fade-mask-y rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] px-3">
        <div
          className="transition-transform duration-350 ease-out"
          style={{ transform: `translateY(${-offset * 24 + 12}px)` }}
        >
          {extended.map((line, i) => (
            <div key={i} className="h-6 flex items-center gap-2 text-xs text-[var(--ink-muted)]">
              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${i === offset + 1 ? 'bg-[var(--accent)]' : 'bg-zinc-400/50'}`} />
              <span className={i === offset + 1 ? 'text-[var(--ink)] font-medium' : ''}>{line}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setOffset((o) => (o + 1) % REASONING_LINES.length)}
          className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink)] cursor-pointer"
        >
          Step
        </button>
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink-muted)] cursor-pointer"
        >
          {running ? 'Pause' : 'Play'}
        </button>
      </div>
    </div>
  );
}

function TextMorphDemo() {
  const states = ['Sign in', 'Signing in...', 'Signed in'] as const;
  const [idx, setIdx] = useState(0);

  const cycle = () => {
    if (idx === 1) return;
    if (idx === 2) {
      setIdx(0);
      return;
    }
    setIdx(1);
    window.setTimeout(() => setIdx(2), 850);
  };

  return (
    <button
      type="button"
      onClick={cycle}
      className={`h-10 px-5 rounded-full text-sm font-medium inline-flex items-center justify-center overflow-hidden transition-[min-width,background-color,color,scale] duration-220 ease-out active:scale-95 cursor-pointer ${
        idx === 2
          ? 'bg-emerald-700 text-white'
          : 'bg-[var(--ink)] text-[var(--bg)]'
      }`}
      style={{ minWidth: idx === 1 ? 132 : 108 }}
    >
      <span key={idx} className="inline-flex items-center gap-1.5 demo-fade-in">
        {idx === 1 && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
        {idx === 2 && <Check className="w-3.5 h-3.5" />}
        {states[idx]}
      </span>
    </button>
  );
}

function DigitReel({ digit }: { digit: string }) {
  const n = Number(digit);
  return (
    <span className="inline-block h-[1.15em] leading-[1.15em] overflow-hidden align-bottom tabular-nums">
      <span
        className="flex flex-col transition-transform duration-280 ease-out"
        style={{ transform: `translateY(${-n * 10}%)` }}
      >
        {Array.from({ length: 10 }).map((_, d) => (
          <span key={d} className="h-[1.15em] flex items-center justify-center">
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

function OdometerDemo() {
  const [val, setVal] = useState(18);
  const str = String(val).padStart(2, '0');
  return (
    <div className="w-52 flex flex-col items-center gap-3">
      <span className="text-xs text-[var(--ink-muted)]">Daily reading goal</span>
      <div className="text-3xl font-semibold text-[var(--ink)] flex items-baseline gap-1.5">
        <span aria-label={`${val} minutes`} className="inline-flex">
          <DigitReel digit={str[0]} />
          <DigitReel digit={str[1]} />
        </span>
        <span className="text-sm font-normal text-[var(--ink-muted)]">min</span>
      </div>
      <input
        type="range"
        min={5}
        max={90}
        value={val}
        onChange={(e) => setVal(Number(e.target.value))}
        aria-label="Daily reading goal minutes"
        className="w-full accent-[var(--accent)] cursor-pointer"
      />
    </div>
  );
}

function SkeletonLoadersDemo() {
  const [loading, setLoading] = useState(true);
  const [crafted, setCrafted] = useState(true);
  useEffect(() => {
    if (!loading) return;
    const t = window.setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, [loading, crafted]);

  return (
    <div className="w-56 flex flex-col items-center gap-2">
      <DemoModeToggle
        crafted={crafted}
        onChange={(v) => {
          setCrafted(v);
          setLoading(true);
        }}
        craftedLabel="Skeleton"
        naiveLabel="Spinner"
      />
      <div className="w-full p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex items-center justify-center gap-3">
        {loading ? (
          crafted ? (
            <>
              <div className="w-9 h-9 rounded-full demo-shimmer shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-3 w-3/4 rounded demo-shimmer" />
                <div className="h-2.5 w-1/2 rounded demo-shimmer" />
              </div>
            </>
          ) : (
            <div className="h-8 flex items-center justify-center">
              <Loader2 className="w-4 h-4 animate-spin text-[var(--ink-subtle)]" />
            </div>
          )
        ) : (
          <div className="flex items-center gap-3 w-full demo-fade-in">
            <div className="w-9 h-9 rounded-full bg-[var(--accent)] text-[var(--on-accent)] text-xs font-semibold flex items-center justify-center shrink-0">
              CL
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[var(--ink)] truncate">Charles Liu</div>
              <div className="text-[11px] text-[var(--ink-muted)] truncate">Motion designer</div>
            </div>
          </div>
        )}
      </div>
      <button
        type="button"
        onClick={() => setLoading(true)}
        className="px-3 py-0.5 rounded-full text-[11px] font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink-muted)] hover:text-[var(--ink)] inline-flex items-center gap-1 cursor-pointer"
      >
        <RefreshCw className="w-3 h-3" />
        Reload
      </button>
    </div>
  );
}

function OptimisticUpdatesDemo() {
  const [optimistic, setOptimistic] = useState(true);
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(42);
  const [syncing, setSyncing] = useState(false);

  const toggleLike = () => {
    if (syncing && !optimistic) return;
    const next = !liked;
    if (optimistic) {
      setLiked(next);
      setCount((c) => c + (next ? 1 : -1));
      setSyncing(true);
      window.setTimeout(() => setSyncing(false), 600);
    } else {
      setSyncing(true);
      window.setTimeout(() => {
        setLiked(next);
        setCount((c) => c + (next ? 1 : -1));
        setSyncing(false);
      }, 600);
    }
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="inline-flex rounded-full p-0.5 bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[11px] font-medium">
        <button
          type="button"
          onClick={() => setOptimistic(true)}
          className={`px-2.5 py-0.5 rounded-full cursor-pointer ${optimistic ? 'bg-[var(--ink)] text-[var(--bg)]' : 'text-[var(--ink-muted)]'}`}
        >
          Optimistic (0ms)
        </button>
        <button
          type="button"
          onClick={() => setOptimistic(false)}
          className={`px-2.5 py-0.5 rounded-full cursor-pointer ${!optimistic ? 'bg-[var(--ink)] text-[var(--bg)]' : 'text-[var(--ink-muted)]'}`}
        >
          Wait (600ms)
        </button>
      </div>
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={toggleLike}
          className={`px-4 py-2 rounded-full text-xs font-medium inline-flex items-center gap-1.5 shadow-[0_0_0_1px_var(--ring-strong)] active:scale-95 transition cursor-pointer ${
            liked ? 'bg-rose-500/12 text-rose-600 dark:text-rose-400' : 'bg-[var(--surface)] text-[var(--ink)]'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${liked ? 'fill-current' : ''}`} />
          <span className="tabular-nums">{count}</span>
        </button>
        <span className="text-[11px] text-[var(--ink-subtle)] w-16">
          {syncing ? 'Syncing...' : 'Synced'}
        </span>
      </div>
    </div>
  );
}

function StaleWhileRevalidateDemo() {
  const [visits, setVisits] = useState(1240);
  const [updating, setUpdating] = useState(false);

  const refresh = () => {
    if (updating) return;
    setUpdating(true);
    window.setTimeout(() => {
      setVisits((v) => v + 12 + Math.floor(Math.random() * 28));
      setUpdating(false);
    }, 750);
  };

  return (
    <div className="w-56 p-3.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-xs text-[var(--ink-muted)]">Visits today</span>
        <span className="text-[10px] text-[var(--accent-text)] font-medium">
          {updating ? 'Revalidating...' : 'Cached'}
        </span>
      </div>
      <div className="flex items-end justify-between">
        <span className="text-2xl font-semibold tabular-nums text-[var(--ink)]">
          {visits.toLocaleString()}
        </span>
        <button
          type="button"
          onClick={refresh}
          className="px-2.5 py-1 rounded-lg bg-[var(--surface-subtle)] text-[var(--ink)] text-[11px] font-medium inline-flex items-center gap-1 hover:opacity-90 active:scale-95 transition cursor-pointer"
        >
          <RefreshCw className={`w-3 h-3 ${updating ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>
    </div>
  );
}

function PreRenderingDemo() {
  const [tab, setTab] = useState<'overview' | 'metrics'>('overview');
  const [prefetched, setPrefetched] = useState(false);
  const [loading, setLoading] = useState(false);

  const select = (next: 'overview' | 'metrics') => {
    if (next === tab) return;
    if (next === 'metrics' && !prefetched) {
      setLoading(true);
      setTab(next);
      window.setTimeout(() => setLoading(false), 450);
    } else {
      setLoading(false);
      setTab(next);
    }
  };

  return (
    <div className="w-56 flex flex-col gap-2.5">
      <div className="flex gap-1.5">
        <button
          type="button"
          onClick={() => select('overview')}
          className={`px-3 py-1 rounded-lg text-xs font-medium cursor-pointer ${
            tab === 'overview' ? 'bg-[var(--ink)] text-[var(--bg)]' : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'
          }`}
        >
          Overview
        </button>
        <button
          type="button"
          onPointerEnter={() => setPrefetched(true)}
          onFocus={() => setPrefetched(true)}
          onClick={() => select('metrics')}
          className={`px-3 py-1 rounded-lg text-xs font-medium cursor-pointer ${
            tab === 'metrics' ? 'bg-[var(--ink)] text-[var(--bg)]' : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'
          }`}
        >
          Metrics {prefetched ? '•' : ''}
        </button>
      </div>
      <div className="h-14 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] px-3 flex items-center justify-between text-xs">
        {loading ? (
          <span className="text-[var(--ink-subtle)] inline-flex items-center gap-1.5">
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            Cold loading (450ms)...
          </span>
        ) : tab === 'overview' ? (
          <span className="text-[var(--ink-muted)]">Hover Metrics to prefetch.</span>
        ) : (
          <span className="text-emerald-700 dark:text-emerald-400 font-medium">
            {prefetched ? 'Loaded at 0ms (prefetched)' : 'Loaded'}
          </span>
        )}
      </div>
      {prefetched && (
        <button
          type="button"
          onClick={() => {
            setTab('overview');
            setPrefetched(false);
          }}
          className="text-[11px] text-[var(--ink-subtle)] underline self-end cursor-pointer"
        >
          Reset cache
        </button>
      )}
    </div>
  );
}

function UndoToastsDemo() {
  const [archived, setArchived] = useState(false);
  const [toastKey, setToastKey] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (timerRef.current !== null) clearTimeout(timerRef.current);
  }, []);

  const archive = () => {
    setArchived(true);
    setToastKey((k) => k + 1);
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setArchived(false), 4500);
  };

  const undo = () => {
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    setArchived(false);
  };

  return (
    <div className="relative w-60 h-24 flex flex-col items-center justify-center">
      {!archived ? (
        <div className="w-full px-3 py-2.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex items-center justify-between">
          <span className="text-xs font-medium text-[var(--ink)]">Q4 Release Notes</span>
          <button
            type="button"
            onClick={archive}
            className="px-2 py-1 rounded-md text-[11px] font-medium text-[var(--ink-muted)] hover:text-red-600 hover:bg-red-500/10 inline-flex items-center gap-1 cursor-pointer"
          >
            <Archive className="w-3 h-3" />
            Archive
          </button>
        </div>
      ) : (
        <div
          key={toastKey}
          className="w-full rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 overflow-hidden shadow-lg demo-fade-in"
        >
          <div className="px-3 py-2.5 flex items-center justify-between text-xs">
            <span>Item archived</span>
            <button
              type="button"
              onClick={undo}
              className="font-semibold text-blue-300 dark:text-blue-700 inline-flex items-center gap-1 hover:underline cursor-pointer"
            >
              <Undo2 className="w-3 h-3" />
              Undo
            </button>
          </div>
          <div className="h-0.5 w-full bg-white/15 dark:bg-black/15">
            <div className="h-full bg-blue-400 dark:bg-blue-600 demo-toast-timer" />
          </div>
        </div>
      )}
    </div>
  );
}

function DelayedSpinnerThresholdDemo() {
  const [status, setStatus] = useState<'idle' | 'pending' | 'done'>('idle');
  const [showSpinner, setShowSpinner] = useState(false);
  const [lastMs, setLastMs] = useState<number | null>(null);
  const spinTimer = useRef<number | null>(null);
  const endTimer = useRef<number | null>(null);

  useEffect(() => () => {
    if (spinTimer.current !== null) clearTimeout(spinTimer.current);
    if (endTimer.current !== null) clearTimeout(endTimer.current);
  }, []);

  const run = (ms: number) => {
    if (spinTimer.current !== null) clearTimeout(spinTimer.current);
    if (endTimer.current !== null) clearTimeout(endTimer.current);
    setStatus('pending');
    setShowSpinner(false);
    setLastMs(ms);
    spinTimer.current = window.setTimeout(() => setShowSpinner(true), 200);
    endTimer.current = window.setTimeout(() => {
      if (spinTimer.current !== null) clearTimeout(spinTimer.current);
      setShowSpinner(false);
      setStatus('done');
    }, ms);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => run(120)}
          className="px-3 py-1.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-xs font-medium text-[var(--ink)] active:scale-95 cursor-pointer"
        >
          Fast 120ms
        </button>
        <button
          type="button"
          onClick={() => run(900)}
          className="px-3 py-1.5 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-xs font-medium active:scale-95 cursor-pointer"
        >
          Slow 900ms
        </button>
      </div>
      <div className="h-6 flex items-center gap-1.5 text-xs text-[var(--ink-muted)] tabular-nums">
        {status === 'pending' && showSpinner && (
          <>
            <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--accent-text)]" />
            <span>Spinner shown (&gt;200ms)</span>
          </>
        )}
        {status === 'pending' && !showSpinner && <span>Waiting quietly (&lt;200ms)...</span>}
        {status === 'done' && (
          <span className="text-emerald-700 dark:text-emerald-400">
            Done in {lastMs}ms ({lastMs && lastMs < 200 ? 'no spinner flash' : 'spinner shown'})
          </span>
        )}
        {status === 'idle' && <span>200ms delay threshold</span>}
      </div>
    </div>
  );
}

function ActionableEmptyStateDemo() {
  const [hasItems, setHasItems] = useState(false);
  return (
    <div className="w-56 p-3.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-center">
      {!hasItems ? (
        <div className="flex flex-col items-center gap-1.5">
          <div className="text-xs font-semibold text-[var(--ink)]">No saved snippets</div>
          <p className="text-[11px] text-[var(--ink-muted)] leading-snug">
            Save a pattern prompt to reuse it later.
          </p>
          <button
            type="button"
            onClick={() => setHasItems(true)}
            className="mt-1 px-3 py-1 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-[11px] font-medium active:scale-95 transition cursor-pointer"
          >
            Create snippet
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between text-xs demo-fade-in">
          <span className="font-medium text-[var(--ink)]">Saved: Overshoot toggle</span>
          <button
            type="button"
            onClick={() => setHasItems(false)}
            className="text-[11px] text-[var(--ink-muted)] underline cursor-pointer"
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );
}

function OptimisticErrorRollbackDemo() {
  const [enabled, setEnabled] = useState(false);
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);

  const attempt = () => {
    if (busy) return;
    setError(false);
    setEnabled(true);
    setBusy(true);
    window.setTimeout(() => {
      setEnabled(false);
      setError(true);
      setBusy(false);
    }, 550);
  };

  return (
    <div className="w-56 flex flex-col gap-2">
      <div className="p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex items-center justify-between">
        <span className="text-xs font-medium text-[var(--ink)]">Auto-deploy</span>
        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          aria-label="Test failing optimistic toggle"
          onClick={attempt}
          className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-200 cursor-pointer ${
            enabled ? 'bg-[var(--accent)]' : 'bg-zinc-300 dark:bg-zinc-700'
          }`}
        >
          <span
            className="block w-5 h-5 rounded-full bg-white shadow transition-transform duration-200"
            style={{ transform: enabled ? 'translateX(20px)' : 'translateX(0)' }}
          />
        </button>
      </div>
      <div className="h-5 flex items-center justify-between px-1 text-[11px]">
        {busy && <span className="text-[var(--ink-subtle)]">Saving...</span>}
        {error && (
          <>
            <span className="text-red-600 dark:text-red-400">Save failed. Rolled back.</span>
            <button type="button" onClick={attempt} className="font-medium text-[var(--accent-text)] cursor-pointer">
              Retry
            </button>
          </>
        )}
        {!busy && !error && <span className="text-[var(--ink-subtle)]">Simulates HTTP 500 error</span>}
      </div>
    </div>
  );
}

function SonnerStackedToastsDemo() {
  const [expanded, setExpanded] = useState(false);
  const [crafted, setCrafted] = useState(true);
  const toasts = ['Changes saved', 'Bundle built (493 kB)', 'Pages deploy passed'];
  const isFanned = !crafted || expanded;
  return (
    <div className="w-56 flex flex-col items-center gap-1">
      <DemoModeToggle
        crafted={crafted}
        onChange={setCrafted}
        craftedLabel="Stacked"
        naiveLabel="Flat spam"
      />
      <div
        onPointerEnter={() => setExpanded(true)}
        onPointerLeave={() => setExpanded(false)}
        onClick={() => {
          if (crafted) setExpanded((e) => !e);
        }}
        className="relative w-full h-[112px] flex items-end justify-center pb-1 cursor-pointer"
      >
        {toasts.map((msg, depth) => (
          <div
            key={msg}
            style={{
              transform: isFanned
                ? `translateY(${-depth * 34}px) scale(1)`
                : `translateY(${-depth * 8}px) scale(${1 - depth * 0.05})`,
              opacity: isFanned ? 1 : Math.max(0.55, 1 - depth * 0.2),
              zIndex: 10 - depth,
            }}
            className="absolute inset-x-0 bottom-1 h-8 px-3 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong),0_6px_16px_-8px_rgba(0,0,0,0.22)] flex items-center justify-between text-[11px] text-[var(--ink)] font-medium transition-[transform,opacity] duration-240 ease-out"
          >
            <span>{msg}</span>
            <span className="text-[9.5px] text-[var(--ink-subtle)]">Now</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AiStarterPromptChipsDemo() {
  const [value, setValue] = useState('');
  const starters = ['Audit contrast', 'Trim filler copy', 'Add Esc trap'];

  return (
    <div className="w-56 flex flex-col gap-2">
      <div className="flex flex-wrap gap-1">
        {starters.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setValue(s)}
            className="min-h-6 px-2 rounded-full bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-text)] text-[10px] font-medium text-[var(--ink-muted)] transition-colors cursor-pointer"
          >
            {s}
          </button>
        ))}
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Ask anything…"
        className="w-full h-8 px-2.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-xs text-[var(--ink)] placeholder:text-[var(--ink-subtle)] outline-none focus:shadow-[0_0_0_2px_var(--accent)]"
      />
    </div>
  );
}

function OriginAwareCitationPopoverDemo() {
  const [openIdx, setOpenIdx] = useState<number | null>(1);
  const notes = [
    'Target >= 44×44pt on touch screens.',
    'Start popovers at scale(0.94), never 0.',
  ];

  return (
    <div className="relative w-56 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] p-3 space-y-2 text-[11px] leading-relaxed text-[var(--ink)]">
      <div>
        Keep controls tactile{' '}
        <button
          type="button"
          onClick={() => setOpenIdx((c) => (c === 0 ? null : 0))}
          className={`px-1 rounded text-[10px] font-mono font-semibold cursor-pointer ${
            openIdx === 0 ? 'bg-[var(--accent)] text-[var(--on-accent)]' : 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
          }`}
        >
          1
        </button>{' '}
        and grounded{' '}
        <button
          type="button"
          onClick={() => setOpenIdx((c) => (c === 1 ? null : 1))}
          className={`px-1 rounded text-[10px] font-mono font-semibold cursor-pointer ${
            openIdx === 1 ? 'bg-[var(--accent)] text-[var(--on-accent)]' : 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
          }`}
        >
          2
        </button>
        .
      </div>
      <div
        className="p-2 rounded-lg bg-[var(--surface-subtle)] shadow-[inset_0_0_0_1px_var(--ring)] text-[10.5px] text-[var(--ink-muted)] transition-[opacity,transform] duration-[170ms] ease-out origin-top-left"
        style={{
          opacity: openIdx !== null ? 1 : 0,
          transform: openIdx !== null ? 'scale(1)' : 'scale(0.94)',
        }}
      >
        {openIdx !== null ? `[${openIdx + 1}] ${notes[openIdx]}` : 'Click a badge above.'}
      </div>
    </div>
  );
}

function ToastPauseOnHoverDemo() {
  const [paused, setPaused] = useState(false);
  const [runId, setRunId] = useState(1);

  return (
    <div className="w-56 flex flex-col items-center gap-2.5">
      <div
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        className="relative w-full rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden p-2.5 flex items-center justify-between text-[11px]"
      >
        <span className="font-medium text-[var(--ink)]">
          {paused ? 'Timer paused' : 'Archived item'}
        </span>
        <span className="text-[var(--accent-text)] font-medium">Undo</span>
        <span
          key={runId}
          aria-hidden="true"
          className="demo-toast-timer absolute inset-x-0 bottom-0 h-[2px] bg-[var(--accent)]"
          style={{ animationPlayState: paused ? 'paused' : 'running' }}
        />
      </div>
      <button
        type="button"
        onClick={() => setRunId((r) => r + 1)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        Replay countdown
      </button>
    </div>
  );
}

function SmartChatAutoScrollDemo() {
  const [msgs, setMsgs] = useState([
    'Chunk 1: Checking layout rhythm…',
    'Chunk 2: Aligning tokens…',
    'Chunk 3: Auditing contrast…',
    'Chunk 4: Applying ease-out…',
  ]);
  const [pinned, setPinned] = useState(true);
  const feedRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      setMsgs((prev) => {
        const nextNum = prev.length + 1;
        const base = prev.length > 14 ? prev.slice(-10) : prev;
        return [...base, `Chunk ${nextNum}: Streaming response line…`];
      });
    }, 1500);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const el = feedRef.current;
    if (pinned && el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [msgs, pinned]);

  return (
    <div className="relative w-56" data-scroll-isolated="true">
      <div
        ref={feedRef}
        onScroll={(e) => {
          const el = e.currentTarget;
          setPinned(el.scrollHeight - el.scrollTop - el.clientHeight < 22);
        }}
        tabIndex={0}
        role="group"
        aria-label="Scrollable example"
        className="h-28 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] p-2 overflow-y-auto demo-scroll overscroll-contain space-y-1 text-[10px] text-[var(--ink-muted)]"
      >
        {msgs.map((m, i) => (
          <div key={`${m}-${i}`} className="px-2 py-1 rounded-md bg-[var(--surface-subtle)]">
            {m}
          </div>
        ))}
      </div>
      {!pinned && (
        <button
          type="button"
          onClick={() => {
            setPinned(true);
            if (feedRef.current) feedRef.current.scrollTop = feedRef.current.scrollHeight;
          }}
          className="absolute bottom-2 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[var(--ink)] text-[var(--bg)] text-[9.5px] font-medium shadow-md cursor-pointer"
        >
          Jump to latest ↓
        </button>
      )}
    </div>
  );
}

function BorderBeamDemo() {
  const [beamMode, setBeamMode] = useState(true);
  const [active, setActive] = useState(true);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-center gap-1.5">
        <DemoModeToggle
          crafted={beamMode}
          onChange={setBeamMode}
          craftedLabel="Border beam"
          naiveLabel="Spinner"
        />
        <button
          type="button"
          onClick={() => setActive((a) => !a)}
          className="min-h-6 px-2 rounded-full text-[10px] font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer whitespace-nowrap"
        >
          {active ? 'Set idle' : 'Active'}
        </button>
      </div>
      <div className="relative w-56 rounded-2xl p-[1.5px] overflow-hidden bg-zinc-900 shadow-[0_0_0_1px_var(--ring-strong)]">
        <div
          aria-hidden="true"
          className={`absolute -inset-[100%] demo-border-beam-spin transition-opacity duration-300 ${
            beamMode && active ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'conic-gradient(from 0deg, transparent 0deg 272deg, rgba(96,165,250,0.22) 312deg, #60a5fa 342deg, #ffffff 355deg, transparent 360deg)',
          }}
        />
        <div className="relative z-10 rounded-[14.5px] bg-zinc-950 px-3 py-2.5 flex flex-col gap-1.5">
          <p className="text-[11px] font-medium text-zinc-100 truncate">
            Polish pricing hierarchy...
          </p>
          <div className="flex items-center justify-between text-[10px]">
            <span className="inline-flex items-center gap-1.5 text-zinc-400">
              {!beamMode && active ? (
                <Loader2 className="w-3 h-3 text-zinc-400 animate-spin" />
              ) : (
                <span
                  aria-hidden="true"
                  className={`w-1.5 h-1.5 rounded-full ${
                    active ? 'bg-sky-400' : 'bg-zinc-600'
                  }`}
                />
              )}
              {active ? 'Thinking...' : 'Ready'}
            </span>
            <span className="font-mono text-[9.5px] text-zinc-500">⌘↵</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const ORB_PHASES = [
  {
    id: 'listening',
    label: 'Listening',
    status: 'Listening…',
    dotClass: 'bg-sky-400 demo-orb-listen',
    delays: [0, 120, 240, 120, 0],
  },
  {
    id: 'working',
    label: 'Working',
    status: 'Working…',
    dotClass: 'bg-zinc-100 demo-orb-work',
    delays: [0, 110, 220, 330, 440],
  },
  {
    id: 'searching',
    label: 'Searching',
    status: 'Searching…',
    dotClass: 'bg-amber-400 demo-orb-search',
    delays: [0, 130, 260, 390, 520],
  },
] as const;

type OrbPhaseId = (typeof ORB_PHASES)[number]['id'];

function ThinkingOrbsDemo() {
  const [phaseId, setPhaseId] = useState<OrbPhaseId>('working');
  const phase = ORB_PHASES.find((p) => p.id === phaseId) ?? ORB_PHASES[1];

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div
        role="status"
        aria-live="polite"
        className="inline-flex items-center gap-2.5 min-w-[144px] justify-center rounded-full bg-zinc-950 px-3.5 py-2 shadow-[0_0_0_1px_var(--ring-strong)]"
      >
        <span className="flex items-center gap-1 h-3" aria-hidden="true">
          {phase.delays.map((delay, i) => (
            <span
              key={`${phase.id}-${i}`}
              className={`w-1.5 h-1.5 rounded-full ${phase.dotClass}`}
              style={{ animationDelay: `${delay}ms` }}
            />
          ))}
        </span>
        <span className="text-[11px] font-medium text-zinc-100 tabular-nums">
          {phase.status}
        </span>
      </div>
      <div className="flex items-center gap-1" role="group" aria-label="AI phase">
        {ORB_PHASES.map((item) => {
          const selected = item.id === phaseId;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setPhaseId(item.id)}
              className={`min-h-6 px-2 rounded-full text-[10px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                selected
                  ? 'bg-[var(--ink)] text-[var(--bg)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)] bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export const LOADING_FEEDBACK_DEMOS = {
  'edge-glow': EdgeGlowDemo,
  'dot-field-reveal': DotFieldRevealDemo,
  'dot-matrix-loaders': DotMatrixLoadersDemo,
  'reasoning-scroll': ReasoningScrollDemo,
  'text-morph': TextMorphDemo,
  odometer: OdometerDemo,
  'skeleton-loaders': SkeletonLoadersDemo,
  'blurhash-placeholders': BlurHashDemo,
  'optimistic-updates': OptimisticUpdatesDemo,
  'stale-while-revalidate': StaleWhileRevalidateDemo,
  'pre-rendering': PreRenderingDemo,
  'undo-toasts': UndoToastsDemo,
  'delayed-spinner-threshold': DelayedSpinnerThresholdDemo,
  'actionable-empty-state': ActionableEmptyStateDemo,
  'optimistic-error-rollback': OptimisticErrorRollbackDemo,
  'sonner-stacked-toasts': SonnerStackedToastsDemo,
  'ai-starter-prompt-chips': AiStarterPromptChipsDemo,
  'origin-aware-citation-popover': OriginAwareCitationPopoverDemo,
  'toast-pause-on-hover': ToastPauseOnHoverDemo,
  'smart-chat-auto-scroll': SmartChatAutoScrollDemo,
  'border-beam': BorderBeamDemo,
  'thinking-orbs': ThinkingOrbsDemo,
};
