import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Search, ShoppingBag, Volume2, VolumeX } from 'lucide-react';

interface GlassIslandActionGroupProps {
  totalPack: number;
  soundEnabled: boolean;
  dark: boolean;
  themeGlyph: ReactNode;
  onOpenCheckout: () => void;
  onOpenSearch: () => void;
  onSearchIntent: () => void;
  onToggleSound: () => void;
  onToggleTheme: () => void;
}

interface ActionMeta {
  id: 'checkout' | 'search' | 'sound' | 'theme';
  label: string;
  kbd?: string;
}

export function GlassIslandActionGroup({
  totalPack,
  soundEnabled,
  dark,
  themeGlyph,
  onOpenCheckout,
  onOpenSearch,
  onSearchIntent,
  onToggleSound,
  onToggleTheme,
}: GlassIslandActionGroupProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [warm, setWarm] = useState(false);
  const delayRef = useRef<number | null>(null);
  const coolRef = useRef<number | null>(null);
  const groupRef = useRef<HTMLDivElement | null>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [thumbCenter, setThumbCenter] = useState<number>(0);

  const actions: ActionMeta[] = [
    { id: 'checkout', label: totalPack > 0 ? `Brand (${totalPack})` : 'Brand checkout' },
    { id: 'search', label: 'Search', kbd: '⌘K' },
    { id: 'sound', label: soundEnabled ? 'UI Sound: On' : 'UI Sound: Off' },
    { id: 'theme', label: dark ? 'Light mode' : 'Dark mode' },
  ];

  useEffect(() => () => {
    if (delayRef.current !== null) clearTimeout(delayRef.current);
    if (coolRef.current !== null) clearTimeout(coolRef.current);
  }, []);

  const syncCenter = (idx: number) => {
    const btn = btnRefs.current[idx];
    const grp = groupRef.current;
    if (!btn || !grp) return;
    const br = btn.getBoundingClientRect();
    const gr = grp.getBoundingClientRect();
    setThumbCenter(br.left - gr.left + br.width / 2);
  };

  const enter = (idx: number) => {
    if (coolRef.current !== null) clearTimeout(coolRef.current);
    if (delayRef.current !== null) clearTimeout(delayRef.current);
    syncCenter(idx);
    if (warm) {
      setHoveredIdx(idx);
    } else {
      delayRef.current = window.setTimeout(() => {
        setWarm(true);
        syncCenter(idx);
        setHoveredIdx(idx);
      }, 300);
    }
  };

  const leaveGroup = () => {
    if (delayRef.current !== null) clearTimeout(delayRef.current);
    setHoveredIdx(null);
    coolRef.current = window.setTimeout(() => setWarm(false), 500);
  };

  const active = hoveredIdx !== null ? actions[hoveredIdx] : null;
  // Keep right-edge items cleanly inside viewport on 768px tablet screens
  const clampRight = hoveredIdx !== null && hoveredIdx >= 2;

  return (
    <div
      ref={groupRef}
      onPointerLeave={leaveGroup}
      className="hit-slop-row relative flex items-center gap-0.5 pl-1.5 ml-0.5 border-l border-[var(--ring)]"
    >
      <button
        ref={(el) => { btnRefs.current[0] = el; }}
        type="button"
        onClick={onOpenCheckout}
        onPointerEnter={() => enter(0)}
        onFocus={() => enter(0)}
        onBlur={leaveGroup}
        aria-label="Open brand checkout"
        className="hit-slop-touch relative w-7 h-7 rounded-full hover:bg-[var(--surface-subtle)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] active:scale-95 transition-[background-color,color,transform] duration-150 cursor-pointer"
      >
        <ShoppingBag className="w-3.5 h-3.5" />
        {totalPack > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-[14px] h-[14px] px-0.5 rounded-full bg-[var(--accent)] text-[var(--on-accent)] text-[9px] font-bold leading-none flex items-center justify-center tabular-nums">
            {totalPack}
          </span>
        )}
      </button>

      <button
        ref={(el) => { btnRefs.current[1] = el; }}
        type="button"
        onClick={onOpenSearch}
        onPointerEnter={() => {
          enter(1);
          onSearchIntent();
        }}
        onFocus={() => {
          enter(1);
          onSearchIntent();
        }}
        onBlur={leaveGroup}
        aria-label="Search library"
        className="hit-slop-touch w-7 h-7 rounded-full hover:bg-[var(--surface-subtle)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] active:scale-95 transition-[background-color,color,transform] duration-150 cursor-pointer"
      >
        <Search className="w-3.5 h-3.5" />
      </button>

      <button
        ref={(el) => { btnRefs.current[2] = el; }}
        type="button"
        onClick={onToggleSound}
        onPointerEnter={() => enter(2)}
        onFocus={() => enter(2)}
        onBlur={leaveGroup}
        aria-pressed={soundEnabled}
        aria-label={soundEnabled ? 'Mute UI sound effects' : 'Enable subtle UI sound effects'}
        className={`hit-slop-touch w-7 h-7 rounded-full flex items-center justify-center active:scale-95 transition-[background-color,color,transform] duration-150 cursor-pointer ${
          soundEnabled
            ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
            : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-subtle)]'
        }`}
      >
        {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
      </button>

      <button
        ref={(el) => { btnRefs.current[3] = el; }}
        type="button"
        onClick={onToggleTheme}
        onPointerEnter={() => enter(3)}
        onFocus={() => enter(3)}
        onBlur={leaveGroup}
        aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        className="hit-slop-touch relative w-7 h-7 rounded-full hover:bg-[var(--surface-subtle)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] active:scale-95 transition-[background-color,color,transform] duration-150 cursor-pointer"
      >
        {themeGlyph}
      </button>

      {/* Shared warm-window traveling tooltip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-full mt-2.5 left-0 px-2 py-1 rounded-lg bg-[#242428] dark:bg-[#ececf0] text-[#f5f5f7] dark:text-[#18181b] text-[10.5px] font-medium whitespace-nowrap shadow-[0_6px_16px_-6px_rgba(0,0,0,0.35)] inline-flex items-center gap-1.5 transition-[transform,opacity] duration-[170ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          opacity: active ? 1 : 0,
          transform: clampRight
            ? `translateX(${Math.max(12, thumbCenter - 58)}px) translateY(${active ? 0 : -4}px)`
            : `translateX(${thumbCenter}px) translateX(-50%) translateY(${active ? 0 : -4}px)`,
        }}
      >
        <span>{active?.label ?? ''}</span>
        {active?.kbd && (
          <kbd className="px-1 py-0.5 rounded bg-white/15 dark:bg-black/12 text-[9px] font-mono leading-none">
            {active.kbd}
          </kbd>
        )}
      </div>
    </div>
  );
}
