import { useEffect, useRef, useState } from 'react';
import {
  Bell,
  Bookmark,
  Check,
  ChevronDown,
  Copy,
  Menu,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { DemoModeToggle } from './DemoModeToggle';

function SquashAndStretchToggleDemo() {
  const [on, setOn] = useState(false);
  const [touched, setTouched] = useState(false);
  const [crafted, setCrafted] = useState(true);
  const toggle = () => {
    setTouched(true);
    setOn((v) => !v);
  };
  return (
    <div className="flex flex-col items-center gap-2.5">
      <DemoModeToggle
        crafted={crafted}
        onChange={setCrafted}
        craftedLabel="Squash"
        naiveLabel="Linear"
      />
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label="Squash and stretch toggle"
        onClick={toggle}
        className={`relative w-14 h-8 rounded-full p-1 transition-colors duration-200 cursor-pointer ${
          on ? 'bg-[var(--accent)]' : 'bg-zinc-300 dark:bg-zinc-700'
        }`}
      >
        <span
          className={`block w-6 h-6 rounded-full bg-white shadow-sm ${
            crafted && touched ? (on ? 'demo-squash-on' : 'demo-squash-off') : ''
          }`}
          style={
            crafted
              ? undefined
              : {
                  transform: on ? 'translateX(24px)' : 'translateX(0px)',
                  transition: 'transform 200ms linear',
                }
          }
        />
      </button>
      <span className="text-[11px] text-[var(--ink-muted)]">
        {crafted ? (on ? 'Elastic squash' : 'Elastic stretch') : 'Linear (rigid)'}
      </span>
    </div>
  );
}

function OvershootToggleDemo() {
  const [on, setOn] = useState(true);
  const [crafted, setCrafted] = useState(true);
  return (
    <div className="flex flex-col items-center gap-2.5">
      <DemoModeToggle
        crafted={crafted}
        onChange={setCrafted}
        craftedLabel="Overshoot"
        naiveLabel="Linear"
      />
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label="Overshoot toggle"
        onClick={() => setOn((v) => !v)}
        className={`relative w-14 h-8 rounded-full p-1 transition-colors duration-200 cursor-pointer ${
          on ? 'bg-[var(--accent)]' : 'bg-zinc-300 dark:bg-zinc-700'
        }`}
      >
        <span
          className="block w-6 h-6 rounded-full bg-white shadow-sm transition-transform"
          style={{
            transitionDuration: crafted ? '300ms' : '220ms',
            transitionTimingFunction: crafted ? 'cubic-bezier(0.34, 1.56, 0.64, 1)' : 'linear',
            transform: on ? 'translateX(24px)' : 'translateX(0px)',
          }}
        />
      </button>
      <span className="text-[11px] text-[var(--ink-muted)] font-mono">
        {crafted ? '0.34, 1.56, 0.64, 1' : 'linear (no bounce)'}
      </span>
    </div>
  );
}

function RingToCheckboxDemo() {
  const [checked, setChecked] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setChecked((c) => !c)}
      className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] hover:shadow-[0_0_0_1px_var(--ring-strong)] transition cursor-pointer"
    >
      <span
        className={`relative w-7 h-7 rounded-full flex items-center justify-center transition-[background-color,box-shadow,scale] duration-200 ease-out ${
          checked
            ? 'bg-[var(--accent)] scale-105 shadow-[0_0_0_0_transparent]'
            : 'bg-transparent shadow-[inset_0_0_0_2px_var(--ink-subtle)]'
        }`}
      >
        {checked && (
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="none">
            <path
              d="M5 13l4.5 4.5L19 7"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="demo-check-path"
            />
          </svg>
        )}
      </span>
      <span className={`text-sm font-medium transition-colors ${checked ? 'line-through text-[var(--ink-subtle)]' : 'text-[var(--ink)]'}`}>
        Ship motion tokens
      </span>
    </button>
  );
}

function IconSwapDemo() {
  const [saved, setSaved] = useState(false);
  const [useBlur, setUseBlur] = useState(false);
  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setSaved((s) => !s)}
          aria-label={saved ? 'Remove bookmark' : 'Save bookmark'}
          className="relative w-12 h-12 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex items-center justify-center active:scale-95 transition cursor-pointer"
        >
          <Bookmark
            className={`w-5 h-5 text-[var(--ink)] absolute transition-[opacity,scale,rotate,filter] duration-200 ease-out ${
              saved ? 'opacity-0 scale-50 -rotate-25' : 'opacity-100 scale-100 rotate-0'
            }`}
            style={{ filter: saved && useBlur ? 'blur(4px)' : 'blur(0px)' }}
          />
          <Check
            className={`w-5 h-5 text-emerald-600 dark:text-emerald-400 absolute transition-[opacity,scale,rotate,filter] duration-200 ease-out ${
              saved ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-50 rotate-25'
            }`}
            style={{ filter: !saved && useBlur ? 'blur(4px)' : 'blur(0px)' }}
          />
        </button>
        <span className="text-xs text-[var(--ink-muted)]">{saved ? 'Saved' : 'Click to save'}</span>
      </div>
      <button
        type="button"
        onClick={() => setUseBlur((b) => !b)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        {useBlur ? 'Blur: ON (4px exit)' : 'Blur: OFF (scale/rotate)'}
      </button>
    </div>
  );
}

function MorphingIconsDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col items-center gap-2.5">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        className="w-12 h-12 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex items-center justify-center active:scale-95 transition cursor-pointer"
      >
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[var(--ink)]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <line
            x1="4" y1="6" x2="20" y2="6"
            className="origin-center transition-transform duration-240 ease-out"
            style={{
              transformBox: 'view-box',
              transform: open ? 'translateY(6px) rotate(45deg)' : 'translateY(0) rotate(0deg)',
            }}
          />
          <line
            x1="4" y1="12" x2="20" y2="12"
            className="origin-center transition-[opacity,transform] duration-180 ease-out"
            style={{
              transformBox: 'view-box',
              opacity: open ? 0 : 1,
              transform: open ? 'scaleX(0)' : 'scaleX(1)',
            }}
          />
          <line
            x1="4" y1="18" x2="20" y2="18"
            className="origin-center transition-transform duration-240 ease-out"
            style={{
              transformBox: 'view-box',
              transform: open ? 'translateY(-6px) rotate(-45deg)' : 'translateY(0) rotate(0deg)',
            }}
          />
        </svg>
      </button>
      <span className="text-xs text-[var(--ink-muted)] inline-flex items-center gap-1">
        {open ? <X className="w-3 h-3" /> : <Menu className="w-3 h-3" />}
        {open ? 'Close state' : 'Menu state'}
      </span>
    </div>
  );
}

function FlippingChevronDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="w-56 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full px-3.5 py-2.5 flex items-center justify-between text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
      >
        <span>Appearance</span>
        <ChevronDown
          className={`w-4 h-4 text-[var(--ink-muted)] transition-transform duration-220 ease-out ${
            open ? 'rotate-180' : 'rotate-0'
          }`}
        />
      </button>
      <div
        className="grid transition-[grid-template-rows] duration-220 ease-out"
        style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
          <div className="px-3.5 pb-3 pt-1 flex flex-col gap-1.5 text-xs text-[var(--ink-muted)]">
            <div className="flex justify-between">
              <span>Theme</span>
              <span className="text-[var(--ink)] font-medium">System</span>
            </div>
            <div className="flex justify-between">
              <span>Density</span>
              <span className="text-[var(--ink)] font-medium">Compact</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconToSearchBarDemo() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  return (
    <div
      className="relative h-10 rounded-full bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex items-center overflow-hidden transition-[width] duration-260 ease-out"
      style={{ width: open ? 220 : 40 }}
    >
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open search"
        className="w-10 h-10 shrink-0 flex items-center justify-center text-[var(--ink)] cursor-pointer"
      >
        <Search className="w-4 h-4" />
      </button>
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            setValue('');
            setOpen(false);
          }
        }}
        onBlur={() => {
          if (!value) setOpen(false);
        }}
        placeholder="Search patterns..."
        tabIndex={open ? 0 : -1}
        className={`w-full pr-8 bg-transparent text-xs text-[var(--ink)] placeholder:text-[var(--ink-subtle)] outline-none transition-opacity duration-150 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />
      {open && (
        <button
          type="button"
          aria-label="Clear search"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            setValue('');
            setOpen(false);
          }}
          className="absolute right-2 w-5 h-5 rounded-full hover:bg-[var(--surface-subtle)] flex items-center justify-center text-[var(--ink-muted)] cursor-pointer"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </div>
  );
}

function MagneticButtonDemo() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);
  const [showField, setShowField] = useState(false);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.28;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
    setActive(true);
    setOffset({
      x: Math.max(-10, Math.min(10, dx)),
      y: Math.max(-10, Math.min(10, dy)),
    });
  };

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div
        onPointerMove={onMove}
        onPointerLeave={() => {
          setActive(false);
          setOffset({ x: 0, y: 0 });
        }}
        className={`relative px-8 py-4 flex items-center justify-center rounded-full transition-colors ${
          showField ? 'border border-dashed border-[var(--accent)]/45 bg-[var(--accent-soft)]/30' : 'border border-transparent'
        }`}
      >
        {showField && (
          <svg
            aria-hidden="true"
            viewBox="-96 -42 192 84"
            className="pointer-events-none absolute inset-0 w-full h-full z-20"
          >
            <circle cx="0" cy="0" r="2.5" fill="var(--accent)" opacity="0.6" />
            <line
              x1="0"
              y1="0"
              x2={offset.x * 2.4}
              y2={offset.y * 2.4}
              stroke="var(--accent)"
              strokeWidth="1.5"
              strokeDasharray="2 2"
            />
            <circle cx={offset.x * 2.4} cy={offset.y * 2.4} r="3" fill="var(--accent)" />
          </svg>
        )}
        <button
          type="button"
          style={{
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
            transition: active
              ? 'transform 90ms ease-out'
              : 'transform 360ms cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
          className="relative z-10 px-5 py-2.5 rounded-full bg-[var(--ink)] text-[var(--bg)] text-sm font-medium shadow-md active:scale-95 cursor-pointer"
        >
          Get started
        </button>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-pressed={showField}
          onClick={() => setShowField((v) => !v)}
          className={`px-2 py-0.5 rounded-full text-[10px] font-medium transition cursor-pointer ${
            showField
              ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
              : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)] hover:text-[var(--ink)]'
          }`}
        >
          {showField ? 'Field: ON' : 'Show field'}
        </button>
        {showField && (
          <span className="text-[10px] font-mono tabular-nums text-[var(--ink-subtle)]">
            dx:{offset.x.toFixed(1)} · dy:{offset.y.toFixed(1)}px
          </span>
        )}
      </div>
    </div>
  );
}

function RimGlowButtonDemo() {
  return (
    <div className="relative p-[1.5px] rounded-full overflow-hidden shadow-sm">
      <div
        aria-hidden="true"
        className="absolute -inset-[100%] demo-rim-spin"
        style={{
          background:
            'conic-gradient(from 0deg, transparent 52%, #2563eb 74%, #60a5fa 88%, transparent 100%)',
        }}
      />
      <button
        type="button"
        className="relative z-10 px-5 py-2 rounded-full bg-[var(--surface)] text-[var(--ink)] text-sm font-medium inline-flex items-center gap-1.5 active:scale-95 transition-transform cursor-pointer"
      >
        <Sparkles className="w-3.5 h-3.5 text-[var(--accent-text)]" />
        Get Pro
      </button>
    </div>
  );
}

function HueRotationDemo() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="flex flex-col items-center gap-3">
      <span
        className={`text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-600 via-violet-500 to-rose-500 bg-clip-text text-transparent ${
          paused ? '' : 'demo-hue-cycle'
        }`}
      >
        Pro Studio
      </span>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
      >
        {paused ? 'Resume cycle' : 'Pause cycle'}
      </button>
    </div>
  );
}

function MagneticSliderDemo() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [ratio, setRatio] = useState(0.25);
  const [dragging, setDragging] = useState(false);
  const stops = 5;

  const updateFromClientX = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return;
    const raw = (clientX - rect.left) / rect.width;
    setRatio(Math.max(0, Math.min(1, raw)));
  };

  const snapRatio = (value: number) => Math.round(value * (stops - 1)) / (stops - 1);
  const currentStep = Math.round(snapRatio(ratio) * (stops - 1)) + 1;

  return (
    <div className="w-56 flex flex-col gap-3">
      <div className="flex items-baseline justify-between">
        <span className="text-xs text-[var(--ink-muted)]">Level</span>
        <span className="text-sm font-semibold tabular-nums text-[var(--ink)]">{currentStep} / {stops}</span>
      </div>
      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-valuemin={1}
        aria-valuemax={stops}
        aria-valuenow={currentStep}
        aria-label="Magnetic level slider"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') setRatio((r) => Math.min(1, snapRatio(r) + 1 / (stops - 1)));
          if (e.key === 'ArrowLeft') setRatio((r) => Math.max(0, snapRatio(r) - 1 / (stops - 1)));
        }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!dragging) return;
          updateFromClientX(e.clientX);
        }}
        onPointerUp={() => {
          setDragging(false);
          setRatio((r) => snapRatio(r));
        }}
        onPointerCancel={() => {
          setDragging(false);
          setRatio((r) => snapRatio(r));
        }}
        className="relative h-8 flex items-center cursor-pointer touch-none select-none"
      >
        <div className="w-full h-1.5 rounded-full bg-zinc-200 dark:bg-zinc-800 relative">
          <div
            className="h-full rounded-full bg-[var(--accent)]"
            style={{
              width: `${ratio * 100}%`,
              transition: dragging ? 'none' : 'width 240ms cubic-bezier(0.34, 1.4, 0.64, 1)',
            }}
          />
          {Array.from({ length: stops }).map((_, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-zinc-400/70 dark:bg-zinc-500/70"
              style={{ left: `${(i / (stops - 1)) * 100}%` }}
            />
          ))}
        </div>
        <span
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.14),0_2px_6px_rgba(0,0,0,0.16)]"
          style={{
            left: `${ratio * 100}%`,
            transition: dragging ? 'none' : 'left 240ms cubic-bezier(0.34, 1.4, 0.64, 1)',
          }}
        />
      </div>
    </div>
  );
}

function DiagonalBadgePopDemo() {
  const [count, setCount] = useState(1);
  return (
    <div className="flex flex-col items-center gap-2.5">
      <button
        type="button"
        onClick={() => setCount((c) => (c >= 9 ? 0 : c + 1))}
        aria-label={`Add a notification, ${count} now`}
        className="relative w-12 h-12 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex items-center justify-center active:scale-95 transition cursor-pointer"
      >
        <Bell className="w-5 h-5 text-[var(--ink)]" />
        {count > 0 && (
          <span
            key={count}
            className="demo-badge-pop absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-red-600 text-white text-[10px] font-semibold tabular-nums flex items-center justify-center ring-2 ring-[var(--stage)]"
          >
            {count}
          </span>
        )}
      </button>
      <span className="text-xs text-[var(--ink-muted)]">Click bell ({count})</span>
    </div>
  );
}

function ActivePressScaleDemo() {
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        className="px-4 py-2 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-sm font-medium transition-transform duration-100 ease-out active:scale-[0.95] cursor-pointer"
      >
        Save
      </button>
      <button
        type="button"
        className="px-4 py-2 rounded-lg bg-[var(--surface)] text-[var(--ink)] text-sm font-medium shadow-[0_0_0_1px_var(--ring-strong)] transition-transform duration-100 ease-out active:scale-[0.95] cursor-pointer"
      >
        Cancel
      </button>
    </div>
  );
}

function SlidingSegmentedControlDemo() {
  const options = ['Day', 'Week', 'Month'];
  const [index, setIndex] = useState(0);
  return (
    <div
      role="tablist"
      aria-label="Timeframe"
      className="relative inline-grid grid-cols-3 p-1 rounded-xl bg-zinc-200/70 dark:bg-zinc-800/80 w-56"
    >
      <span
        aria-hidden="true"
        className="absolute top-1 bottom-1 left-1 w-[calc((100%-8px)/3)] rounded-lg bg-[var(--surface)] shadow-sm transition-transform duration-240 ease-out"
        style={{ transform: `translateX(${index * 100}%)` }}
      />
      {options.map((opt, i) => (
        <button
          key={opt}
          type="button"
          role="tab"
          aria-selected={index === i}
          onClick={() => setIndex(i)}
          className={`relative z-10 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
            index === i ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

function CopyToClipboardMorphDemo() {
  const [copied, setCopied] = useState(false);
  const [crafted, setCrafted] = useState(true);
  const timerRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (timerRef.current !== null) clearTimeout(timerRef.current);
  }, []);

  const handleCopy = () => {
    setCopied(true);
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="flex flex-col items-center gap-2.5">
      <DemoModeToggle
        crafted={crafted}
        onChange={setCrafted}
        craftedLabel="Morph"
        naiveLabel="Snap"
      />
      <button
        type="button"
        onClick={handleCopy}
        className={`${crafted ? 'min-w-[118px]' : ''} px-3.5 py-2 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-xs font-medium inline-flex items-center justify-center gap-2 active:scale-95 transition-transform cursor-pointer`}
      >
        <span className="relative w-3.5 h-3.5 flex items-center justify-center shrink-0">
          <Copy
            className={`w-3.5 h-3.5 absolute text-[var(--ink-muted)] ${
              crafted ? 'transition-[opacity,scale,filter] duration-180 ease-out' : 'transition-none'
            } ${
              copied
                ? crafted
                  ? 'opacity-0 scale-50 blur-[3px]'
                  : 'opacity-0'
                : 'opacity-100 scale-100 blur-0'
            }`}
          />
          <Check
            className={`w-3.5 h-3.5 absolute text-emerald-600 dark:text-emerald-400 ${
              crafted ? 'transition-[opacity,scale,filter] duration-180 ease-out' : 'transition-none'
            } ${
              copied
                ? 'opacity-100 scale-100 blur-0'
                : crafted
                  ? 'opacity-0 scale-50 blur-[3px]'
                  : 'opacity-0'
            }`}
          />
        </span>
        <span className={copied ? 'text-emerald-700 dark:text-emerald-400' : 'text-[var(--ink)]'}>
          {copied ? (crafted ? 'Copied' : 'Copied!') : 'Copy prompt'}
        </span>
      </button>
    </div>
  );
}

function HoldToConfirmDemo() {
  const [progress, setProgress] = useState(0);
  const [deleted, setDeleted] = useState(false);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number>(0);

  const stop = (complete = false) => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (!complete) setProgress(0);
  };

  useEffect(() => () => stop(), []);

  const begin = () => {
    if (deleted) return;
    startRef.current = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - startRef.current) / 1100);
      setProgress(p);
      if (p >= 1) {
        stop(true);
        setDeleted(true);
        window.setTimeout(() => {
          setDeleted(false);
          setProgress(0);
        }, 1200);
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  return (
    <button
      type="button"
      onPointerDown={begin}
      onPointerUp={() => stop(false)}
      onPointerLeave={() => stop(false)}
      onPointerCancel={() => stop(false)}
      className="relative w-44 h-10 rounded-lg overflow-hidden bg-[var(--surface)] shadow-[0_0_0_1px_rgba(220,38,38,0.3)] text-red-600 dark:text-red-400 text-xs font-medium inline-flex items-center justify-center gap-1.5 select-none touch-none cursor-pointer"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-red-600 origin-left"
        style={{
          transform: `scaleX(${deleted ? 1 : progress})`,
          transition: progress === 0 ? 'transform 160ms ease-out' : 'none',
        }}
      />
      <span
        className={`relative z-10 inline-flex items-center gap-1.5 transition-colors ${
          progress > 0.5 || deleted ? 'text-white' : ''
        }`}
      >
        {deleted ? <Check className="w-3.5 h-3.5" /> : <Trash2 className="w-3.5 h-3.5" />}
        {deleted ? 'Deleted' : 'Hold to delete'}
      </span>
    </button>
  );
}

function NeverScaleFromZeroDemo() {
  const [open, setOpen] = useState(true);
  return (
    <div className="flex flex-col items-center gap-2.5 w-56">
      <div className="w-full grid grid-cols-2 gap-2.5">
        <div className="h-14 rounded-xl bg-[var(--surface-subtle)] flex flex-col items-center justify-center overflow-hidden">
          <span
            className="px-2.5 py-1 rounded-lg bg-red-600/90 text-white text-[10.5px] font-medium transition-[opacity,transform] duration-260 ease-out"
            style={{ transform: open ? 'scale(1)' : 'scale(0)', opacity: open ? 1 : 0 }}
          >
            From 0
          </span>
        </div>
        <div className="h-14 rounded-xl bg-[var(--surface-subtle)] flex flex-col items-center justify-center overflow-hidden">
          <span
            className="px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-[10.5px] font-medium transition-[opacity,transform] duration-180 ease-out"
            style={{ transform: open ? 'scale(1)' : 'scale(0.94)', opacity: open ? 1 : 0 }}
          >
            From 0.94
          </span>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="px-3 py-1 rounded-full text-[11px] font-medium bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-[var(--ink)] cursor-pointer"
      >
        {open ? 'Hide popovers' : 'Open popovers'}
      </button>
    </div>
  );
}

function LoadingButtonWidthLockDemo() {
  const [loading, setLoading] = useState(false);
  const trigger = () => {
    if (loading) return;
    setLoading(true);
    window.setTimeout(() => setLoading(false), 1100);
  };
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        aria-busy={loading}
        onClick={trigger}
        className="inline-grid place-items-center h-9 px-4 rounded-lg bg-[var(--accent)] text-[var(--on-accent)] text-xs font-medium active:scale-95 transition cursor-pointer"
      >
        <span className={`col-start-1 row-start-1 transition-opacity duration-150 ${loading ? 'opacity-0' : 'opacity-100'}`}>
          Save changes
        </span>
        {loading && (
          <span
            aria-label="Saving"
            className="col-start-1 row-start-1 w-3.5 h-3.5 rounded-full border-2 border-white/35 border-t-white animate-spin"
          />
        )}
      </button>
      <button
        type="button"
        className="h-9 px-3 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] text-xs font-medium text-[var(--ink-muted)]"
      >
        Cancel
      </button>
    </div>
  );
}

function WrongPasswordShakeDemo() {
  const [shakeKey, setShakeKey] = useState(0);
  const [failed, setFailed] = useState(false);

  const submitWrong = () => {
    setFailed(true);
    setShakeKey((k) => k + 1);
  };

  return (
    <div className="w-56 flex flex-col items-center gap-2">
      <div
        key={shakeKey}
        className={`w-full px-3 py-1.5 rounded-lg bg-[var(--surface)] text-xs font-mono text-[var(--ink)] flex items-center justify-between ${
          failed
            ? 'shadow-[0_0_0_1.5px_#dc2626] demo-error-shake'
            : 'shadow-[0_0_0_1px_var(--ring-strong)]'
        }`}
      >
        <span>••••••••</span>
        <span className="text-[10px] text-[var(--ink-subtle)]">PIN</span>
      </div>
      <div className="h-3.5 text-[10.5px] text-red-600 dark:text-red-400">
        {failed ? 'Incorrect code. Try again.' : ''}
      </div>
      <button
        type="button"
        onClick={submitWrong}
        className="px-3 py-1 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-[11px] font-medium active:scale-[0.97] transition-transform cursor-pointer"
      >
        Submit wrong code
      </button>
    </div>
  );
}

function ZeroShiftBoldTabsDemo() {
  const tabs = ['Overview', 'Metrics', 'Settings'];
  const [active, setActive] = useState(0);
  const [fixed, setFixed] = useState(true);

  return (
    <div className="w-56 flex flex-col items-center gap-2.5">
      <div className="inline-flex gap-1 p-1 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)]">
        {tabs.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => setActive(i)}
            className={`px-2 py-1 rounded-lg text-[11px] cursor-pointer ${
              active === i ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]' : 'text-[var(--ink-muted)]'
            }`}
          >
            {fixed ? (
              <span className="inline-grid text-center">
                <span className={`col-start-1 row-start-1 ${active === i ? 'font-bold' : 'font-normal'}`}>
                  {label}
                </span>
                <span aria-hidden="true" className="col-start-1 row-start-1 font-bold invisible h-0 overflow-hidden">
                  {label}
                </span>
              </span>
            ) : (
              <span className={active === i ? 'font-bold' : 'font-normal'}>{label}</span>
            )}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setFixed((f) => !f)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        {fixed ? 'Zero-shift: ON (inline-grid)' : 'Jittery mode (width jumps)'}
      </button>
    </div>
  );
}

function AppleFinishSwatchSwitcherDemo() {
  const finishes = [
    { id: 'desert', label: 'Desert Titanium', ring: 'linear-gradient(135deg,#d8bfa4,#9e7b59)', body: 'linear-gradient(145deg,#cbb093,#8e6d4d)' },
    { id: 'natural', label: 'Natural Titanium', ring: 'linear-gradient(135deg,#d5d4cf,#9a9891)', body: 'linear-gradient(145deg,#c9c8c2,#898780)' },
    { id: 'midnight', label: 'Midnight', ring: 'linear-gradient(135deg,#454c5a,#1f232c)', body: 'linear-gradient(145deg,#313641,#161920)' },
    { id: 'starlight', label: 'Starlight', ring: 'linear-gradient(135deg,#f6f2ea,#cfc8b8)', body: 'linear-gradient(145deg,#eeeae1,#c1baa9)' },
  ];
  const [selectedId, setSelectedId] = useState('desert');
  const active = finishes.find((f) => f.id === selectedId) ?? finishes[0];

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="w-24 h-14 rounded-[18px] shadow-md"
        style={{ background: active.body }}
      />
      <div className="flex items-center gap-2.5" role="group" aria-label="Finishes">
        {finishes.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-label={f.label}
            aria-pressed={f.id === selectedId}
            onClick={() => setSelectedId(f.id)}
            className="w-6 h-6 rounded-full cursor-pointer transition-shadow duration-150"
            style={{
              background: f.ring,
              boxShadow:
                f.id === selectedId
                  ? '0 0 0 2px var(--stage), 0 0 0 3.5px var(--accent)'
                  : 'inset 0 1px 2px rgba(0,0,0,0.22)',
            }}
          />
        ))}
      </div>
      <span className="h-4 text-[11px] font-medium text-[var(--ink-muted)]">{active.label}</span>
    </div>
  );
}

export const MICRO_INTERACTION_DEMOS = {
  'squash-and-stretch-toggle': SquashAndStretchToggleDemo,
  'overshoot-toggle': OvershootToggleDemo,
  'ring-to-checkbox': RingToCheckboxDemo,
  'icon-swap': IconSwapDemo,
  'morphing-icons': MorphingIconsDemo,
  'flipping-chevron': FlippingChevronDemo,
  'icon-to-search-bar': IconToSearchBarDemo,
  'magnetic-button': MagneticButtonDemo,
  'rim-glow-button': RimGlowButtonDemo,
  'hue-rotation': HueRotationDemo,
  'magnetic-slider': MagneticSliderDemo,
  'diagonal-badge-pop': DiagonalBadgePopDemo,
  'active-press-scale': ActivePressScaleDemo,
  'sliding-segmented-control': SlidingSegmentedControlDemo,
  'copy-to-clipboard-morph': CopyToClipboardMorphDemo,
  'hold-to-confirm': HoldToConfirmDemo,
  'never-scale-from-zero': NeverScaleFromZeroDemo,
  'loading-button-width-lock': LoadingButtonWidthLockDemo,
  'wrong-password-shake': WrongPasswordShakeDemo,
  'zero-shift-bold-tabs': ZeroShiftBoldTabsDemo,
  'apple-finish-swatch-switcher': AppleFinishSwatchSwitcherDemo,
};
