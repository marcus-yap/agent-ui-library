import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Code2,
  Copy,
  Play,
  Plus,
  Search,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { SoundCategoryId, SoundEntry } from '../types/catalog';
import { SOUND_CATEGORIES } from '../data/categories';
import { SOUND_PRINCIPLES } from '../data/sounds';
import { playUiSound } from '../utils/uiSoundEngine';
import { rankSounds } from '../utils/smartSearch';

interface SoundViewProps {
  sounds: SoundEntry[];
  focusedSoundId?: string | null;
  selectedSoundIds?: Set<string>;
  onToggleBrandSound?: (id: string) => void;
}

function CopyPill({ label, doneLabel, text }: { label: string; doneLabel: string; text: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="h-8 px-3 rounded-full bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[12px] font-medium text-[var(--ink)] inline-flex items-center gap-1.5 active:scale-[0.97] transition-[background-color,transform] duration-150 cursor-pointer shrink-0"
    >
      <span className="relative w-3.5 h-3.5 flex items-center justify-center shrink-0">
        <Copy
          className={`w-3.5 h-3.5 absolute transition-[opacity,transform,filter] duration-[180ms] ease-out ${
            copied ? 'opacity-0 scale-75 blur-[3px]' : 'opacity-100 scale-100 blur-0'
          }`}
        />
        <Check
          className={`w-3.5 h-3.5 absolute text-emerald-700 dark:text-emerald-400 transition-[opacity,transform,filter] duration-[180ms] ease-out ${
            copied ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-75 blur-[3px]'
          }`}
        />
      </span>
      <span className={copied ? 'text-emerald-700 dark:text-emerald-400' : ''}>
        {copied ? doneLabel : label}
      </span>
    </button>
  );
}

function Waveform({ active, antiPattern }: { active: boolean; antiPattern?: boolean }) {
  const heights = [36, 78, 52, 95, 64, 88, 44, 72, 34];
  return (
    <div className="flex items-center gap-[3px] h-9" aria-hidden="true">
      {heights.map((h, i) => (
        <span
          key={i}
          className={`w-[3px] rounded-full transition-[height,opacity,background-color] duration-150 ${
            antiPattern
              ? active
                ? 'bg-red-500'
                : 'bg-[var(--ink-subtle)]/40'
              : active
              ? 'bg-[var(--accent)]'
              : 'bg-[var(--ink-subtle)]/40'
          }`}
          style={{
            height: active ? `${h}%` : `${Math.max(22, Math.round(h * 0.36))}%`,
            opacity: active ? 1 : 0.65,
            transitionDelay: active ? `${i * 16}ms` : '0ms',
          }}
        />
      ))}
    </div>
  );
}

function SoundCard({
  entry,
  volume,
  muted,
  highlighted = false,
  inBrand = false,
  onToggleBrand,
}: {
  entry: SoundEntry;
  volume: number;
  muted: boolean;
  highlighted?: boolean;
  inBrand?: boolean;
  onToggleBrand?: (id: string) => void;
}) {
  const [playing, setPlaying] = useState(false);
  const [toggleOn, setToggleOn] = useState(false);
  const [activeTick, setActiveTick] = useState(2);
  const [expanded, setExpanded] = useState(false);
  const timerRef = useRef<number | null>(null);

  const pulse = () => {
    setPlaying(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setPlaying(false), 320);
  };

  const trigger = (variant?: 'on' | 'off' | 'slop' | 'crafted', pitchJitter = true) => {
    if (!muted) {
      playUiSound(entry.preset, { volume, variant, pitchJitter });
    }
    pulse();
  };

  return (
    <article
      id={`sound-${entry.id}`}
      className={`group flex flex-col gap-3 min-w-0 rounded-[18px] ${highlighted ? 'focus-highlight' : ''}`}
    >
      <div className="relative h-48 rounded-[18px] specimen-stage p-4 flex flex-col items-center justify-center gap-3.5 overflow-hidden">
        <span className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-[var(--surface)]/92 backdrop-blur-sm shadow-[0_0_0_1px_var(--ring)] text-[10.5px] font-mono text-[var(--ink-muted)] pointer-events-none">
          {entry.frequencySpec}
        </span>

        <Waveform active={playing} antiPattern={entry.isAntiPattern} />

        {/* Specialized interactive tactile controls */}
        {entry.preset === 'soft-toggle-pop' ? (
          <div className="flex items-center gap-3">
            <button
              type="button"
              role="switch"
              aria-checked={toggleOn}
              aria-label={`Play toggle ${toggleOn ? 'off' : 'on'} sound`}
              onClick={() => {
                const next = !toggleOn;
                setToggleOn(next);
                trigger(next ? 'on' : 'off', false);
              }}
              className={`w-12 h-7 rounded-full p-[2px] flex items-center transition-colors duration-200 cursor-pointer ${
                toggleOn ? 'bg-[var(--accent)]' : 'bg-[var(--ring-strong)]'
              }`}
            >
              <span
                className={`w-6 h-6 rounded-full bg-white shadow-sm transition-transform duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                  toggleOn ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
            <span className="text-[11.5px] font-medium text-[var(--ink-muted)] tabular-nums">
              {toggleOn ? 'ON (rising)' : 'OFF (falling)'}
            </span>
          </div>
        ) : entry.preset === 'detent-dial-tick' ? (
          <div className="flex items-center gap-1.5" role="group" aria-label="Detent ticks">
            {[0, 1, 2, 3, 4].map((step) => (
              <button
                key={step}
                type="button"
                onClick={() => {
                  setActiveTick(step);
                  trigger(undefined, true);
                }}
                className={`w-8 h-8 rounded-full text-[11px] font-mono tabular-nums transition-all cursor-pointer active:scale-95 ${
                  activeTick === step
                    ? 'bg-[var(--accent)] text-white shadow-sm'
                    : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)] hover:text-[var(--ink)]'
                }`}
              >
                {step + 1}
              </button>
            ))}
          </div>
        ) : entry.isAntiPattern ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => trigger('slop', false)}
              className="h-8 px-3 rounded-full bg-red-500/12 text-red-700 dark:text-red-400 hover:bg-red-500/20 text-[12px] font-medium inline-flex items-center gap-1.5 active:scale-95 transition cursor-pointer"
            >
              <Play className="w-3 h-3 fill-current" />
              Play Slop
            </button>
            <button
              type="button"
              onClick={() => trigger('crafted', true)}
              className="h-8 px-3 rounded-full bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/20 text-[12px] font-medium inline-flex items-center gap-1.5 active:scale-95 transition cursor-pointer"
            >
              <Play className="w-3 h-3 fill-current" />
              Play Crafted
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => trigger(undefined, true)}
            className="h-9 px-4 rounded-full bg-[var(--ink)] text-[var(--bg)] text-[12.5px] font-medium inline-flex items-center gap-1.5 hover:opacity-90 active:scale-[0.96] transition cursor-pointer shadow-sm"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            {muted ? 'Muted' : 'Play'}
          </button>
        )}

        <span className="absolute bottom-3 right-3 text-[10.5px] font-mono text-[var(--ink-subtle)] pointer-events-none">
          {entry.timingSpec}
        </span>
      </div>

      {/* Unboxed editorial caption */}
      <div className="flex flex-col gap-2 px-0.5">
        <div className="space-y-1">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-display text-[15px] font-semibold tracking-[-0.015em] text-[var(--ink)]">
              {entry.title}
            </h3>
            <span className="font-mono text-[10.5px] text-[var(--ink-subtle)] shrink-0">
              {entry.id}
            </span>
          </div>
          <p className="text-[13px] leading-[1.47] text-[var(--ink-muted)] text-pretty">
            {entry.summary}
          </p>
          <p className="text-[11.5px] text-[var(--ink-subtle)]">
            <span className="font-medium text-[var(--ink-muted)]">Haptics:</span> {entry.hapticPairing}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <CopyPill label="Copy prompt" doneLabel="Copied" text={entry.prompt} />
          <CopyPill label="Copy Web Audio" doneLabel="Code copied" text={entry.codeSnippet} />
          {onToggleBrand && (
            <button
              type="button"
              onClick={() => onToggleBrand(entry.id)}
              aria-pressed={inBrand}
              className={`h-8 px-3 rounded-full text-[12px] font-medium inline-flex items-center gap-1 active:scale-[0.97] transition cursor-pointer ${
                inBrand
                  ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                  : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {inBrand ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              <span>{inBrand ? 'In brand' : 'Brand'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className="h-8 px-2.5 rounded-full hover:bg-[var(--surface-subtle)] text-[11.5px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] inline-flex items-center gap-1 transition-colors cursor-pointer"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Specs</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {expanded && (
          <div className="mt-1 pt-3 border-t border-[var(--ring)] space-y-2.5 text-[12px]">
            <p className="text-[var(--ink-muted)]">
              <strong className="text-[var(--ink)] font-semibold">Use when:</strong> {entry.whenToUse}
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              <ul className="space-y-1 text-emerald-700 dark:text-emerald-400">
                {entry.dos.map((d) => (
                  <li key={d}>+ {d}</li>
                ))}
              </ul>
              <ul className="space-y-1 text-red-700 dark:text-red-400">
                {entry.donts.map((d) => (
                  <li key={d}>– {d}</li>
                ))}
              </ul>
            </div>
            <pre className="p-3 rounded-xl bg-[#1d1d1f] text-[#f5f5f7] font-mono text-[11px] leading-[1.55] overflow-x-auto">
              <code>{entry.codeSnippet}</code>
            </pre>
          </div>
        )}
      </div>
    </article>
  );
}

export function SoundView({ sounds, focusedSoundId, selectedSoundIds, onToggleBrandSound }: SoundViewProps) {
  const [cat, setCat] = useState<'all' | SoundCategoryId>('all');
  const [query, setQuery] = useState('');
  const [volume, setVolume] = useState(0.55);
  const [muted, setMuted] = useState(false);
  const [scrubIdx, setScrubIdx] = useState(5);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const lastScrubRef = useRef(0);

  useEffect(() => {
    if (!focusedSoundId) return;
    setCat('all');
    setQuery('');
    setHighlightedId(focusedSoundId);
    const scrollTarget = () => {
      const el = document.getElementById(`sound-${focusedSoundId}`);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    };
    const r1 = window.requestAnimationFrame(() => window.requestAnimationFrame(scrollTarget));
    const t1 = window.setTimeout(scrollTarget, 180);
    const tClear = window.setTimeout(
      () => setHighlightedId((curr) => (curr === focusedSoundId ? null : curr)),
      1400,
    );
    return () => {
      window.cancelAnimationFrame(r1);
      window.clearTimeout(t1);
      window.clearTimeout(tClear);
    };
  }, [focusedSoundId]);

  const filtered = useMemo(() => {
    const scoped = cat === 'all' ? sounds : sounds.filter((s) => s.category === cat);
    return rankSounds(scoped, query).map((m) => m.item);
  }, [sounds, cat, query]);

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const s of sounds) map[s.category] = (map[s.category] ?? 0) + 1;
    return map;
  }, [sounds]);

  const fireScrubTick = (idx: number) => {
    if (idx === scrubIdx) return;
    setScrubIdx(idx);
    const now = Date.now();
    if (!muted && now - lastScrubRef.current > 32) {
      lastScrubRef.current = now;
      playUiSound('detent-dial-tick', { volume, pitchJitter: true });
    }
  };

  return (
    <div className="space-y-7">
      <div className="pb-5 border-b border-[var(--ring)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <h2 className="font-display text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] leading-tight text-[var(--ink)]">
              Sound Engineering
            </h2>
            <span className="text-[13px] text-[var(--ink-subtle)] tabular-nums">
              {sounds.length}
            </span>
            {(cat !== 'all' || query.trim()) && (
              <button
                type="button"
                onClick={() => {
                  setCat('all');
                  setQuery('');
                }}
                className="inline-flex items-center gap-0.5 text-[12.5px] font-medium text-[var(--accent-text)] hover:underline cursor-pointer"
              >
                <X className="w-3 h-3" />
                Reset
              </button>
            )}
          </div>
          <p className="text-[13.5px] leading-[1.47] text-[var(--ink-muted)] max-w-[62ch]">
            Live procedural Web Audio clicks, pops, ticks, and chimes — zero MP3 files. Tap to audition, tune envelopes, or copy agent specs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {/* Volume / Mute control */}
          <div className="h-9 px-3 rounded-full bg-[var(--surface-subtle)] flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? 'Unmute UI sounds' : 'Mute UI sounds'}
              className="text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
            >
              {muted ? <VolumeX className="w-3.5 h-3.5 text-red-500" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={muted ? 0 : volume}
              onChange={(e) => {
                const v = Number(e.target.value);
                setVolume(v);
                setMuted(v === 0);
              }}
              aria-label="Sound volume"
              className="w-16 accent-[var(--accent)] cursor-pointer"
            />
          </div>

          <div className="relative flex-1 sm:w-52">
            <Search className="w-3.5 h-3.5 text-[var(--ink-subtle)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter click, chime…"
              aria-label="Filter sounds"
              spellCheck={false}
              className="w-full h-9 pl-8 pr-3 rounded-[10px] bg-[var(--surface-subtle)] text-base sm:text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-subtle)] outline-none focus:ring-2 focus:ring-[var(--accent)]/40"
            />
          </div>
        </div>
      </div>

      {/* Interactive Rapid Detent Scrubber */}
      <div className="rounded-[18px] bg-[var(--surface-subtle)] p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="text-[13px] font-semibold text-[var(--ink)]">
            Rapid detent scrubber
          </div>
          <p className="text-[12px] text-[var(--ink-muted)]">
            Click or slide across ticks to hear natural ±4% pitch variance in action.
          </p>
        </div>
        <div className="flex items-center gap-1.5" role="group" aria-label="Rapid detent scrubber">
          {Array.from({ length: 12 }, (_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setScrubIdx(idx);
                if (!muted) playUiSound('detent-dial-tick', { volume, pitchJitter: true });
              }}
              onPointerEnter={(e) => {
                if (e.buttons === 1) fireScrubTick(idx);
              }}
              className={`w-2.5 sm:w-3 rounded-full transition-all duration-100 cursor-pointer ${
                scrubIdx === idx
                  ? 'h-8 bg-[var(--accent)]'
                  : 'h-5 bg-[var(--ring-strong)] hover:bg-[var(--ink-subtle)]'
              }`}
              aria-label={`Tick ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Category Filter Capsules */}
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter sounds by category">
        <button
          type="button"
          onClick={() => setCat('all')}
          className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-medium transition-colors cursor-pointer ${
            cat === 'all'
              ? 'bg-[var(--ink)] text-[var(--bg)]'
              : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          All <span className="opacity-70 tabular-nums ml-1">{sounds.length}</span>
        </button>
        {SOUND_CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            title={c.description}
            onClick={() => setCat(c.id)}
            className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-medium transition-colors cursor-pointer ${
              cat === c.id
                ? 'bg-[var(--ink)] text-[var(--bg)]'
                : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            {c.label} <span className="opacity-70 tabular-nums ml-1">{counts[c.id] ?? 0}</span>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[18px] bg-[var(--surface-subtle)] py-16 text-center space-y-2">
          <p className="font-display text-lg font-semibold text-[var(--ink)]">No matching sounds</p>
          <p className="text-[13px] text-[var(--ink-muted)]">Clear your search or switch category.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-x-7 gap-y-10">
          {filtered.map((entry) => (
            <SoundCard
              key={entry.id}
              entry={entry}
              volume={volume}
              muted={muted}
              highlighted={highlightedId === entry.id}
              inBrand={selectedSoundIds?.has(entry.id) ?? false}
              onToggleBrand={onToggleBrandSound}
            />
          ))}
        </div>
      )}

      {/* Sound Engineering Principles */}
      <section className="pt-4 space-y-4">
        <div>
          <h3 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
            Sound engineering principles
          </h3>
          <p className="text-[13px] text-[var(--ink-muted)] mt-0.5">
            Four constraints that separate tasteful native audio from annoying web gimmicks.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-5">
          {SOUND_PRINCIPLES.map((p, idx) => (
            <div key={p.title} className="border-t border-[var(--ring)] pt-3.5 space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="text-[13.5px] font-semibold text-[var(--ink)]">{p.title}</h4>
                <span className="font-mono text-[10.5px] text-[var(--ink-subtle)] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="text-[12.5px] leading-[1.5] text-[var(--ink-muted)]">{p.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
