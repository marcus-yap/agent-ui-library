import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUp, ChevronLeft, GripVertical, Pause, Play, RotateCcw, ShoppingBag } from 'lucide-react';
import { GravityDissolveDemo } from './canvas/GravityDissolveDemo';
import { StripeMeshCanvasDemo } from './canvas/StripeMeshCanvasDemo';
import { SpringCurvesCanvasDemo } from './canvas/SpringCurvesCanvasDemo';
import { DemoModeToggle } from './DemoModeToggle';

function ArcPathsDemo() {
  const [count, setCount] = useState(0);
  const [flying, setFlying] = useState(false);
  const [curved, setCurved] = useState(true);
  const [target, setTarget] = useState<'cart' | 'dock'>('cart');
  const timerRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (timerRef.current !== null) clearTimeout(timerRef.current);
  }, []);

  const trigger = () => {
    if (flying) return;
    setFlying(true);
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setCount((c) => c + 1);
      setFlying(false);
    }, 520);
  };

  const dx = target === 'cart' ? 152 : 12;
  const dy = -82;

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="flex items-center gap-1.5">
        <DemoModeToggle
          crafted={curved}
          onChange={setCurved}
          craftedLabel="Arc"
          naiveLabel="Straight"
        />
        <div
          role="group"
          aria-label="Arc destination"
          className="inline-flex rounded-full p-0.5 bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[10px] font-medium"
        >
          {(['cart', 'dock'] as const).map((dest) => (
            <button
              key={dest}
              type="button"
              aria-pressed={target === dest}
              onClick={() => setTarget(dest)}
              className={`px-2 py-0.5 rounded-full capitalize cursor-pointer ${
                target === dest ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]' : 'text-[var(--ink-muted)]'
              }`}
            >
              {dest}
            </button>
          ))}
        </div>
      </div>

      <div className="relative w-60 h-[126px] flex flex-col justify-between p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] overflow-hidden">
        {/* Dotted trajectory guide */}
        <svg
          aria-hidden="true"
          viewBox="0 0 240 126"
          className="pointer-events-none absolute inset-0 w-full h-full"
        >
          {target === 'cart' ? (
            <path
              d={curved ? 'M 32 94 Q 58 10 198 22' : 'M 32 94 L 198 22'}
              fill="none"
              stroke="var(--accent)"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
          ) : (
            <path
              d={curved ? 'M 32 94 Q 90 36 32 22' : 'M 32 94 L 32 22'}
              fill="none"
              stroke="var(--accent)"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
          )}
        </svg>

        <div className="relative z-10 flex items-center justify-between">
          <span
            className={`px-1.5 py-0.5 rounded-md text-[10px] font-medium transition ${
              target === 'dock'
                ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                : 'text-[var(--ink-muted)]'
            }`}
          >
            Dock {target === 'dock' && count > 0 ? `(${count})` : ''}
          </span>
          <span
            className={`relative inline-flex items-center gap-1 text-xs font-medium ${
              target === 'cart' ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)]'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span
              key={count}
              className={`min-w-4 h-4 px-1 rounded-full bg-[var(--accent)] text-[var(--on-accent)] text-[10px] tabular-nums flex items-center justify-center ${
                count > 0 && target === 'cart' ? 'demo-badge-pop' : ''
              }`}
            >
              {count}
            </span>
          </span>
        </div>

        {/* Flying dot split across X and Y easing wrappers for curved arc */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-6 bottom-5 z-20"
          style={{
            opacity: flying ? 1 : 0,
            transform: flying ? `translateX(${dx}px)` : 'translateX(0px)',
            transition: flying
              ? curved
                ? 'transform 520ms cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                : 'transform 520ms linear'
              : 'none',
          }}
        >
          <div
            className="w-4 h-4 rounded-md bg-gradient-to-br from-amber-400 to-blue-600 shadow-md"
            style={{
              transform: flying ? `translateY(${dy}px) scale(0.6)` : 'translateY(0px) scale(1)',
              transition: flying
                ? curved
                  ? 'transform 520ms cubic-bezier(0.18, -0.55, 0.35, 1)'
                  : 'transform 520ms linear'
                : 'none',
            }}
          />
        </div>

        <div className="relative z-10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-blue-600 shrink-0" />
            <div className="text-[11px] leading-tight">
              <div className="font-medium text-[var(--ink)]">Tea bowl</div>
              <div className="text-[var(--ink-muted)] tabular-nums">$32</div>
            </div>
          </div>
          <button
            type="button"
            onClick={trigger}
            className="px-2.5 py-1 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-[10.5px] font-medium active:scale-95 transition cursor-pointer"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

function StaggeredFadeInDemo() {
  const [shown, setShown] = useState(true);
  const [mode, setMode] = useState<'headline' | 'list'>('headline');
  const words = 'Small motion details make software feel calm and direct'.split(' ');
  const items = ['Copy', 'Share', 'Save', 'Edit'];

  const replay = () => {
    setShown(false);
    window.setTimeout(() => setShown(true), 120);
  };

  return (
    <div className="w-60 flex flex-col items-center gap-3 text-center">
      <div className="inline-flex rounded-full p-0.5 bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[10.5px] font-medium">
        <button
          type="button"
          onClick={() => { setMode('headline'); replay(); }}
          className={`px-2.5 py-0.5 rounded-full cursor-pointer ${mode === 'headline' ? 'bg-[var(--ink)] text-[var(--bg)]' : 'text-[var(--ink-muted)]'}`}
        >
          Headline
        </button>
        <button
          type="button"
          onClick={() => { setMode('list'); replay(); }}
          className={`px-2.5 py-0.5 rounded-full cursor-pointer ${mode === 'list' ? 'bg-[var(--ink)] text-[var(--bg)]' : 'text-[var(--ink-muted)]'}`}
        >
          List
        </button>
      </div>
      {mode === 'headline' ? (
        <p className="text-sm font-medium leading-snug text-[var(--ink)] min-h-[38px]">
          {words.map((word, i) => (
            <span
              key={`${word}-${i}`}
              className="inline-block mr-1"
              style={{
                opacity: shown ? 1 : 0,
                transform: shown ? 'translateY(0)' : 'translateY(6px)',
                filter: shown ? 'blur(0px)' : 'blur(4px)',
                transition: shown
                  ? `opacity 320ms ease-out ${Math.min(i * 45, 300)}ms, transform 320ms cubic-bezier(0.22,1,0.36,1) ${Math.min(i * 45, 300)}ms, filter 320ms ease-out ${Math.min(i * 45, 300)}ms`
                  : 'none',
              }}
            >
              {word}
            </span>
          ))}
        </p>
      ) : (
        <div className="flex gap-2 min-h-[38px] items-center">
          {items.map((item, i) => (
            <div
              key={item}
              className="px-2.5 py-1.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-xs font-medium text-[var(--ink)]"
              style={{
                opacity: shown ? 1 : 0,
                transform: shown ? 'translateY(0) scale(1)' : 'translateY(10px) scale(0.9)',
                transition: shown
                  ? `opacity 220ms ease-out ${Math.min(i * 45, 300)}ms, transform 240ms cubic-bezier(0.22, 1, 0.36, 1) ${Math.min(i * 45, 300)}ms`
                  : 'none',
              }}
            >
              {item}
            </div>
          ))}
        </div>
      )}
      <button
        type="button"
        onClick={replay}
        className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink)] active:scale-95 transition cursor-pointer"
      >
        Replay stagger
      </button>
    </div>
  );
}

function GenieEffectDemo() {
  const [minimized, setMinimized] = useState(false);
  return (
    <div className="relative w-60 h-36">
      <div
        className="w-52 h-24 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong),0_10px_24px_-12px_rgba(0,0,0,0.22)] p-3 flex flex-col justify-between"
        style={{
          transformOrigin: 'bottom right',
          transform: minimized
            ? 'translate(26px, 32px) scale(0.12) skewX(-18deg)'
            : 'translate(0, 0) scale(1) skewX(0deg)',
          opacity: minimized ? 0 : 1,
          transition: 'transform 320ms cubic-bezier(0.4, 0, 0.2, 1), opacity 240ms ease',
          pointerEvents: minimized ? 'none' : 'auto',
        }}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[var(--ink)]">Quick note</span>
          <button
            type="button"
            onClick={() => setMinimized(true)}
            className="text-[11px] font-medium text-[var(--accent-text)] hover:underline cursor-pointer"
          >
            Minimize
          </button>
        </div>
        <p className="text-[11px] text-[var(--ink-muted)]">Pulls straight into the dock corner.</p>
      </div>

      <button
        type="button"
        onClick={() => setMinimized(false)}
        aria-label="Restore note from dock"
        className={`absolute right-0 bottom-0 px-2.5 h-8 rounded-lg text-[11px] font-medium transition-[background-color,color,box-shadow,scale] cursor-pointer ${
          minimized
            ? 'bg-[var(--accent)] text-[var(--on-accent)] shadow-md scale-105'
            : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'
        }`}
      >
        Dock
      </button>
    </div>
  );
}

function PhysicsDragAndDropDemo() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [dropped, setDropped] = useState(false);
  const [crafted, setCrafted] = useState(true);
  const prevRef = useRef<{ x: number; y: number; t: number } | null>(null);
  const startRef = useRef({ x: 0, y: 0 });

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    setDropped(false);
    startRef.current = { x: e.clientX - pos.x, y: e.clientY - pos.y };
    prevRef.current = { x: e.clientX, y: e.clientY, t: performance.now() };
  };

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !prevRef.current) return;
    const now = performance.now();
    const dt = Math.max(8, now - prevRef.current.t);
    const vx = (e.clientX - prevRef.current.x) / dt;
    const nextX = Math.max(-24, Math.min(130, e.clientX - startRef.current.x));
    const nextY = Math.max(-24, Math.min(24, e.clientY - startRef.current.y));
    setPos({ x: nextX, y: nextY });
    setTilt(crafted ? Math.max(-15, Math.min(15, vx * 14)) : 0);
    prevRef.current = { x: e.clientX, y: e.clientY, t: now };
  };

  const onUp = () => {
    setDragging(false);
    setTilt(0);
    if (pos.x > 68) {
      setDropped(true);
      setPos({ x: 112, y: 0 });
    } else {
      setPos({ x: 0, y: 0 });
    }
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <DemoModeToggle
        crafted={crafted}
        onChange={(v) => {
          setCrafted(v);
          setTilt(0);
        }}
        craftedLabel="Physics"
        naiveLabel="Flat"
      />
      <div className="relative w-60 h-24 flex items-center justify-between px-3">
        <div
          className={`absolute right-3 w-24 h-20 rounded-xl border-2 border-dashed flex items-center justify-center text-[10px] font-medium transition-colors ${
            dragging && pos.x > 68
              ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-text)]'
              : 'border-zinc-300 dark:border-zinc-700 text-[var(--ink-subtle)]'
          }`}
        >
          {dropped ? '' : 'Drop here'}
        </div>

        <div
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          style={{
            transform: `translate3d(${pos.x}px, ${pos.y}px, 0) rotate(${crafted ? tilt : 0}deg) scale(${crafted && dragging ? 1.05 : 1})`,
            transition: dragging
              ? 'none'
              : crafted
                ? 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)'
                : 'transform 140ms linear',
          }}
          className="relative z-10 w-24 h-20 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-2.5 flex flex-col justify-between shadow-lg cursor-grab active:cursor-grabbing select-none touch-none"
        >
          <div className="flex items-center justify-between text-[10px] opacity-85">
            <span>Drag me</span>
            {crafted && dragging && (
              <span className="font-mono tabular-nums">{tilt.toFixed(0)}°</span>
            )}
          </div>
          <span className="text-xs font-semibold">Photo.jpg</span>
        </div>
      </div>
    </div>
  );
}

function GapOpeningReorderDemo() {
  const [items, setItems] = useState(['Design review', 'Ship tokens', 'Run audit']);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [overIdx, setOverIdx] = useState<number | null>(null);
  const [dragY, setDragY] = useState(0);
  const [crafted, setCrafted] = useState(true);
  const startYRef = useRef(0);
  const rowH = 34;

  const getVisualShift = (i: number) => {
    if (!crafted || dragIdx === null || overIdx === null || i === dragIdx) return 0;
    if (dragIdx < overIdx && i > dragIdx && i <= overIdx) return -rowH;
    if (dragIdx > overIdx && i >= overIdx && i < dragIdx) return rowH;
    return 0;
  };

  const startDrag = (e: React.PointerEvent<HTMLDivElement>, idx: number) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragIdx(idx);
    setOverIdx(idx);
    setDragY(0);
    startYRef.current = e.clientY;
  };

  const moveDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragIdx === null) return;
    const dy = e.clientY - startYRef.current;
    setDragY(dy);
    const nextOver = Math.max(0, Math.min(items.length - 1, dragIdx + Math.round(dy / rowH)));
    setOverIdx(nextOver);
  };

  const endDrag = () => {
    if (dragIdx !== null && overIdx !== null && dragIdx !== overIdx) {
      setItems((prev) => {
        const next = [...prev];
        const [moved] = next.splice(dragIdx, 1);
        next.splice(overIdx, 0, moved);
        return next;
      });
    }
    setDragIdx(null);
    setOverIdx(null);
    setDragY(0);
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <DemoModeToggle
        crafted={crafted}
        onChange={setCrafted}
        craftedLabel="Gap slide"
        naiveLabel="Instant"
      />
      <div className="relative w-52" style={{ height: items.length * rowH }}>
        {items.map((label, i) => {
          const isDragging = dragIdx === i;
          const shift = isDragging ? dragY : getVisualShift(i);
          return (
            <div
              key={label}
              onPointerDown={(e) => startDrag(e, i)}
              onPointerMove={moveDrag}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              style={{
                top: i * rowH,
                height: rowH - 6,
                transform: `translateY(${shift}px) scale(${crafted && isDragging ? 1.03 : 1})`,
                transition: isDragging || !crafted ? 'none' : 'transform 190ms cubic-bezier(0.22, 1, 0.36, 1)',
                zIndex: isDragging ? 20 : 1,
              }}
              className={`absolute left-0 right-0 px-2.5 rounded-lg bg-[var(--surface)] flex items-center gap-2 text-xs font-medium text-[var(--ink)] select-none touch-none cursor-grab active:cursor-grabbing ${
                isDragging
                  ? 'shadow-[0_0_0_1px_var(--accent),0_10px_22px_-10px_rgba(0,0,0,0.3)]'
                  : 'shadow-[0_0_0_1px_var(--ring)]'
              }`}
            >
              <GripVertical className="w-3.5 h-3.5 text-[var(--ink-subtle)]" />
              <span>{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function BendingPhotoZoomDemo() {
  const [zoomed, setZoomed] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setZoomed((z) => !z)}
      aria-pressed={zoomed}
      className="cursor-pointer"
    >
      <div
        className="w-36 h-24 rounded-xl overflow-hidden shadow-lg transition-transform duration-350"
        style={{
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          transform: zoomed
            ? 'perspective(650px) rotateX(0deg) scale(1.24)'
            : 'perspective(650px) rotateX(10deg) scale(1)',
          background: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 45%, #312e81 100%)',
        }}
      >
        <div className="w-full h-full flex items-end p-2.5 text-white text-[11px] font-medium">
          {zoomed ? 'Tap to shrink' : 'Tap to zoom'}
        </div>
      </div>
    </button>
  );
}

function BlurredPageSlideDemo() {
  const [page, setPage] = useState<0 | 1>(0);
  const [transitioning, setTransitioning] = useState(false);

  const flip = (next: 0 | 1) => {
    if (next === page) return;
    setTransitioning(true);
    setPage(next);
    window.setTimeout(() => setTransitioning(false), 260);
  };

  return (
    <div className="w-56 flex flex-col gap-2">
      <div className="relative h-24 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] overflow-hidden">
        <div
          className="absolute inset-0 p-3 flex flex-col justify-between transition-[transform,filter,opacity] duration-260 ease-out"
          style={{
            transform: `translateX(${page === 0 ? 0 : -100}%)`,
            filter: transitioning ? 'blur(4px)' : 'blur(0px)',
            opacity: page === 0 ? 1 : 0.4,
          }}
        >
          <span className="text-xs font-semibold text-[var(--ink)]">Overview</span>
          <button type="button" onClick={() => flip(1)} className="self-start text-[11px] font-medium text-[var(--accent-text)] cursor-pointer">
            Open settings →
          </button>
        </div>
        <div
          className="absolute inset-0 p-3 flex flex-col justify-between transition-[transform,filter,opacity] duration-260 ease-out"
          style={{
            transform: `translateX(${page === 1 ? 0 : 100}%)`,
            filter: transitioning ? 'blur(4px)' : 'blur(0px)',
            opacity: page === 1 ? 1 : 0.4,
          }}
        >
          <span className="text-xs font-semibold text-[var(--ink)]">Settings</span>
          <button type="button" onClick={() => flip(0)} className="self-start text-[11px] font-medium text-[var(--accent-text)] cursor-pointer">
            ← Back to overview
          </button>
        </div>
      </div>
    </div>
  );
}

function EaseOutResizeDemo() {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="flex flex-col items-center gap-2.5">
      <div
        className="rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] p-3 overflow-hidden transition-[width,height] duration-360"
        style={{
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          width: expanded ? 228 : 132,
          height: expanded ? 82 : 44,
        }}
      >
        <div className="text-xs font-semibold text-[var(--ink)] whitespace-nowrap">
          {expanded ? 'Expanded panel' : 'Compact'}
        </div>
        <p
          className={`text-[11px] text-[var(--ink-muted)] mt-1 transition-opacity duration-200 ${
            expanded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          Starts fast and settles gently.
        </p>
      </div>
      <button
        type="button"
        onClick={() => setExpanded((e) => !e)}
        className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--ink)] text-[var(--bg)] active:scale-95 transition cursor-pointer"
      >
        Animate
      </button>
    </div>
  );
}

function ViewTransitionsDemo() {
  const [expanded, setExpanded] = useState(false);

  const toggle = () => {
    const doc = document as Document & { startViewTransition?: (cb: () => void) => void };
    if (typeof doc.startViewTransition === 'function') {
      doc.startViewTransition(() => setExpanded((e) => !e));
    } else {
      setExpanded((e) => !e);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="w-56 p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-left cursor-pointer"
    >
      <div className={`flex ${expanded ? 'flex-col gap-2' : 'items-center gap-3'}`}>
        <div
          className={`rounded-lg bg-gradient-to-br from-blue-500 to-teal-500 shrink-0 transition-[width,height] duration-260 ease-out ${
            expanded ? 'w-full h-16' : 'w-11 h-11'
          }`}
        />
        <div className="min-w-0">
          <div className="text-xs font-semibold text-[var(--ink)]">Coastal Trail</div>
          <div className="text-[11px] text-[var(--ink-muted)]">
            {expanded ? 'Click to collapse back to row' : 'Click to morph to detail'}
          </div>
        </div>
      </div>
    </button>
  );
}

function SwipeToDismissSheetsDemo() {
  const [open, setOpen] = useState(true);
  const [dy, setDy] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startY = useRef(0);

  return (
    <div className="relative w-48 h-36 rounded-2xl bg-zinc-200/70 dark:bg-zinc-900 shadow-[inset_0_0_0_1px_var(--ring-strong)] overflow-hidden flex items-center justify-center">
      {!open ? (
        <button
          type="button"
          onClick={() => {
            setOpen(true);
            setDy(0);
          }}
          className="px-3 py-1 rounded-full bg-[var(--surface)] shadow text-xs font-medium text-[var(--ink)] cursor-pointer"
        >
          Reopen sheet
        </button>
      ) : (
        <div
          className="absolute inset-x-0 bottom-0 h-24 rounded-t-2xl bg-[var(--surface)] shadow-xl flex flex-col items-center pt-2 px-3 select-none touch-none"
          style={{
            transform: `translateY(${dy}px)`,
            transition: dragging ? 'none' : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            setDragging(true);
            startY.current = e.clientY;
          }}
          onPointerMove={(e) => {
            if (!dragging) return;
            const d = e.clientY - startY.current;
            setDy(d > 0 ? d : d * 0.14);
          }}
          onPointerUp={() => {
            setDragging(false);
            if (dy > 44) setOpen(false);
            setDy(0);
          }}
        >
          <span className="w-8 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700 mb-2 cursor-grab" />
          <span className="text-xs font-semibold text-[var(--ink)]">Filter options</span>
          <span className="text-[10px] text-[var(--ink-muted)] mt-1">Drag handle down to dismiss</span>
        </div>
      )}
    </div>
  );
}

function InterruptibleAnimationsDemo() {
  const [slot, setSlot] = useState(0);
  const [crafted, setCrafted] = useState(true);
  const [pendingCount, setPendingCount] = useState(0);
  const queueRef = useRef<number[]>([]);
  const busyRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const slots = [0, 1, 2, 3];

  const clearQueue = () => {
    queueRef.current = [];
    busyRef.current = false;
    setPendingCount(0);
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => () => {
    if (timerRef.current !== null) clearTimeout(timerRef.current);
  }, []);

  const drainQueue = () => {
    const next = queueRef.current.shift();
    setPendingCount(queueRef.current.length);
    if (next === undefined) {
      busyRef.current = false;
      return;
    }
    busyRef.current = true;
    setSlot(next);
    timerRef.current = window.setTimeout(drainQueue, 380);
  };

  const selectSlot = (s: number) => {
    if (crafted) {
      setSlot(s);
      return;
    }
    queueRef.current.push(s);
    if (!busyRef.current) {
      drainQueue();
    } else {
      setPendingCount(queueRef.current.length);
    }
  };

  return (
    <div className="w-56 flex flex-col items-center gap-2.5">
      <DemoModeToggle
        crafted={crafted}
        onChange={(v) => {
          clearQueue();
          setCrafted(v);
        }}
        craftedLabel="Interruptible"
        naiveLabel="Queued"
      />
      <div className="w-full relative h-10 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] p-1 grid grid-cols-4">
        <span
          aria-hidden="true"
          className={`absolute top-1 bottom-1 left-1 w-[calc((100%-8px)/4)] rounded-lg transition-transform duration-360 ${
            crafted ? 'bg-[var(--accent)]' : 'bg-rose-600/90'
          }`}
          style={{
            transitionTimingFunction: crafted ? 'cubic-bezier(0.22, 1, 0.36, 1)' : 'linear',
            transform: `translateX(${slot * 100}%)`,
          }}
        />
        {slots.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => selectSlot(s)}
            className={`relative z-10 text-xs font-medium transition-colors cursor-pointer ${
              slot === s ? 'text-white' : 'text-[var(--ink-muted)]'
            }`}
          >
            {s + 1}
          </button>
        ))}
      </div>
      <span className="text-[10.5px] text-center text-[var(--ink-muted)] tabular-nums">
        {crafted
          ? 'Click rapidly — retargets mid-flight.'
          : pendingCount > 0
            ? `Queue: ${pendingCount} waiting (laggy)`
            : 'Click 1 → 4 → 2 fast to queue lag.'}
      </span>
    </div>
  );
}

function PredictiveBackDemo() {
  const [dx, setDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [popped, setPopped] = useState(false);
  const startX = useRef(0);
  const p = Math.min(1, dx / 130);

  return (
    <div className="relative w-52 h-32 rounded-2xl bg-zinc-200 dark:bg-zinc-900 overflow-hidden shadow-[0_0_0_1px_var(--ring-strong)]">
      <div
        className="absolute inset-0 p-3 flex flex-col justify-between bg-[var(--surface-subtle)]"
        style={{
          transform: `translateX(${popped ? 0 : -18 + p * 18}px)`,
          transition: dragging ? 'none' : 'transform 220ms ease-out',
        }}
      >
        <span className="text-xs font-semibold text-[var(--ink)]">Inbox</span>
        {popped ? (
          <button
            type="button"
            onClick={() => {
              setPopped(false);
              setDx(0);
            }}
            className="self-start text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
          >
            Open message
          </button>
        ) : (
          <span className="text-[10px] text-[var(--ink-muted)]">Previous screen</span>
        )}
      </div>

      {!popped && (
        <div
          className="absolute inset-0 bg-[var(--surface)] p-3 flex flex-col justify-between shadow-lg select-none touch-none cursor-grab active:cursor-grabbing"
          style={{
            transform: `translateX(${dx}px) scale(${1 - p * 0.08})`,
            borderRadius: `${p * 16}px`,
            transition: dragging ? 'none' : 'transform 220ms ease-out, border-radius 220ms ease-out',
          }}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            setDragging(true);
            startX.current = e.clientX;
          }}
          onPointerMove={(e) => {
            if (!dragging) return;
            setDx(Math.max(0, Math.min(150, e.clientX - startX.current)));
          }}
          onPointerUp={() => {
            setDragging(false);
            if (dx > 66) setPopped(true);
            setDx(0);
          }}
        >
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink)]">
            <ChevronLeft className="w-3.5 h-3.5 text-[var(--ink-subtle)]" />
            Message
          </span>
          <span className="text-[11px] text-[var(--ink-muted)]">Drag right from here →</span>
        </div>
      )}
    </div>
  );
}

function ScrollRevealDemo() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<number[]>([0]);
  const [seed, setSeed] = useState(0);
  const [variant, setVariant] = useState<'rise' | 'scale' | 'blur'>('rise');

  useEffect(() => {
    const root = scrollRef.current;
    if (!root) return;
    const nodes = root.querySelectorAll<HTMLElement>('[data-reveal-idx]');
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-reveal-idx'));
            setVisible((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
            io.unobserve(entry.target);
          }
        }
      },
      { root, threshold: 0.25 },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [seed]);

  const reset = () => {
    setVisible([0]);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    setSeed((s) => s + 1);
  };

  const getHiddenStyle = () => {
    if (variant === 'scale') {
      return { transform: 'scale(0.92)', filter: 'blur(0px)' };
    }
    if (variant === 'blur') {
      return { transform: 'translateY(6px)', filter: 'blur(6px)' };
    }
    return { transform: 'translateY(14px)', filter: 'blur(0px)' };
  };

  return (
    <div className="w-56 flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
        <div
          role="group"
          aria-label="Scroll reveal variant"
          className="inline-flex rounded-full p-0.5 bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[10px] font-medium"
        >
          {(['rise', 'scale', 'blur'] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={variant === v}
              onClick={() => {
                setVariant(v);
                reset();
              }}
              className={`px-2 py-0.5 rounded-full capitalize cursor-pointer ${
                variant === v ? 'bg-[var(--ink)] text-[var(--bg)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={reset}
          aria-label="Replay scroll reveal"
          className="p-1 rounded-full bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
        </button>
      </div>
      <div className="relative w-56 h-[118px] rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] overflow-hidden">
        <div tabIndex={0} role="group" aria-label="Scrollable example" ref={scrollRef} className="h-full overflow-y-auto demo-scroll p-2.5 space-y-2">
          {['Intro block', 'Layout rhythm', 'Typography scale', 'Motion curve'].map((label, i) => {
            const shown = visible.includes(i);
            const hidden = getHiddenStyle();
            return (
              <div
                key={`${seed}-${label}`}
                data-reveal-idx={i}
                className="h-12 rounded-lg bg-[var(--surface-subtle)] px-3 flex items-center text-xs font-medium text-[var(--ink)] transition-[opacity,transform,filter] duration-380 ease-out"
                style={{
                  opacity: shown ? 1 : 0,
                  transform: shown ? 'translateY(0) scale(1)' : hidden.transform,
                  filter: shown ? 'blur(0px)' : hidden.filter,
                }}
              >
                {label}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function TiltCardDemo() {
  const [rot, setRot] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setRot({
      rx: (0.5 - py) * 18,
      ry: (px - 0.5) * 18,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={() => setRot({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })}
      className="relative w-44 h-24 rounded-xl bg-gradient-to-br from-zinc-900 to-zinc-800 text-white p-3.5 flex flex-col justify-between overflow-hidden shadow-lg cursor-pointer"
      style={{
        transform: `perspective(650px) rotateX(${rot.rx}deg) rotateY(${rot.ry}deg)`,
        transition: rot.active ? 'transform 80ms ease-out' : 'transform 340ms ease-out',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: rot.active ? 1 : 0,
          background: `radial-gradient(120px circle at ${rot.gx}% ${rot.gy}%, rgba(255,255,255,0.2), transparent 65%)`,
        }}
      />
      <span className="text-[10px] text-zinc-400">Member pass</span>
      <span className="text-sm font-semibold">Craft Library</span>
    </div>
  );
}

function StickyFrostedNavDemo() {
  const [scrolled, setScrolled] = useState(false);
  const [crafted, setCrafted] = useState(true);
  return (
    <div className="flex flex-col items-center gap-2">
      <DemoModeToggle
        crafted={crafted}
        onChange={setCrafted}
        craftedLabel="Frosted"
        naiveLabel="Static"
      />
      <div
        onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 14)}
        tabIndex={0}
        role="group"
        aria-label="Scrollable example"
        className="relative w-56 h-28 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] overflow-y-auto demo-scroll"
      >
        <div
          className={`sticky top-0 z-10 px-3 flex items-center justify-between transition-[height,background-color,box-shadow,backdrop-filter] duration-200 ease-out ${
            crafted && scrolled
              ? 'h-7 backdrop-blur-md bg-white/75 dark:bg-zinc-900/75 shadow-[0_1px_0_var(--ring)]'
              : crafted
                ? 'h-10 bg-[var(--surface)]'
                : 'h-10 bg-[var(--surface)] border-b border-[var(--ring-strong)]'
          }`}
        >
          <span className="text-xs font-semibold text-[var(--ink)]">Brand</span>
          <span className="text-[10px] text-[var(--ink-muted)]">
            {crafted ? (scrolled ? 'Frosted' : 'Top') : 'Opaque'}
          </span>
        </div>
        <div className="p-2.5 space-y-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-9 rounded-lg bg-[var(--surface-subtle)] px-2.5 flex items-center text-[11px] text-[var(--ink-muted)]">
              Section {i + 1}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BackToTopButtonDemo() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [show, setShow] = useState(false);

  return (
    <div className="relative w-56 h-36 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] overflow-hidden">
      <div
        ref={ref}
        onScroll={(e) => setShow(e.currentTarget.scrollTop > 70)}
        tabIndex={0}
        role="group"
        aria-label="Scrollable example"
        className="h-full overflow-y-auto demo-scroll p-3 space-y-2"
      >
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="h-10 rounded-lg bg-[var(--surface-subtle)] px-3 flex items-center text-[11px] text-[var(--ink-muted)]">
            {i === 0 ? 'Scroll down to show ↑' : `Paragraph ${i + 1}`}
          </div>
        ))}
      </div>
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => ref.current?.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`absolute right-2.5 bottom-2.5 w-7 h-7 rounded-full bg-[var(--ink)] text-[var(--bg)] shadow-md flex items-center justify-center transition-[opacity,translate] duration-200 cursor-pointer ${
          show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

function CustomCursorDemo() {
  const [pos, setPos] = useState({ x: 100, y: 70, inside: false, overTarget: false });

  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos((p) => ({ ...p, x: e.clientX - r.left, y: e.clientY - r.top, inside: true }));
      }}
      onPointerLeave={() => setPos((p) => ({ ...p, inside: false, overTarget: false }))}
      className="relative w-56 h-32 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex items-center justify-center overflow-hidden cursor-none"
    >
      <button
        type="button"
        onPointerEnter={() => setPos((p) => ({ ...p, overTarget: true }))}
        onPointerLeave={() => setPos((p) => ({ ...p, overTarget: false }))}
        className="px-4 py-1.5 rounded-full bg-[var(--surface-subtle)] text-xs font-medium text-[var(--ink)] cursor-none"
      >
        Hover target
      </button>
      {pos.inside && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 rounded-full border border-[var(--accent)] flex items-center justify-center text-[9px] font-medium text-[var(--accent-text)]"
          style={{
            width: pos.overTarget ? 44 : 18,
            height: pos.overTarget ? 44 : 18,
            backgroundColor: pos.overTarget ? 'var(--accent-soft)' : 'transparent',
            transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
            transition: 'width 160ms ease-out, height 160ms ease-out, background-color 160ms ease',
          }}
        >
          {pos.overTarget ? 'View' : ''}
        </div>
      )}
    </div>
  );
}

function AsymmetricEnterExitDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col items-center gap-3 w-56">
      <div className="grid grid-cols-2 gap-3 w-full">
        <div className="flex flex-col items-center gap-1.5">
          <div
            className="w-full h-14 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex items-center justify-center text-[11px] text-[var(--ink-muted)] transition-[opacity,transform]"
            style={{
              opacity: open ? 1 : 0.15,
              transform: open ? 'scale(1)' : 'scale(0.9)',
              transitionDuration: '340ms',
              transitionTimingFunction: 'ease',
            }}
          >
            340 / 340
          </div>
          <span className="text-[10px] text-[var(--ink-subtle)]">Symmetric</span>
        </div>
        <div className="flex flex-col items-center gap-1.5">
          <div
            className="w-full h-14 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--accent)] flex items-center justify-center text-[11px] font-medium text-[var(--ink)] transition-[opacity,transform]"
            style={{
              opacity: open ? 1 : 0.15,
              transform: open ? 'scale(1)' : 'scale(0.9)',
              transitionDuration: open ? '240ms' : '120ms',
              transitionTimingFunction: open ? 'cubic-bezier(0.16,1,0.3,1)' : 'ease-in',
            }}
          >
            240 / 120
          </div>
          <span className="text-[10px] text-[var(--accent-text)] font-medium">Asymmetric</span>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--ink)] text-[var(--bg)] active:scale-95 transition cursor-pointer"
      >
        {open ? 'Close both' : 'Open both'}
      </button>
    </div>
  );
}

function OriginAwarePopoverDemo() {
  const [open, setOpen] = useState(true);
  const [aware, setAware] = useState(true);
  return (
    <div className="relative w-56 h-32 flex flex-col justify-between p-2">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setAware((a) => !a)}
          className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
        >
          {aware ? 'Origin: top right' : 'Origin: center'}
        </button>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="px-2.5 py-1 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-xs font-medium text-[var(--ink)] cursor-pointer"
        >
          Menu
        </button>
      </div>
      <div
        className="self-end w-32 p-2 rounded-xl bg-[var(--surface)] shadow-lg ring-1 ring-black/10 dark:ring-white/10 text-[11px] text-[var(--ink)] space-y-1 transition-[opacity,transform] duration-200"
        style={{
          transformOrigin: aware ? 'top right' : 'center',
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          opacity: open ? 1 : 0,
          transform: open ? 'scale(1)' : 'scale(0.8)',
          pointerEvents: open ? 'auto' : 'none',
        }}
      >
        <div className="px-1.5 py-1 rounded hover:bg-[var(--surface-subtle)]">Duplicate</div>
        <div className="px-1.5 py-1 rounded hover:bg-[var(--surface-subtle)]">Share link</div>
      </div>
    </div>
  );
}

function SharedElementFlipDemo() {
  const [selected, setSelected] = useState<number | null>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const detailRef = useRef<HTMLDivElement | null>(null);
  const firstRectRef = useRef<DOMRect | null>(null);

  const tiles = [
    { title: 'Alpha', grad: 'from-blue-500 to-indigo-600' },
    { title: 'Beta', grad: 'from-amber-400 to-orange-500' },
    { title: 'Gamma', grad: 'from-emerald-500 to-teal-600' },
  ];

  useLayoutEffect(() => {
    if (selected === null || !detailRef.current || !firstRectRef.current) return;
    const el = detailRef.current;
    const first = firstRectRef.current;
    const last = el.getBoundingClientRect();
    const dx = first.left - last.left;
    const dy = first.top - last.top;
    const sx = first.width / last.width;
    const sy = first.height / last.height;
    el.style.transition = 'none';
    el.style.transformOrigin = 'top left';
    el.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
    requestAnimationFrame(() => {
      el.style.transition = 'transform 300ms cubic-bezier(0.22, 1, 0.36, 1)';
      el.style.transform = 'none';
    });
  }, [selected]);

  return (
    <div className="w-56">
      {selected === null ? (
        <div className="grid grid-cols-3 gap-2">
          {tiles.map((t, i) => (
            <button
              key={t.title}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              type="button"
              onClick={() => {
                firstRectRef.current = itemRefs.current[i]?.getBoundingClientRect() ?? null;
                setSelected(i);
              }}
              className={`h-16 rounded-xl bg-gradient-to-br ${t.grad} text-white text-[11px] font-medium flex items-end p-2 cursor-pointer`}
            >
              {t.title}
            </button>
          ))}
        </div>
      ) : (
        <div
          ref={detailRef}
          onClick={() => setSelected(null)}
          className={`h-24 rounded-xl bg-gradient-to-br ${tiles[selected].grad} text-white p-3 flex flex-col justify-between cursor-pointer shadow-lg`}
        >
          <span className="text-sm font-semibold">{tiles[selected].title}</span>
          <span className="text-[11px] opacity-85">Click to return</span>
        </div>
      )}
    </div>
  );
}

function ReducedMotionFallbackDemo() {
  const [reduced, setReduced] = useState(false);
  const [moved, setMoved] = useState(false);
  return (
    <div className="w-56 flex flex-col items-center gap-3">
      <div className="w-full h-14 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex items-center justify-center overflow-hidden px-3">
        <div
          className="px-3 py-1 rounded-lg bg-[var(--accent)] text-[var(--on-accent)] text-xs font-medium"
          style={{
            opacity: moved ? 1 : 0.35,
            transform: reduced ? 'none' : moved ? 'translateX(36px)' : 'translateX(-36px)',
            transition: reduced
              ? 'opacity 140ms ease'
              : 'transform 340ms cubic-bezier(0.34, 1.4, 0.64, 1), opacity 240ms ease',
          }}
        >
          Panel
        </div>
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setMoved((m) => !m)}
          className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--ink)] text-[var(--bg)] cursor-pointer"
        >
          Trigger
        </button>
        <button
          type="button"
          onClick={() => setReduced((r) => !r)}
          className={`px-3 py-1 rounded-full text-xs font-medium cursor-pointer ${
            reduced
              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 ring-1 ring-emerald-500/30'
              : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'
          }`}
        >
          {reduced ? 'Reduced: ON' : 'Reduced: OFF'}
        </button>
      </div>
    </div>
  );
}

function ProgressiveBlurHeaderDemo() {
  return (
    <div className="relative w-56 h-32 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-12 z-10 flex items-start px-3 pt-2"
        style={{
          backdropFilter: 'blur(10px)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 42%, transparent 100%)',
          maskImage: 'linear-gradient(to bottom, black 42%, transparent 100%)',
          background: 'color-mix(in srgb, var(--surface) 60%, transparent)',
        }}
      />
      <div className="pointer-events-none absolute top-2 left-3 z-20 text-xs font-semibold text-[var(--ink)]">
        Scroll underneath
      </div>
      <div tabIndex={0} role="group" aria-label="Scrollable example" className="h-full overflow-y-auto demo-scroll pt-9 px-3 pb-3 space-y-2">
        {['from-blue-500 to-indigo-600', 'from-amber-400 to-rose-500', 'from-emerald-500 to-teal-600'].map((g, i) => (
          <div key={i} className={`h-14 rounded-lg bg-gradient-to-r ${g} opacity-90 flex items-center px-3 text-[11px] font-medium text-white`}>
            Card {i + 1}
          </div>
        ))}
      </div>
    </div>
  );
}

function BeforeAfterSliderDemo() {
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

function AnimatedBeamFlowDemo() {
  return (
    <div className="relative w-56 h-20 flex items-center justify-between px-2">
      <svg aria-hidden="true" viewBox="0 0 220 40" className="absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-10">
        <line x1="36" y1="20" x2="184" y2="20" stroke="var(--ring-strong)" strokeWidth="2" />
        <line x1="36" y1="20" x2="184" y2="20" stroke="var(--accent)" strokeWidth="2" className="demo-beam-line" strokeLinecap="round" />
      </svg>
      {['Prompt', 'Agent', 'UI'].map((node) => (
        <span
          key={node}
          className="relative z-10 px-2.5 py-1.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[11px] font-medium text-[var(--ink)]"
        >
          {node}
        </span>
      ))}
    </div>
  );
}

function MarqueeEdgeFadeDemo() {
  const tags = ['Linear', 'Stripe', 'Vercel', 'Figma', 'Raycast'];
  return (
    <div className="demo-marquee-wrap demo-fade-mask-x w-56 overflow-hidden py-2">
      <div className="demo-marquee-track flex gap-2 w-max">
        {[...tags, ...tags].map((t, i) => (
          <span
            key={i}
            className="px-3 py-1 rounded-full bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-xs font-medium text-[var(--ink-muted)]"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function DepthLayeredHeroTypeDemo() {
  const [layered, setLayered] = useState(true);
  const [shift, setShift] = useState(0);

  return (
    <div className="w-56 flex flex-col items-center gap-2">
      <div
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setShift(((e.clientX - r.left) / r.width - 0.5) * 12);
        }}
        onPointerLeave={() => setShift(0)}
        className="relative w-full h-28 rounded-xl overflow-hidden shadow-[0_0_0_1px_var(--ring-strong)] select-none"
        style={{
          background: 'linear-gradient(180deg, #1d3557 0%, #457b9d 58%, #d8e2dc 100%)',
        }}
      >
        <div
          className={`absolute inset-x-0 flex items-center justify-center font-bold text-white/95 text-[48px] leading-none tracking-[-0.04em] transition-transform duration-150 ${
            layered ? 'top-4 z-10' : 'bottom-2 z-30 text-[28px]'
          }`}
          style={{ transform: `translateX(${layered ? shift * -0.45 : 0}px)` }}
        >
          ALPS
        </div>
        <svg
          aria-hidden="true"
          viewBox="0 0 240 120"
          preserveAspectRatio="none"
          className={`absolute inset-0 w-full h-full pointer-events-none transition-transform duration-150 ${
            layered ? 'z-20' : 'z-10'
          }`}
          style={{ transform: `translateX(${layered ? shift * 0.65 : 0}px) scale(1.06)` }}
        >
          <path d="M-10,120 L48,54 L92,88 L138,40 L186,84 L216,60 L250,120 Z" fill="#1c2620" />
          <path d="M138,40 L152,55 L139,58 L128,53 Z" fill="rgba(244,241,233,0.8)" />
        </svg>
      </div>
      <button
        type="button"
        onClick={() => setLayered((l) => !l)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        {layered ? '3-layer depth (show flat)' : 'Flat text (enable 3-layer depth)'}
      </button>
    </div>
  );
}

function CssScrollTimelineProgressDemo() {
  const [pct, setPct] = useState(0);
  return (
    <div className="w-56 flex flex-col gap-2">
      <div className="h-1.5 rounded-full bg-[var(--surface)] shadow-[inset_0_0_0_1px_var(--ring)] overflow-hidden">
        <div
          className="h-full bg-[var(--accent)] origin-left"
          style={{ transform: `scaleX(${Math.max(0.08, pct)})` }}
        />
      </div>
      <div
        onScroll={(e) => {
          const el = e.currentTarget;
          const max = el.scrollWidth - el.clientWidth;
          setPct(max > 0 ? el.scrollLeft / max : 0);
        }}
        tabIndex={0}
        role="group"
        aria-label="Scrollable example"
        className="flex gap-2 overflow-x-auto demo-no-scrollbar snap-x snap-mandatory pb-1"
      >
        {['Step 1', 'Step 2', 'Step 3', 'Step 4', 'Step 5'].map((s) => (
          <div
            key={s}
            className="w-24 h-16 shrink-0 snap-start rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex items-center justify-center text-[11px] font-medium text-[var(--ink)]"
          >
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}

function CssAnchorFlipPopoverDemo() {
  const [atBottom, setAtBottom] = useState(true);
  return (
    <div className="w-56 flex flex-col items-center gap-2">
      <div className={`relative w-full h-24 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] p-2 flex flex-col ${atBottom ? 'justify-end' : 'justify-start'}`}>
        <div className="relative self-start">
          <div
            className={`absolute left-0 w-28 px-2 py-1 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-[10px] font-medium shadow-md ${
              atBottom ? 'bottom-full mb-1.5' : 'top-full mt-1.5'
            }`}
          >
            {atBottom ? 'Flipped above ↑' : 'Opens below ↓'}
          </div>
          <span className="inline-block px-2.5 py-1 rounded-lg bg-[var(--accent)] text-[var(--on-accent)] text-[10.5px] font-medium">
            Trigger
          </span>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setAtBottom((b) => !b)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        Move trigger to {atBottom ? 'top edge' : 'bottom edge'}
      </button>
    </div>
  );
}

function FlutedGlassRefractionDemo() {
  const [textOnTop, setTextOnTop] = useState(true);
  return (
    <div className="w-56 flex flex-col items-center gap-2">
      <div
        className="relative w-full h-24 rounded-xl overflow-hidden shadow-[0_0_0_1px_var(--ring-strong)] flex items-center justify-center"
        style={{
          background: 'linear-gradient(120deg, #1d3557 0%, #2563eb 42%, #f59e0b 100%)',
        }}
      >
        <span
          className={`text-lg font-bold tracking-[-0.03em] text-white ${
            textOnTop ? 'relative z-20' : 'relative z-0 opacity-85'
          }`}
        >
          Sharp Type
        </span>
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              'repeating-linear-gradient(90deg, rgba(255,255,255,0.22) 0px, rgba(255,255,255,0.03) 5px, rgba(0,0,0,0.16) 10px)',
            backdropFilter: textOnTop ? 'blur(3px)' : 'blur(6px)',
          }}
        />
      </div>
      <button
        type="button"
        onClick={() => setTextOnTop((t) => !t)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        {textOnTop ? 'Type above glass (sharp)' : 'Type trapped below (blurry)'}
      </button>
    </div>
  );
}

function StepDirectionalSlideDemo() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [crafted, setCrafted] = useState(true);
  const labels = ['1 · Account', '2 · Preferences', '3 · Ready'];

  const go = (next: number) => {
    setDir(next > step ? 1 : -1);
    setStep(next);
  };

  return (
    <div className="w-56 flex flex-col items-center gap-2">
      <DemoModeToggle
        crafted={crafted}
        onChange={setCrafted}
        craftedLabel="Directional"
        naiveLabel="Static fade"
      />
      <div className="w-full h-14 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden relative flex items-center justify-center">
        <div
          key={`${step}-${crafted}`}
          className={`text-xs font-semibold text-[var(--ink)] ${
            crafted
              ? dir > 0
                ? 'demo-slide-from-right'
                : 'demo-slide-from-left'
              : 'demo-fade-in'
          }`}
        >
          {labels[step]} {dir > 0 ? '→' : '←'}
        </div>
      </div>
      <div className="w-full flex items-center justify-between text-[11px]">
        <button
          type="button"
          disabled={step === 0}
          onClick={() => go(step - 1)}
          className="px-2.5 py-0.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
        >
          Back
        </button>
        <span className="tabular-nums text-[var(--ink-subtle)]">{step + 1} / 3</span>
        <button
          type="button"
          disabled={step === 2}
          onClick={() => go(step + 1)}
          className="px-2.5 py-0.5 rounded-lg bg-[var(--ink)] text-[var(--bg)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
    </div>
  );
}

function HeroScrollResistanceSnapDemo() {
  const [chapter, setChapter] = useState<'hero' | 'tabs'>('hero');
  const [pull, setPull] = useState(0);
  const timerRef = useRef<number | null>(null);
  const dragStartY = useRef<number | null>(null);

  const resetPullLater = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setPull(0), 220);
  };

  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);

  const applyDelta = (delta: number) => {
    if (chapter === 'hero' && delta > 0) {
      setPull((prev) => {
        const next = Math.min(1, prev + Math.min(0.42, delta / 140));
        if (next >= 1) {
          if (timerRef.current !== null) window.clearTimeout(timerRef.current);
          window.setTimeout(() => {
            setChapter('tabs');
            setPull(0);
          }, 90);
        } else {
          resetPullLater();
        }
        return next;
      });
    } else if (chapter === 'tabs' && delta < 0) {
      setPull((prev) => {
        const next = Math.min(1, prev + Math.min(0.42, Math.abs(delta) / 140));
        if (next >= 1) {
          if (timerRef.current !== null) window.clearTimeout(timerRef.current);
          window.setTimeout(() => {
            setChapter('hero');
            setPull(0);
          }, 90);
        } else {
          resetPullLater();
        }
        return next;
      });
    }
  };

  const progress = Math.round(pull * 100);

  return (
    <div className="w-56 flex flex-col gap-2" data-scroll-isolated="true">
      <div
        onWheel={(e) => {
          e.preventDefault();
          e.stopPropagation();
          applyDelta(e.deltaY);
        }}
        onPointerDown={(e) => {
          dragStartY.current = e.clientY;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (dragStartY.current === null) return;
          const dy = dragStartY.current - e.clientY;
          if (Math.abs(dy) > 4) {
            applyDelta(dy * 0.7);
            dragStartY.current = e.clientY;
          }
        }}
        onPointerUp={() => {
          dragStartY.current = null;
          if (pull < 1) resetPullLater();
        }}
        className="relative h-24 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden select-none touch-none cursor-ns-resize"
      >
        {/* Two stacked miniature chapters */}
        <div
          className="w-full h-[200%] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform:
              chapter === 'hero'
                ? `translateY(${-pull * 14}%)`
                : `translateY(${-50 + pull * 14}%)`,
          }}
        >
          <div className="h-1/2 p-2.5 flex flex-col items-center justify-center bg-gradient-to-b from-[var(--surface)] to-[var(--surface-subtle)] gap-1">
            <span className="text-[11px] font-semibold tracking-tight text-[var(--ink)]">
              Overview Hero
            </span>
            <span className="text-[9.5px] text-[var(--ink-subtle)]">
              {pull > 0 && chapter === 'hero' ? `Resistance ${progress}%` : 'Scroll ↓ or drag'}
            </span>
          </div>
          <div className="h-1/2 p-2.5 flex flex-col items-center justify-center bg-[var(--accent-soft)]/50 gap-1.5">
            <div className="flex gap-1">
              <span className="px-2 py-0.5 rounded-full bg-[var(--surface)] text-[9px] font-medium text-[var(--ink)] shadow-sm">
                Patterns
              </span>
              <span className="px-2 py-0.5 rounded-full text-[9px] text-[var(--ink-muted)]">
                HIG
              </span>
              <span className="px-2 py-0.5 rounded-full text-[9px] text-[var(--ink-muted)]">
                Prompts
              </span>
            </div>
            <span className="text-[9.5px] text-[var(--accent-text)]">
              {pull > 0 && chapter === 'tabs' ? `Pulling back ${progress}%` : 'Snapped to tabs ↑'}
            </span>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[var(--ring)]">
          <div
            className="h-full bg-[var(--accent)] origin-left transition-transform duration-75"
            style={{ transform: `scaleX(${pull})` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-[10.5px]">
        <button
          type="button"
          onClick={() => {
            setPull(0);
            setChapter((c) => (c === 'hero' ? 'tabs' : 'hero'));
          }}
          className="font-medium text-[var(--accent-text)] cursor-pointer hover:underline"
        >
          {chapter === 'hero' ? 'Push ↓ to tabs' : 'Pull ↑ to hero'}
        </button>
        <span className="font-mono tabular-nums text-[var(--ink-subtle)]">{progress}%</span>
      </div>
    </div>
  );
}

function AppleStickyScrollScrubDemo() {
  const [p, setP] = useState(0.32);
  const beat = p < 0.34 ? 'Titanium shell' : p < 0.68 ? 'Precision tilt settle' : 'Full-bleed reveal';
  return (
    <div className="w-56 flex flex-col gap-1.5" data-scroll-isolated="true">
      <div
        onScroll={(e) => {
          const el = e.currentTarget;
          const max = Math.max(1, el.scrollHeight - el.clientHeight);
          setP(Math.min(1, Math.max(0, el.scrollTop / max)));
        }}
        tabIndex={0}
        role="group"
        aria-label="Scrollable example"
        className="relative h-28 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-y-auto demo-scroll overscroll-contain"
      >
        <div className="h-[340px] relative">
          <div className="sticky top-0 h-28 flex flex-col items-center justify-center p-2.5 overflow-hidden">
            <div
              className="w-28 h-14 rounded-xl bg-gradient-to-br from-[#2c2c34] to-[#121216] shadow-lg flex items-center justify-center text-[10px] font-semibold text-white/95"
              style={{
                transform: `perspective(420px) rotateX(${(1 - p) * 24}deg) scale(${0.82 + p * 0.18})`,
                boxShadow: `0 ${14 - p * 8}px ${22 - p * 6}px -10px rgba(0,0,0,0.45)`,
              }}
            >
              Studio Display
            </div>
            <div className="mt-1.5 flex items-center gap-2 text-[9.5px] font-medium text-[var(--accent-text)]">
              <span>{beat}</span>
              <span className="font-mono tabular-nums text-[var(--ink-subtle)]">{Math.round(p * 100)}%</span>
            </div>
          </div>
        </div>
      </div>
      <span className="text-[10px] text-[var(--ink-subtle)] text-center">Scroll inside box (reversible)</span>
    </div>
  );
}

function ScrollTextHighlightRevealDemo() {
  const words = ['Designed', 'to', 'feel', 'effortless', 'at', 'every', 'single', 'scroll', 'pixel.'];
  const [p, setP] = useState(0.45);
  return (
    <div className="w-56 flex flex-col gap-1.5" data-scroll-isolated="true">
      <div
        onScroll={(e) => {
          const el = e.currentTarget;
          const max = Math.max(1, el.scrollHeight - el.clientHeight);
          setP(Math.min(1, Math.max(0, el.scrollTop / max)));
        }}
        tabIndex={0}
        role="group"
        aria-label="Scrollable example"
        className="relative h-28 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-y-auto demo-scroll overscroll-contain"
      >
        <div className="h-[300px] relative">
          <div className="sticky top-0 h-28 p-4 flex items-center justify-center">
            <p className="font-display text-[15px] font-semibold leading-[1.28] tracking-[-0.02em] text-center">
              {words.map((w, i) => {
                const start = i / words.length;
                const lit = Math.min(1, Math.max(0, (p - start) * words.length));
                return (
                  <span
                    key={`${w}-${i}`}
                    style={{ opacity: 0.2 + lit * 0.8 }}
                    className="inline-block mr-1 text-[var(--ink)]"
                  >
                    {w}
                  </span>
                );
              })}
            </p>
          </div>
        </div>
      </div>
      <span className="text-[10px] text-[var(--ink-subtle)] text-center tabular-nums">
        Scroll progress: {Math.round(p * 100)}%
      </span>
    </div>
  );
}

function ScrollCardDepthStackDemo() {
  const [p, setP] = useState(0.3);
  const cards = [
    { label: '01 · Overview', bg: 'bg-[#0058b0] text-white' },
    { label: '02 · Optics', bg: 'bg-[#1d1d1f] text-white' },
    { label: '03 · Battery', bg: 'bg-[#3f5e4d] text-white' },
  ];
  return (
    <div className="w-56 flex flex-col gap-1.5" data-scroll-isolated="true">
      <div
        onScroll={(e) => {
          const el = e.currentTarget;
          const max = Math.max(1, el.scrollHeight - el.clientHeight);
          setP(Math.min(1, Math.max(0, el.scrollTop / max)));
        }}
        tabIndex={0}
        role="group"
        aria-label="Scrollable example"
        className="relative h-28 rounded-xl bg-[var(--surface-subtle)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-y-auto demo-scroll overscroll-contain p-2"
      >
        <div className="h-[300px] space-y-6">
          {cards.map((c, idx) => {
            const burial = Math.max(0, Math.min(1, p * 2.2 - idx * 0.68));
            return (
              <div
                key={c.label}
                style={{
                  top: `${idx * 6}px`,
                  transform: `scale(${1 - burial * 0.08})`,
                  opacity: 1 - burial * 0.18,
                }}
                className={`sticky h-16 rounded-xl px-3 flex items-center text-xs font-semibold shadow-md ${c.bg}`}
              >
                {c.label}
              </div>
            );
          })}
        </div>
      </div>
      <span className="text-[10px] text-[var(--ink-subtle)] text-center">Scroll to stack cards</span>
    </div>
  );
}

function ScrollHorizontalParallaxDemo() {
  const [p, setP] = useState(0.35);
  const rowA = ['HIG', 'Motion', 'Sound', 'OKLCH', 'SwiftUI'];
  const rowB = ['Web', 'iOS', 'macOS', 'WCAG', 'Tokens'];
  return (
    <div className="w-56 flex flex-col gap-1.5" data-scroll-isolated="true">
      <div
        onScroll={(e) => {
          const el = e.currentTarget;
          const max = Math.max(1, el.scrollHeight - el.clientHeight);
          setP(Math.min(1, Math.max(0, el.scrollTop / max)));
        }}
        tabIndex={0}
        role="group"
        aria-label="Scrollable example"
        className="relative h-28 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-y-auto demo-scroll overscroll-contain"
      >
        <div className="h-[300px] relative">
          <div className="sticky top-0 h-28 flex flex-col justify-center gap-2 overflow-hidden px-1">
            <div
              className="flex gap-1.5 whitespace-nowrap"
              style={{ transform: `translate3d(${-p * 42}%, 0, 0)` }}
            >
              {rowA.map((t) => (
                <span key={t} className="px-2.5 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent-text)] text-[10px] font-semibold shrink-0">
                  {t}
                </span>
              ))}
            </div>
            <div
              className="flex gap-1.5 whitespace-nowrap"
              style={{ transform: `translate3d(${(p - 1) * 32}%, 0, 0)` }}
            >
              {rowB.map((t) => (
                <span key={t} className="px-2.5 py-1 rounded-full bg-[var(--surface-subtle)] text-[var(--ink)] text-[10px] font-medium shrink-0">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <span className="text-[10px] text-[var(--ink-subtle)] text-center">Scroll vertically → opposing rows</span>
    </div>
  );
}

function AppleCarouselProgressPillDemo() {
  const slides = [
    { label: 'Display', tone: 'from-slate-700 to-slate-900' },
    { label: 'Audio', tone: 'from-amber-600 to-orange-800' },
    { label: 'Optics', tone: 'from-blue-600 to-indigo-800' },
  ];
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [prog, setProg] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const start = performance.now();
    const dur = 2800;
    let raf = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / dur);
      setProg(ratio);
      if (ratio >= 1) {
        setIdx((i) => (i + 1) % slides.length);
      } else {
        raf = window.requestAnimationFrame(tick);
      }
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [idx, playing, slides.length]);

  return (
    <div className="w-56 flex flex-col items-center gap-2.5">
      <div className="w-full h-20 rounded-xl overflow-hidden relative">
        <div
          className="h-full flex transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${idx * 100}%)` }}
        >
          {slides.map((s) => (
            <div key={s.label} className={`w-full shrink-0 bg-gradient-to-br ${s.tone} text-white flex items-center justify-center text-xs font-semibold`}>
              {s.label}
            </div>
          ))}
        </div>
      </div>

      <div className="h-7 px-2 rounded-full bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex items-center gap-2">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause carousel' : 'Play carousel'}
          className="w-4 h-4 flex items-center justify-center text-[var(--ink)] cursor-pointer"
        >
          {playing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 fill-current" />}
        </button>
        <div className="flex items-center gap-1.5">
          {slides.map((s, i) => {
            const active = i === idx;
            return (
              <button
                key={s.label}
                type="button"
                aria-label={`Slide ${i + 1}`}
                aria-current={active}
                onClick={() => {
                  setIdx(i);
                  setProg(0);
                }}
                className="flex h-6 min-w-6 items-center justify-center cursor-pointer"
              >
                <span
                  className="relative h-2 rounded-full bg-[var(--ring-strong)] overflow-hidden transition-[width] duration-200"
                  style={{ width: active ? 32 : 8 }}
                >
                  {active && (
                    <span
                      className="absolute inset-0 bg-[var(--accent)] origin-left"
                      style={{ transform: `scaleX(${prog})` }}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function AppleFloatingCloserLookBarDemo() {
  const [inChapter, setInChapter] = useState(true);
  const [open, setOpen] = useState(false);
  return (
    <div className="w-56 flex flex-col gap-1.5" data-scroll-isolated="true">
      <div
        onScroll={(e) => {
          const t = e.currentTarget.scrollTop;
          setInChapter(t >= 0 && t < 115);
          if (t >= 115) setOpen(false);
        }}
        tabIndex={0}
        role="group"
        aria-label="Scrollable example"
        className="relative h-28 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-y-auto demo-scroll overscroll-contain"
      >
        <div className="h-[260px] p-3 space-y-6">
          <div className="h-24 rounded-lg bg-gradient-to-br from-blue-500/15 to-indigo-500/15 p-2.5 text-[10.5px] font-medium text-[var(--ink)]">
            Camera chapter · scroll past to hide pill
          </div>
          <div className="h-24 rounded-lg bg-[var(--surface-subtle)] p-2.5 text-[10.5px] text-[var(--ink-muted)]">
            Next chapter (pill tucked away)
          </div>
        </div>
        <div
          className={`sticky bottom-2 left-0 right-0 flex justify-center pointer-events-none transition-[opacity,translate] duration-200 ${
            inChapter ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="pointer-events-auto h-7 px-3 rounded-full bg-[var(--ink)]/90 backdrop-blur-md text-[var(--bg)] text-[10px] font-medium shadow-md cursor-pointer"
          >
            {open ? '× Close details' : '+ Take a closer look'}
          </button>
        </div>
      </div>
      {open && (
        <div className="text-[10px] text-[var(--accent-text)] text-center">
          Expanded inline chapter sheet
        </div>
      )}
    </div>
  );
}

function BorderTrackingGridDemo() {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cells = ['Edge', 'KV', 'Queues', 'Logs'];

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      }}
      onPointerLeave={() => setPos({ x: -200, y: -200 })}
      className="relative w-56 grid grid-cols-2 gap-1.5"
    >
      {cells.map((label, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const relX = pos.x - col * 114;
        const relY = pos.y - row * 50;
        return (
          <div
            key={label}
            className="p-[1.5px] rounded-xl"
            style={{
              background: `radial-gradient(120px circle at ${relX}px ${relY}px, var(--accent), var(--ring-strong) 62%)`,
            }}
          >
            <div className="h-11 rounded-[10.5px] bg-[var(--surface)] flex items-center justify-center text-[11px] font-semibold text-[var(--ink)]">
              {label}
            </div>
          </div>
        );
      })}
    </div>
  );
}

const ACCORDION_STRIPS = [
  {
    id: 'studio',
    index: '01',
    title: 'Studio',
    subtitle: 'North light',
    bg: 'linear-gradient(155deg, #1f2937 0%, #374151 48%, #9ca3af 100%)',
  },
  {
    id: 'atlas',
    index: '02',
    title: 'Atlas',
    subtitle: 'Marine depth',
    bg: 'linear-gradient(155deg, #0c4a6e 0%, #0284c7 52%, #7dd3fc 100%)',
  },
  {
    id: 'monolith',
    index: '03',
    title: 'Monolith',
    subtitle: 'Warm stone',
    bg: 'linear-gradient(155deg, #292524 0%, #78716c 54%, #d6d3d1 100%)',
  },
  {
    id: 'solstice',
    index: '04',
    title: 'Solstice',
    subtitle: 'Dusk amber',
    bg: 'linear-gradient(155deg, #7c2d12 0%, #c2410c 50%, #fdba74 100%)',
  },
] as const;

function ImageAccordionDemo() {
  const [crafted, setCrafted] = useState(true);
  const [activeId, setActiveId] = useState<string>('atlas');

  return (
    <div className="flex flex-col items-center gap-2">
      <DemoModeToggle
        crafted={crafted}
        onChange={setCrafted}
        craftedLabel="Fluid flex"
        naiveLabel="Snap"
      />
      <div className="w-60 h-[108px] flex gap-1.5" role="group" aria-label="Editorial image strips">
        {ACCORDION_STRIPS.map((strip) => {
          const isActive = strip.id === activeId;
          return (
            <button
              key={strip.id}
              type="button"
              aria-expanded={isActive}
              onPointerEnter={() => setActiveId(strip.id)}
              onFocus={() => setActiveId(strip.id)}
              onClick={() => setActiveId(strip.id)}
              style={{
                background: strip.bg,
                flexGrow: isActive ? 3.4 : 0.85,
              }}
              className={`relative h-full min-w-[28px] basis-0 rounded-[10px] overflow-hidden text-left shadow-[0_0_0_1px_rgba(255,255,255,0.14)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                crafted
                  ? 'transition-[flex-grow] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none'
                  : 'transition-none'
              }`}
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-14 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(to top, rgba(0,0,0,0.72), rgba(0,0,0,0.2) 55%, transparent)',
                }}
              />
              <span
                className={`absolute top-2 left-2 font-mono text-[9.5px] font-medium text-white/80 tabular-nums ${
                  crafted ? 'transition-opacity duration-200 motion-reduce:transition-none' : ''
                } ${isActive ? 'opacity-90' : 'opacity-100'}`}
              >
                {strip.index}
              </span>
              <div
                className={`absolute inset-x-2 bottom-2 pointer-events-none ${
                  crafted ? 'transition-[opacity,transform] duration-200 motion-reduce:transition-none' : ''
                } ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'}`}
              >
                <div className="text-[11px] font-semibold text-white leading-tight truncate">
                  {strip.title}
                </div>
                <div className="text-[9.5px] text-white/75 leading-tight truncate">
                  {strip.subtitle}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export const SPATIAL_MOTION_DEMOS = {
  'arc-paths': ArcPathsDemo,
  'staggered-fade-in': StaggeredFadeInDemo,
  'genie-effect': GenieEffectDemo,
  'physics-drag-and-drop': PhysicsDragAndDropDemo,
  'gap-opening-reorder': GapOpeningReorderDemo,
  'bending-photo-zoom': BendingPhotoZoomDemo,
  'blurred-page-slide': BlurredPageSlideDemo,
  'ease-out-resize': EaseOutResizeDemo,
  'gravity-dissolve': GravityDissolveDemo,
  'view-transitions': ViewTransitionsDemo,
  'swipe-to-dismiss-sheets': SwipeToDismissSheetsDemo,
  'interruptible-animations': InterruptibleAnimationsDemo,
  'predictive-back': PredictiveBackDemo,
  'scroll-reveal': ScrollRevealDemo,
  'tilt-card': TiltCardDemo,
  'sticky-frosted-nav': StickyFrostedNavDemo,
  'back-to-top-button': BackToTopButtonDemo,
  'custom-cursor': CustomCursorDemo,
  'asymmetric-enter-exit': AsymmetricEnterExitDemo,
  'origin-aware-popover': OriginAwarePopoverDemo,
  'spring-vs-easing-curves': SpringCurvesCanvasDemo,
  'shared-element-flip': SharedElementFlipDemo,
  'reduced-motion-fallback': ReducedMotionFallbackDemo,
  'progressive-blur-header': ProgressiveBlurHeaderDemo,
  'before-after-slider': BeforeAfterSliderDemo,
  'animated-beam-flow': AnimatedBeamFlowDemo,
  'marquee-edge-fade': MarqueeEdgeFadeDemo,
  'depth-layered-hero-type': DepthLayeredHeroTypeDemo,
  'css-scroll-timeline-progress': CssScrollTimelineProgressDemo,
  'css-anchor-flip-popover': CssAnchorFlipPopoverDemo,
  'fluted-glass-refraction': FlutedGlassRefractionDemo,
  'step-directional-slide': StepDirectionalSlideDemo,
  'hero-scroll-resistance-snap': HeroScrollResistanceSnapDemo,
  'apple-sticky-scroll-scrub': AppleStickyScrollScrubDemo,
  'scroll-text-highlight-reveal': ScrollTextHighlightRevealDemo,
  'scroll-card-depth-stack': ScrollCardDepthStackDemo,
  'scroll-horizontal-parallax': ScrollHorizontalParallaxDemo,
  'apple-carousel-progress-pill': AppleCarouselProgressPillDemo,
  'apple-floating-closer-look-bar': AppleFloatingCloserLookBarDemo,
  'border-tracking-grid': BorderTrackingGridDemo,
  'stripe-animated-mesh-canvas': StripeMeshCanvasDemo,
  'image-accordion': ImageAccordionDemo,
};
