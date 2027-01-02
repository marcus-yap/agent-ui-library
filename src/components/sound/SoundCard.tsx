import { useRef, useState } from 'react';
import { ChevronDown, Code2, Play } from 'lucide-react';
import type { SoundEntry } from '../../types/catalog';
import { playUiSound } from '../../utils/uiSoundEngine';
import { BrandToggleButton } from '../BrandToggleButton';
import { CopyButton } from '../CopyButton';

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

type Variant = 'on' | 'off' | 'slop' | 'crafted';

interface SoundControlsProps {
  entry: SoundEntry;
  muted: boolean;
  onPlay: (variant?: Variant, pitchJitter?: boolean) => void;
}

/** The control that plays the sound: a toggle, detent ticks, a slop comparison, or a plain button. */
function SoundControls({ entry, muted, onPlay }: SoundControlsProps) {
  const [toggleOn, setToggleOn] = useState(false);
  const [activeTick, setActiveTick] = useState(2);

  if (entry.preset === 'soft-toggle-pop') {
    return (
      <div className="flex items-center gap-3">
        <button
          type="button"
          role="switch"
          aria-checked={toggleOn}
          aria-label={`Play toggle ${toggleOn ? 'off' : 'on'} sound`}
          onClick={() => {
            const next = !toggleOn;
            setToggleOn(next);
            onPlay(next ? 'on' : 'off', false);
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
    );
  }
  if (entry.preset === 'detent-dial-tick') {
    return (
      <div className="flex items-center gap-1.5" role="group" aria-label="Detent ticks">
        {[0, 1, 2, 3, 4].map((step) => (
          <button
            key={step}
            type="button"
            onClick={() => {
              setActiveTick(step);
              onPlay(undefined, true);
            }}
            className={`w-8 h-8 rounded-full text-[11px] font-mono tabular-nums transition-[background-color,color,box-shadow,transform] duration-150 cursor-pointer active:scale-95 ${
              activeTick === step
                ? 'bg-[var(--accent)] text-[var(--on-accent)] shadow-sm'
                : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)] hover:text-[var(--ink)]'
            }`}
          >
            {step + 1}
          </button>
        ))}
      </div>
    );
  }
  if (entry.isAntiPattern) {
    return (
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPlay('slop', false)}
          className="h-8 px-3 rounded-full bg-red-500/12 text-red-700 dark:text-red-400 hover:bg-red-500/20 text-[12px] font-medium inline-flex items-center gap-1.5 active:scale-95 transition cursor-pointer"
        >
          <Play className="w-3 h-3 fill-current" />
          Play Slop
        </button>
        <button
          type="button"
          onClick={() => onPlay('crafted', true)}
          className="h-8 px-3 rounded-full bg-emerald-500/12 text-emerald-800 dark:text-emerald-400 hover:bg-emerald-500/20 text-[12px] font-medium inline-flex items-center gap-1.5 active:scale-95 transition cursor-pointer"
        >
          <Play className="w-3 h-3 fill-current" />
          Play Crafted
        </button>
      </div>
    );
  }
  return (
    <button
      type="button"
      onClick={() => onPlay(undefined, true)}
      className="h-9 px-4 rounded-full bg-[var(--ink)] text-[var(--bg)] text-[12.5px] font-medium inline-flex items-center gap-1.5 hover:opacity-90 active:scale-[0.96] transition cursor-pointer shadow-sm"
    >
      <Play className="w-3.5 h-3.5 fill-current" />
      {muted ? 'Muted' : 'Play'}
    </button>
  );
}

interface SoundCardProps {
  entry: SoundEntry;
  volume: number;
  muted: boolean;
  highlighted: boolean;
  inBrand: boolean;
  onToggleBrand?: (id: string) => void;
}

export function SoundCard({ entry, volume, muted, highlighted, inBrand, onToggleBrand }: SoundCardProps) {
  const [playing, setPlaying] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const timerRef = useRef<number | null>(null);

  const pulse = () => {
    setPlaying(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setPlaying(false), 320);
  };

  const trigger = (variant?: Variant, pitchJitter = true) => {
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

        <SoundControls entry={entry} muted={muted} onPlay={trigger} />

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
          <CopyButton text={entry.prompt} label="Copy prompt" />
          <CopyButton text={entry.codeSnippet} label="Copy Web Audio" doneLabel="Code copied" />
          {onToggleBrand && <BrandToggleButton selected={inBrand} onClick={() => onToggleBrand(entry.id)} />}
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
            <pre tabIndex={0} className="p-3 rounded-xl bg-[#1d1d1f] text-[#f5f5f7] font-mono text-[11px] leading-[1.55] overflow-x-auto">
              <code>{entry.codeSnippet}</code>
            </pre>
          </div>
        )}
      </div>
    </article>
  );
}
