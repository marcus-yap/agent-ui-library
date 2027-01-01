import { useEffect, useRef, useState } from 'react';
import {
  Archive,
  Check,
  FileText,
  Fingerprint,
  Home,
  Image as ImageIcon,
  Loader2,
  Music,
  Plus,
  Search,
  Sparkles,
  Trash2,
  Truck,
  User,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { DemoModeToggle } from './DemoModeToggle';
import { playUiSound } from '../utils/uiSoundEngine';

function IosRubberBandOverscrollDemo() {
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [crafted, setCrafted] = useState(true);
  const [blocked, setBlocked] = useState(false);
  const startY = useRef(0);

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    startY.current = e.clientY;
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const raw = e.clientY - startY.current;
    if (!crafted) {
      setOffset(0);
      setBlocked(Math.abs(raw) > 6);
      return;
    }
    setBlocked(false);
    const damped = Math.sign(raw) * Math.min(48, Math.log1p(Math.abs(raw) * 0.08) * 26);
    setOffset(damped);
  };
  const onUp = () => {
    setDragging(false);
    setOffset(0);
    setBlocked(false);
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <DemoModeToggle
        crafted={crafted}
        onChange={(v) => {
          setCrafted(v);
          setOffset(0);
          setBlocked(false);
        }}
        craftedLabel="Rubber-band"
        naiveLabel="Hard stop"
      />
      <div
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className={`w-48 h-28 rounded-2xl bg-[var(--surface)] overflow-hidden p-2 flex flex-col justify-center cursor-grab active:cursor-grabbing select-none touch-none transition-shadow ${
          blocked
            ? 'shadow-[0_0_0_2px_rgba(225,29,72,0.7)]'
            : 'shadow-[0_0_0_1px_var(--ring-strong)]'
        }`}
      >
        <div
          className="space-y-1.5"
          style={{
            transform: `translateY(${offset}px)`,
            transition: dragging || !crafted ? 'none' : 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {['Messages', 'Drafts', 'Pinned'].map((row) => (
            <div key={row} className="h-7 px-2.5 rounded-lg bg-[var(--surface-subtle)] flex items-center justify-between text-[11px] text-[var(--ink)] font-medium">
              <span>{row}</span>
              <span className="text-[10px] text-[var(--ink-subtle)]">{blocked ? 'Dead stop' : 'Pull'}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PullToRefreshSpringDemo() {
  const [pull, setPull] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [crafted, setCrafted] = useState(true);
  const [version, setVersion] = useState(1);
  const startY = useRef(0);
  const refreshTimerRef = useRef<number | null>(null);
  const threshold = 44;
  const pct = Math.min(1, pull / threshold);

  useEffect(() => () => {
    if (refreshTimerRef.current !== null) clearTimeout(refreshTimerRef.current);
  }, []);

  const finishRefresh = () => {
    setRefreshing(true);
    setPull(crafted ? 36 : 0);
    if (refreshTimerRef.current !== null) clearTimeout(refreshTimerRef.current);
    refreshTimerRef.current = window.setTimeout(() => {
      setRefreshing(false);
      setPull(0);
      setVersion((v) => v + 1);
    }, crafted ? 700 : 240);
  };

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (refreshing) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    startY.current = e.clientY;
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const raw = Math.max(0, e.clientY - startY.current);
    if (!crafted) {
      if (raw >= 24) {
        setDragging(false);
        finishRefresh();
      }
      return;
    }
    setPull(Math.min(58, raw * 0.55));
  };
  const onUp = () => {
    setDragging(false);
    if (!crafted) {
      setPull(0);
      return;
    }
    if (pull >= threshold) {
      finishRefresh();
    } else {
      setPull(0);
    }
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <DemoModeToggle
        crafted={crafted}
        onChange={(v) => {
          setCrafted(v);
          setPull(0);
          setRefreshing(false);
        }}
        craftedLabel="Damped ring"
        naiveLabel="Instant"
      />
      <div
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className="relative w-52 h-28 rounded-2xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden select-none touch-none cursor-grab active:cursor-grabbing"
      >
        {crafted && (
          <div
            className="absolute top-2 left-1/2 -translate-x-1/2 flex items-center justify-center"
            style={{ opacity: pull > 6 || refreshing ? 1 : 0 }}
          >
            {refreshing ? (
              <Loader2 className="w-4 h-4 text-[var(--accent-text)] animate-spin" />
            ) : (
              <svg viewBox="0 0 24 24" className="w-4 h-4 -rotate-90">
                <circle cx="12" cy="12" r="9" fill="none" stroke="rgba(113,113,122,0.25)" strokeWidth="2.5" />
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.5"
                  strokeDasharray="56.5"
                  strokeDashoffset={56.5 * (1 - pct)}
                  strokeLinecap="round"
                />
              </svg>
            )}
          </div>
        )}
        <div
          className="p-2.5 space-y-1.5"
          style={{
            transform: `translateY(${crafted ? pull : 0}px)`,
            transition: dragging || !crafted ? 'none' : 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <div className="h-9 rounded-lg bg-[var(--surface-subtle)] px-2.5 flex items-center justify-between text-[11px]">
            <span className="font-medium text-[var(--ink)]">Feed v{version}</span>
            <span className="text-[10px] text-[var(--ink-subtle)]">{refreshing ? 'Refreshing...' : 'Pull down'}</span>
          </div>
          <div className="h-9 rounded-lg bg-[var(--surface-subtle)] px-2.5 flex items-center text-[11px] text-[var(--ink-muted)]">
            {crafted ? 'Latest design notes' : 'Snaps with no progress cue'}
          </div>
        </div>
      </div>
    </div>
  );
}

function DynamicIslandMorphDemo() {
  type State = 'idle' | 'timer' | 'music' | 'delivery';
  const [state, setState] = useState<State>('music');
  const dims: Record<State, { w: number; h: number; r: number }> = {
    idle: { w: 84, h: 24, r: 999 },
    timer: { w: 146, h: 32, r: 999 },
    music: { w: 184, h: 48, r: 24 },
    delivery: { w: 204, h: 52, r: 24 },
  };
  const d = dims[state];

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="bg-zinc-950 text-white shadow-xl flex items-center justify-between px-3 overflow-hidden"
        style={{
          width: d.w,
          height: d.h,
          borderRadius: d.r,
          transition:
            'width 340ms cubic-bezier(0.34, 1.32, 0.64, 1), height 340ms cubic-bezier(0.34, 1.32, 0.64, 1), border-radius 280ms ease',
        }}
      >
        {state === 'idle' && <span className="w-2.5 h-2.5 rounded-full bg-zinc-800 ml-auto" />}
        {state === 'timer' && (
          <div className="w-full flex items-center justify-between text-[11px] font-medium demo-fade-in">
            <span className="text-amber-400">Timer</span>
            <span className="tabular-nums">04:12</span>
          </div>
        )}
        {state === 'music' && (
          <div className="w-full flex items-center gap-2.5 demo-fade-in">
            <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shrink-0">
              <Music className="w-3.5 h-3.5" />
            </span>
            <div className="min-w-0 leading-tight">
              <div className="text-[11px] font-semibold truncate">Midnight City</div>
              <div className="text-[9.5px] text-zinc-400 truncate">Playing</div>
            </div>
          </div>
        )}
        {state === 'delivery' && (
          <div className="w-full flex items-center justify-between gap-2 demo-fade-in">
            <span className="flex items-center gap-2 text-[11px] font-medium">
              <Truck className="w-4 h-4 text-emerald-400" />
              Courier nearby
            </span>
            <span className="text-[10.5px] tabular-nums text-emerald-400 font-semibold">3 min</span>
          </div>
        )}
      </div>

      <div className="flex gap-1">
        {(['idle', 'timer', 'music', 'delivery'] as State[]).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setState(s)}
            className={`px-2 py-0.5 rounded-full text-[10.5px] font-medium capitalize cursor-pointer ${
              state === s
                ? 'bg-[var(--ink)] text-[var(--bg)]'
                : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

function SwipeRowActionsDemo() {
  const [x, setX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [archived, setArchived] = useState(false);
  const startX = useRef(0);
  const baseX = useRef(0);

  if (archived) {
    return (
      <div className="w-56 h-12 px-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex items-center justify-between text-xs demo-fade-in">
        <span className="text-[var(--ink-muted)]">Message archived</span>
        <button
          type="button"
          onClick={() => { setArchived(false); setX(0); }}
          className="text-[var(--accent-text)] font-medium cursor-pointer"
        >
          Undo
        </button>
      </div>
    );
  }

  return (
    <div className="relative w-56 h-12 rounded-xl overflow-hidden shadow-[0_0_0_1px_var(--ring)] bg-zinc-200 dark:bg-zinc-900">
      <div className="absolute inset-y-0 right-0 flex">
        <button
          type="button"
          aria-label="Archive message"
          onClick={() => setArchived(true)}
          className="w-12 h-full bg-blue-600 text-white flex items-center justify-center cursor-pointer"
        >
          <Archive className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          aria-label="Delete message"
          onClick={() => setArchived(true)}
          className="w-12 h-full bg-red-600 text-white flex items-center justify-center cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
      <div
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
          startX.current = e.clientX;
          baseX.current = x;
        }}
        onPointerMove={(e) => {
          if (!dragging) return;
          const next = Math.min(0, Math.max(-124, baseX.current + (e.clientX - startX.current)));
          setX(next);
        }}
        onPointerUp={() => {
          setDragging(false);
          if (x < -112) setArchived(true);
          else if (x < -46) setX(-96);
          else setX(0);
        }}
        style={{
          transform: `translateX(${x}px)`,
          transition: dragging ? 'none' : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="relative z-10 w-full h-full px-3.5 bg-[var(--surface)] rounded-l-xl flex items-center justify-between cursor-grab active:cursor-grabbing select-none touch-none"
      >
        <div className="min-w-0">
          <div className="text-xs font-semibold text-[var(--ink)] truncate">Design review</div>
          <div className="text-[10px] text-[var(--ink-muted)] truncate">Drag left for actions</div>
        </div>
        <span className="text-[10px] text-[var(--ink-subtle)]">←</span>
      </div>
    </div>
  );
}

function FloatingTabBarDemo() {
  const [active, setActive] = useState(0);
  const [hidden, setHidden] = useState(false);
  const lastTop = useRef(0);
  const tabs = [Home, Search, User];

  return (
    <div className="relative w-48 h-36 rounded-2xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden">
      <div
        onScroll={(e) => {
          const top = e.currentTarget.scrollTop;
          setHidden(top > lastTop.current && top > 28);
          lastTop.current = top;
        }}
        tabIndex={0}
        role="group"
        aria-label="Scrollable example"
        className="h-full overflow-y-auto demo-no-scrollbar p-2.5 pb-12 space-y-2"
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-10 rounded-lg bg-[var(--surface-subtle)] px-2.5 flex items-center text-[11px] text-[var(--ink-muted)]">
            {i === 0 ? 'Scroll down to hide bar' : `Feed item ${i + 1}`}
          </div>
        ))}
      </div>
      <div
        className="absolute bottom-2 left-1/2 flex p-1 rounded-full bg-zinc-900/92 dark:bg-zinc-100/92 text-white dark:text-zinc-900 shadow-lg backdrop-blur-md transition-[opacity,transform] duration-240 ease-out"
        style={{
          transform: hidden ? 'translate(-50%, 140%)' : 'translate(-50%, 0)',
          opacity: hidden ? 0 : 1,
        }}
      >
        {tabs.map((Icon, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Tab ${i + 1}`}
            onClick={() => setActive(i)}
            className={`w-8 h-7 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              active === i ? 'bg-white/22 dark:bg-black/15' : 'opacity-65 hover:opacity-100'
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
          </button>
        ))}
      </div>
    </div>
  );
}

function BottomSheetDetentsDemo() {
  const detents = [
    { id: 'peek', label: 'Peek', h: 32 },
    { id: 'half', label: 'Half', h: 66 },
    { id: 'full', label: 'Full', h: 108 },
  ];
  const [idx, setIdx] = useState(1);

  return (
    <div className="relative w-48 h-36 rounded-2xl bg-zinc-200/70 dark:bg-zinc-900 shadow-[inset_0_0_0_1px_var(--ring-strong)] overflow-hidden">
      <div className="p-2 flex justify-center gap-1">
        {detents.map((d, i) => (
          <button
            key={d.id}
            type="button"
            onClick={() => setIdx(i)}
            className={`px-2 py-0.5 rounded-full text-[10px] font-medium cursor-pointer ${
              idx === i ? 'bg-[var(--ink)] text-[var(--bg)]' : 'bg-[var(--surface)]/80 text-[var(--ink-muted)]'
            }`}
          >
            {d.label}
          </button>
        ))}
      </div>
      <div
        className="absolute inset-x-0 bottom-0 rounded-t-2xl bg-[var(--surface)] shadow-xl flex flex-col items-center pt-1.5 px-3 transition-[height] duration-260 ease-out"
        style={{ height: detents[idx].h }}
      >
        <span className="w-8 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700 shrink-0" />
        {idx >= 1 && (
          <div className="mt-2 w-full text-[11px] font-medium text-[var(--ink)] text-center demo-fade-in">
            Snap detent: {detents[idx].label}
          </div>
        )}
        {idx === 2 && (
          <div className="mt-2 w-full h-9 rounded-lg bg-[var(--surface-subtle)] flex items-center justify-center text-[10px] text-[var(--ink-muted)] demo-fade-in">
            Full scrollable content
          </div>
        )}
      </div>
    </div>
  );
}

function LongPressContextPeekDemo() {
  const [peeking, setPeeking] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (timerRef.current !== null) clearTimeout(timerRef.current);
  }, []);

  const down = () => {
    timerRef.current = window.setTimeout(() => setPeeking(true), 280);
  };
  const cancel = () => {
    if (timerRef.current !== null) clearTimeout(timerRef.current);
  };

  return (
    <div className="relative w-56 h-36 flex items-center justify-center">
      {peeking && (
        <div
          onClick={() => setPeeking(false)}
          className="absolute inset-0 bg-black/25 backdrop-blur-[2px] rounded-lg z-10 cursor-pointer"
        />
      )}
      <div className="relative z-20 flex flex-col items-center gap-1.5">
        <button
          type="button"
          onPointerDown={down}
          onPointerUp={cancel}
          onPointerLeave={cancel}
          onClick={() => setPeeking((p) => !p)}
          className={`w-28 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-[11px] font-medium shadow-md flex items-end p-2 transition-transform duration-200 ease-out cursor-pointer ${
            peeking ? 'scale-105 shadow-2xl' : 'scale-100'
          }`}
        >
          Hold or tap
        </button>
        {peeking && (
          <div className="w-28 rounded-lg bg-[var(--surface)] shadow-xl p-1 text-[10.5px] space-y-0.5 demo-fade-in">
            <button type="button" onClick={() => setPeeking(false)} className="w-full text-left px-2 py-1 rounded hover:bg-[var(--surface-subtle)] text-[var(--ink)] cursor-pointer">
              Copy
            </button>
            <button type="button" onClick={() => setPeeking(false)} className="w-full text-left px-2 py-1 rounded hover:bg-[var(--surface-subtle)] text-[var(--ink)] cursor-pointer">
              Share
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function ThumbZoneErgonomicsDemo() {
  const [good, setGood] = useState(true);
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-40 h-28 rounded-2xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden p-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -right-8 w-36 h-32 rounded-full"
          style={{
            background: good
              ? 'radial-gradient(circle, rgba(22,163,74,0.22), transparent 68%)'
              : 'radial-gradient(circle, rgba(220,38,38,0.16), transparent 68%)',
          }}
        />
        <button
          type="button"
          className={`absolute px-2.5 py-1 rounded-lg text-[10px] font-semibold transition-[background-color] duration-260 ease-out ${
            good
              ? 'bottom-2.5 inset-x-3 bg-emerald-700 text-white'
              : 'top-2.5 left-2.5 bg-red-600 text-white'
          }`}
        >
          Continue
        </button>
      </div>
      <button
        type="button"
        onClick={() => setGood((g) => !g)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        {good ? 'Good: thumb arc' : 'Poor: top-left stretch'}
      </button>
    </div>
  );
}

function MaterialRippleFeedbackDemo() {
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const idRef = useRef(0);

  const spawn = (e: React.PointerEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const id = ++idRef.current;
    setRipples((prev) => [...prev.slice(-3), { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((item) => item.id !== id));
    }, 520);
  };

  return (
    <button
      type="button"
      onPointerDown={spawn}
      className="relative w-52 h-20 rounded-2xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden text-xs font-medium text-[var(--ink)] cursor-pointer select-none"
    >
      <span className="relative z-10">Tap anywhere on surface</span>
      {ripples.map((rp) => (
        <span
          key={rp.id}
          aria-hidden="true"
          className="demo-ripple pointer-events-none absolute w-14 h-14 rounded-full bg-[var(--accent)]/40"
          style={{ left: rp.x, top: rp.y }}
        />
      ))}
    </button>
  );
}

function FabSpeedDialDemo() {
  const [open, setOpen] = useState(false);
  const items = [
    { label: 'Photo', Icon: ImageIcon },
    { label: 'Note', Icon: FileText },
  ];

  return (
    <div className="relative w-44 h-36 flex flex-col items-end justify-end p-3">
      <div className="flex flex-col items-end gap-2 mb-2">
        {items.map(({ label, Icon }, i) => (
          <div
            key={label}
            className="flex items-center gap-2 transition-[opacity,transform] duration-200 ease-out"
            style={{
              opacity: open ? 1 : 0,
              transform: open ? 'translateY(0) scale(1)' : 'translateY(10px) scale(0.85)',
              transitionDelay: open ? `${i * 45}ms` : '0ms',
              pointerEvents: open ? 'auto' : 'none',
            }}
          >
            <span className="px-2 py-0.5 rounded-md bg-[var(--surface)] shadow text-[10px] font-medium text-[var(--ink)]">
              {label}
            </span>
            <button
              type="button"
              aria-label={label}
              onClick={() => setOpen(false)}
              className="w-8 h-8 rounded-full bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex items-center justify-center text-[var(--ink)] cursor-pointer"
            >
              <Icon className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        aria-label="Toggle quick create menu"
        onClick={() => setOpen((o) => !o)}
        className="w-10 h-10 rounded-2xl bg-[var(--accent)] text-[var(--on-accent)] shadow-lg flex items-center justify-center active:scale-95 transition cursor-pointer"
      >
        <Plus
          className="w-5 h-5 transition-transform duration-200 ease-out"
          style={{ transform: open ? 'rotate(45deg)' : 'rotate(0deg)' }}
        />
      </button>
    </div>
  );
}

function DoubleTapZoomMediaDemo() {
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });

  const handleDouble = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    });
    setZoomed((z) => !z);
  };

  return (
    <div
      onDoubleClick={handleDouble}
      className="relative w-52 h-28 rounded-xl overflow-hidden shadow-[0_0_0_1px_var(--ring-strong)] cursor-zoom-in select-none"
    >
      <div
        className="w-full h-full transition-transform duration-280 ease-out relative"
        style={{
          transformOrigin: `${origin.x}% ${origin.y}%`,
          transform: zoomed ? 'scale(2)' : 'scale(1)',
          background: 'linear-gradient(135deg, #0f172a 0%, #2563eb 50%, #f59e0b 100%)',
        }}
      >
        <div className="absolute top-3 left-4 w-5 h-5 rounded-full bg-amber-200/90" />
        <div className="absolute bottom-3 right-4 text-[10px] font-medium text-white">
          {zoomed ? '2× zoomed' : 'Double-click spot'}
        </div>
      </div>
    </div>
  );
}

function HapticTickWheelPickerDemo() {
  const options = ['5 min', '10 min', '15 min', '20 min', '30 min', '45 min', '60 min'];
  const [selected, setSelected] = useState(2);
  const [soundOn, setSoundOn] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);
  const lastIdxRef = useRef(2);

  const toggleSound = () => {
    setSoundOn((prev) => {
      const next = !prev;
      if (next) {
        playUiSound('detent-dial-tick', { volume: 0.35 });
      }
      return next;
    });
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-40 h-28 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2 top-1/2 -translate-y-1/2 h-8 rounded-lg bg-[var(--accent-soft)]"
        />
        <div
          ref={listRef}
          onScroll={(e) => {
            const idx = Math.max(0, Math.min(options.length - 1, Math.round(e.currentTarget.scrollTop / 32)));
            if (idx !== lastIdxRef.current) {
              lastIdxRef.current = idx;
              setSelected(idx);
              if (soundOn) {
                playUiSound('detent-dial-tick', { volume: 0.4, pitchJitter: true });
              }
            }
          }}
          className="h-full overflow-y-auto demo-no-scrollbar snap-y snap-mandatory py-10 demo-fade-mask-y"
        >
          {options.map((opt, i) => (
            <button
              key={opt}
              type="button"
              onClick={() => listRef.current?.scrollTo({ top: i * 32, behavior: 'smooth' })}
              className={`w-full h-8 snap-center flex items-center justify-center text-xs tabular-nums transition-[color,scale] cursor-pointer ${
                i === selected
                  ? 'font-semibold text-[var(--accent-text)] scale-105'
                  : 'text-[var(--ink-muted)] scale-95 hover:text-[var(--ink)]'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
      <button
        type="button"
        aria-pressed={soundOn}
        onClick={toggleSound}
        className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium inline-flex items-center gap-1 transition cursor-pointer ${
          soundOn
            ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
            : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)] hover:text-[var(--ink)]'
        }`}
      >
        {soundOn ? <Volume2 className="w-3 h-3" /> : <VolumeX className="w-3 h-3" />}
        <span>{soundOn ? 'Tick sound: ON' : 'Tick sound: OFF'}</span>
      </button>
    </div>
  );
}

function BiometricAuthSheetDemo() {
  const [state, setState] = useState<'idle' | 'scanning' | 'verified'>('idle');

  const trigger = () => {
    if (state === 'scanning') return;
    if (state === 'verified') {
      setState('idle');
      return;
    }
    setState('scanning');
    window.setTimeout(() => setState('verified'), 750);
  };

  return (
    <button
      type="button"
      onClick={trigger}
      className="w-48 p-3.5 rounded-2xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex flex-col items-center gap-2 cursor-pointer"
    >
      <div
        className={`relative w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-240 ${
          state === 'verified'
            ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
            : 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
        }`}
      >
        {state === 'scanning' && (
          <span className="absolute inset-0 rounded-full border-2 border-[var(--accent)] animate-ping opacity-40" />
        )}
        {state === 'verified' ? (
          <Check className="w-6 h-6 demo-fade-in" />
        ) : (
          <Fingerprint className="w-6 h-6" />
        )}
      </div>
      <span className="text-xs font-medium text-[var(--ink)]">
        {state === 'idle' ? 'Verify with Passkey' : state === 'scanning' ? 'Scanning...' : 'Verified · Reset'}
      </span>
    </button>
  );
}

function MobileSnackbarVsBannerDemo() {
  const [mode, setMode] = useState<'snackbar' | 'banner'>('snackbar');
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-48 h-28 rounded-2xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden p-2">
        {mode === 'banner' && (
          <div className="px-2.5 py-1.5 rounded-xl bg-zinc-900 text-white text-[10.5px] flex items-center gap-1.5 shadow-md demo-fade-in">
            <Sparkles className="w-3 h-3 text-blue-400" />
            <span>New message from Sam</span>
          </div>
        )}
        {mode === 'snackbar' && (
          <div className="absolute bottom-2 inset-x-2 px-2.5 py-1.5 rounded-xl bg-zinc-900 text-white text-[10.5px] flex items-center justify-between shadow-md demo-fade-in">
            <span>Link copied</span>
            <span className="text-blue-300 font-semibold">Undo</span>
          </div>
        )}
      </div>
      <div className="flex gap-1.5 text-[11px]">
        <button
          type="button"
          onClick={() => setMode('snackbar')}
          className={`px-2.5 py-0.5 rounded-full cursor-pointer ${mode === 'snackbar' ? 'bg-[var(--ink)] text-[var(--bg)]' : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'}`}
        >
          Snackbar
        </button>
        <button
          type="button"
          onClick={() => setMode('banner')}
          className={`px-2.5 py-0.5 rounded-full cursor-pointer ${mode === 'banner' ? 'bg-[var(--ink)] text-[var(--bg)]' : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'}`}
        >
          Top banner
        </button>
      </div>
    </div>
  );
}

function LiquidGlassControlLayerDemo() {
  const [opaque, setOpaque] = useState(false);
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-52 h-28 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-500/25 via-zinc-200 to-amber-500/25 dark:from-blue-900/50 dark:via-zinc-900 dark:to-indigo-900/40 p-2.5">
        <div className="rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] px-2.5 py-2 text-[10.5px] font-medium text-[var(--ink)]">
          Solid content card
        </div>
        <div
          className={`absolute bottom-2 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full flex items-center gap-2 transition ${
            opaque
              ? 'bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)]'
              : 'bg-white/60 dark:bg-zinc-900/55 backdrop-blur-lg shadow-[0_0_0_1px_rgba(255,255,255,0.5),0_6px_16px_-6px_rgba(0,0,0,0.22)]'
          }`}
        >
          <Home className="w-3.5 h-3.5 text-[var(--accent-text)]" />
          <Search className="w-3.5 h-3.5 text-[var(--ink)]" />
          <User className="w-3.5 h-3.5 text-[var(--ink)]" />
        </div>
      </div>
      <button
        type="button"
        onClick={() => setOpaque((o) => !o)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        {opaque ? 'Solid fallback ON' : 'Simulate Reduce Transparency'}
      </button>
    </div>
  );
}

function AdaptiveNavBreakpointsDemo() {
  const [cls, setCls] = useState<'compact' | 'medium' | 'expanded'>('medium');
  return (
    <div className="w-56 flex flex-col items-center gap-2">
      <div className="w-full h-20 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden flex flex-col">
        <div className="flex-1 flex min-h-0">
          {cls === 'medium' && (
            <div className="w-7 bg-[var(--surface-subtle)] border-r border-[var(--ring)] flex flex-col items-center justify-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
              <span className="w-2 h-2 rounded-full bg-zinc-400/60" />
            </div>
          )}
          {cls === 'expanded' && (
            <div className="w-16 bg-[var(--surface-subtle)] border-r border-[var(--ring)] p-1.5 space-y-1 text-[9px]">
              <div className="px-1 rounded bg-[var(--accent-soft)] text-[var(--accent-text)] font-medium">Home</div>
              <div className="px-1 text-[var(--ink-subtle)]">Search</div>
            </div>
          )}
          <div className="flex-1 flex items-center justify-center text-[10.5px] font-medium text-[var(--ink)]">
            {cls === 'compact' ? 'Bottom bar' : cls === 'medium' ? 'Nav rail' : 'Side drawer'}
          </div>
        </div>
        {cls === 'compact' && (
          <div className="h-5 bg-[var(--surface-subtle)] border-t border-[var(--ring)] flex items-center justify-around">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
            <span className="w-2 h-2 rounded-full bg-zinc-400/60" />
            <span className="w-2 h-2 rounded-full bg-zinc-400/60" />
          </div>
        )}
      </div>
      <div className="flex gap-1 text-[10px]">
        {(['compact', 'medium', 'expanded'] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setCls(k)}
            className={`px-2 py-0.5 rounded-full capitalize cursor-pointer ${
              cls === k ? 'bg-[var(--ink)] text-[var(--bg)]' : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'
            }`}
          >
            {k}
          </button>
        ))}
      </div>
    </div>
  );
}

function AppleLargeTitleCollapseDemo() {
  const [p, setP] = useState(0);
  return (
    <div className="w-44 flex flex-col items-center gap-1.5" data-scroll-isolated="true">
      <div
        onScroll={(e) => {
          const t = e.currentTarget.scrollTop;
          setP(Math.min(1, Math.max(0, t / 44)));
        }}
        tabIndex={0}
        role="group"
        aria-label="Scrollable example"
        className="relative w-full h-28 rounded-2xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-y-auto demo-no-scrollbar overscroll-contain"
      >
        <div
          className="sticky top-0 z-10 h-7 px-3 flex items-center justify-center backdrop-blur-md bg-[var(--surface)]/88 transition-[border-color] duration-150"
          style={{ borderBottom: `1px solid rgba(128,128,128,${p * 0.2})` }}
        >
          <span
            className="text-[11px] font-semibold text-[var(--ink)]"
            style={{ opacity: p }}
          >
            Inbox
          </span>
        </div>
        <div className="px-3 pb-4 space-y-2">
          <div
            className="text-[22px] font-bold tracking-[-0.03em] text-[var(--ink)] leading-none pt-1"
            style={{ opacity: 1 - p, transform: `scale(${1 - p * 0.14})`, transformOrigin: 'left top' }}
          >
            Inbox
          </div>
          {['Design review', 'Release checklist', 'Sound assets', 'Color audit', 'HIG notes'].map((r) => (
            <div key={r} className="py-1.5 border-t border-[var(--ring)] text-[10.5px] text-[var(--ink-muted)]">
              {r}
            </div>
          ))}
        </div>
      </div>
      <span className="text-[10px] text-[var(--ink-subtle)]">Scroll list up</span>
    </div>
  );
}

export const MOBILE_PATTERN_DEMOS = {
  'ios-rubber-band-overscroll': IosRubberBandOverscrollDemo,
  'pull-to-refresh-spring': PullToRefreshSpringDemo,
  'dynamic-island-morph': DynamicIslandMorphDemo,
  'swipe-row-actions': SwipeRowActionsDemo,
  'floating-tab-bar': FloatingTabBarDemo,
  'bottom-sheet-detents': BottomSheetDetentsDemo,
  'long-press-context-peek': LongPressContextPeekDemo,
  'thumb-zone-ergonomics': ThumbZoneErgonomicsDemo,
  'material-ripple-feedback': MaterialRippleFeedbackDemo,
  'fab-speed-dial': FabSpeedDialDemo,
  'double-tap-zoom-media': DoubleTapZoomMediaDemo,
  'haptic-tick-wheel-picker': HapticTickWheelPickerDemo,
  'biometric-auth-sheet': BiometricAuthSheetDemo,
  'mobile-snackbar-vs-banner': MobileSnackbarVsBannerDemo,
  'liquid-glass-control-layer': LiquidGlassControlLayerDemo,
  'adaptive-nav-breakpoints': AdaptiveNavBreakpointsDemo,
  'apple-large-title-collapse': AppleLargeTitleCollapseDemo,
};
