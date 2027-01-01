import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';
import type { DictionaryCategoryId, DictionaryEntry } from '../types/catalog';
import { DICTIONARY_CATEGORIES } from '../data/dictionary';
import { rankDictionary } from '../utils/smartSearch';
import { ClearableSearchInput } from './ClearableSearchInput';

interface DictionaryViewProps {
  entries: DictionaryEntry[];
  focusedTermId?: string | null;
  onOpenPattern?: (id: string) => void;
  onOpenFoundation?: (id: string) => void;
}

function CopyPromptPill({ text }: { text: string }) {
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
      className="h-7 px-2.5 rounded-full bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[11.5px] font-medium text-[var(--ink)] inline-flex items-center gap-1.5 active:scale-[0.97] transition-[background-color,transform] duration-150 cursor-pointer shrink-0"
    >
      <span className="relative w-3 h-3 flex items-center justify-center shrink-0">
        <Copy
          className={`w-3 h-3 absolute transition-[opacity,transform,filter] duration-[180ms] ease-out ${
            copied ? 'opacity-0 scale-75 blur-[3px]' : 'opacity-100 scale-100 blur-0'
          }`}
        />
        <Check
          className={`w-3 h-3 absolute text-emerald-700 dark:text-emerald-400 transition-[opacity,transform,filter] duration-[180ms] ease-out ${
            copied ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-75 blur-[3px]'
          }`}
        />
      </span>
      <span className={copied ? 'text-emerald-700 dark:text-emerald-400' : ''}>
        {copied ? 'Copied' : 'Copy prompt'}
      </span>
    </button>
  );
}

function DictionaryVisual({ id, good }: { id: string; good: boolean }) {
  switch (id) {
    case 'optical-center':
      return (
        <div className="flex items-center gap-4">
          <div className="relative w-16 h-16 rounded-full bg-[var(--ink)] text-[var(--bg)] flex items-center justify-center shadow-sm">
            <span
              className="pointer-events-none absolute inset-0 rounded-full border border-dashed border-white/25"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute top-0 bottom-0 left-1/2 w-px bg-rose-400/50"
              aria-hidden="true"
            />
            <svg
              viewBox="0 0 24 24"
              className="w-7 h-7 fill-current transition-transform duration-200 ease-out"
              style={{ transform: good ? 'translateX(3px)' : 'translateX(0px)' }}
            >
              <polygon points="6,4 20,12 6,20" />
            </svg>
          </div>
          <div className="text-[11px] font-mono text-[var(--ink-muted)]">
            {good ? 'translateX(+1/6)' : 'translateX(0)'}
          </div>
        </div>
      );

    case 'gaze-cueing':
      return (
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 rounded-full bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex items-center justify-center gap-2.5">
            {[0, 1].map((i) => (
              <span key={i} className="w-3.5 h-3.5 rounded-full bg-[var(--surface-subtle)] border border-[var(--ring-strong)] flex items-center justify-center overflow-hidden">
                <span
                  className="w-2 h-2 rounded-full bg-[var(--ink)] transition-transform duration-300 ease-out"
                  style={{ transform: good ? 'translateX(3px)' : 'translateX(-3px)' }}
                />
              </span>
            ))}
          </div>
          <span
            className={`px-3.5 py-2 rounded-full text-[11.5px] font-semibold transition-[transform,background-color,color,box-shadow] duration-200 ${
              good
                ? 'bg-[var(--accent)] text-white shadow-sm scale-105'
                : 'bg-[var(--surface)] text-[var(--ink-muted)] border border-[var(--ring)]'
            }`}
          >
            Start
          </span>
        </div>
      );

    case 'concentric-radius':
      return (
        <div
          className="w-36 h-24 p-3 bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex items-stretch transition-[box-shadow,background-color] duration-200"
          style={{ borderRadius: '24px' }}
        >
          <div
            className={`flex-1 flex items-center justify-center text-[10.5px] font-mono transition-[border-radius,background-color,color] duration-200 ${
              good
                ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                : 'bg-rose-500/12 text-rose-700 dark:text-rose-300'
            }`}
            style={{ borderRadius: good ? '12px' : '24px' }}
          >
            {good ? '24 - 12 = 12' : '24 / 24'}
          </div>
        </div>
      );

    case 'visual-hierarchy':
      return (
        <div className="w-48 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] p-3.5 space-y-1.5 text-left">
          <div
            className={`transition-[font-size,color,font-weight] duration-200 ${
              good
                ? 'text-[19px] font-bold tracking-[-0.025em] text-[var(--ink)] leading-tight'
                : 'text-[12px] font-semibold text-[var(--ink-muted)]'
            }`}
          >
            $49
          </div>
          <div className={`text-[11px] transition-colors ${good ? 'text-[var(--ink-muted)]' : 'text-[12px] font-semibold text-[var(--ink-muted)]'}`}>
            Pro team workspace
          </div>
          <div className={`text-[10px] ${good ? 'text-[var(--ink-subtle)]' : 'text-[12px] font-semibold text-[var(--ink-muted)]'}`}>
            Billed annually
          </div>
        </div>
      );

    case 'negative-space':
      return (
        <div className={`w-48 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] transition-[padding] duration-200 ${good ? 'p-4 space-y-3' : 'p-1.5 space-y-0'}`}>
          {['Overview', 'Activity', 'Billing'].map((label, idx) => (
            <div
              key={label}
              className={`text-[11.5px] font-medium text-[var(--ink)] transition-[padding,background-color] duration-200 ${
                good
                  ? ''
                  : `px-2 py-1.5 ${idx < 2 ? 'border-b border-[var(--ring-strong)]' : ''} bg-[var(--surface-subtle)]/50`
              }`}
            >
              {label}
            </div>
          ))}
        </div>
      );

    case 'hairline-border':
      return (
        <div
          className={`w-44 h-20 rounded-2xl bg-[var(--surface)] flex items-center justify-center text-[11px] font-mono transition-[box-shadow,border-color,color] duration-200 ${
            good
              ? 'shadow-[0_0_0_1px_var(--ring)] text-[var(--ink)]'
              : 'border-2 border-zinc-400 dark:border-zinc-500 text-[var(--ink-muted)]'
          }`}
        >
          {good ? 'rgba alpha 1px' : '2px solid gray'}
        </div>
      );

    case 'aspect-ratio-lock':
      return (
        <div className="w-40 h-24 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden flex items-center justify-center">
          <div
            className="rounded-full bg-[var(--accent)]/85 flex items-center justify-center text-white text-[10px] font-mono transition-transform duration-200"
            style={{
              width: '54px',
              height: '54px',
              transform: good ? 'scale(1, 1)' : 'scale(1.85, 0.72)',
            }}
          >
            {good ? '1:1' : 'skew'}
          </div>
        </div>
      );

    case 'stacking-scale':
      return (
        <div className="relative w-44 h-24 flex items-center justify-center">
          <div className="absolute left-3 top-4 w-24 h-12 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex items-end p-1.5 text-[9.5px] font-mono text-[var(--ink-subtle)]">
            z-10
          </div>
          <div
            className={`absolute right-3 bottom-3 w-28 h-12 rounded-lg flex items-center justify-center text-[10px] font-mono font-semibold shadow-md transition-[background-color,color,border-color] duration-200 ${
              good
                ? 'bg-[var(--ink)] text-[var(--bg)] z-20'
                : 'bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-500/40 z-0'
            }`}
          >
            {good ? 'modal: z-50' : 'z-index: 9999'}
          </div>
        </div>
      );

    case 'affordance':
      return (
        <div className="flex items-center gap-3">
          <span
            className={`text-[12.5px] font-medium transition-[background-color,color,padding,box-shadow] duration-200 ${
              good
                ? 'px-4 py-2 rounded-full bg-[var(--accent)] text-white shadow-[0_2px_10px_-3px_var(--accent)]'
                : 'text-[var(--ink-muted)]'
            }`}
          >
            Continue
          </span>
        </div>
      );

    case 'signifier':
      return (
        <div className="w-48 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] px-3 py-2.5 flex items-center justify-between text-[12px] text-[var(--ink)]">
          <div className="flex items-center gap-2">
            {good && (
              <span className="grid grid-cols-2 gap-[2px] opacity-55" aria-hidden="true">
                {Array.from({ length: 6 }, (_, i) => (
                  <span key={i} className="w-1 h-1 rounded-full bg-[var(--ink)]" />
                ))}
              </span>
            )}
            <span className="font-medium">Reorder item</span>
          </div>
          <span className="text-[10px] font-mono text-[var(--ink-subtle)]">{good ? 'drag' : '?'}</span>
        </div>
      );

    case 'progressive-disclosure':
      return (
        <div className="w-48 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] p-3 space-y-1.5 text-[10.5px]">
          <div className="h-4 rounded bg-[var(--surface-subtle)] px-2 flex items-center text-[var(--ink)] font-medium">Name</div>
          <div className="h-4 rounded bg-[var(--surface-subtle)] px-2 flex items-center text-[var(--ink)] font-medium">Email</div>
          {good ? (
            <div className="pt-0.5 text-[var(--accent-text)] font-medium">Advanced ▾</div>
          ) : (
            <div className="grid grid-cols-2 gap-1 pt-0.5">
              {['SMTP', 'TLS', 'Retry', 'TTL', 'CIDR', 'Hook'].map((f) => (
                <span key={f} className="px-1.5 py-0.5 rounded bg-[var(--surface-subtle)] text-[var(--ink-subtle)] font-mono">
                  {f}
                </span>
              ))}
            </div>
          )}
        </div>
      );

    case 'hit-slop':
      return (
        <div className="flex items-center gap-3">
          <div
            className={`relative flex items-center justify-center rounded-xl transition-[width,height,background-color,border-color] duration-200 ${
              good
                ? 'w-12 h-12 bg-[var(--accent-soft)] border border-dashed border-[var(--accent)]/60'
                : 'w-5 h-5 bg-rose-500/15 border border-rose-500/50'
            }`}
          >
            <X className="w-3.5 h-3.5 text-[var(--ink)]" />
          </div>
          <span className="text-[11px] font-mono text-[var(--ink-muted)]">
            {good ? '44x44pt' : '20x20px'}
          </span>
        </div>
      );

    case 'optimistic-ui':
      return (
        <div className="flex items-center gap-3">
          <span
            className={`px-3.5 py-2 rounded-full text-[12px] font-medium inline-flex items-center gap-1.5 transition-[background-color,color,box-shadow] duration-150 ${
              good
                ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                : 'bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[var(--ink-muted)]'
            }`}
          >
            <span>{good ? 'Saved' : 'Saving…'}</span>
            <span className="font-mono text-[10px] opacity-75">{good ? '0ms' : '420ms'}</span>
          </span>
        </div>
      );

    case 'fitts-law':
      return (
        <div className="relative w-24 h-28 rounded-[16px] bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden p-2">
          <div
            className={`absolute transition-[background-color,color,width,height] duration-200 rounded-lg flex items-center justify-center text-[9.5px] font-semibold ${
              good
                ? 'inset-x-2 bottom-2 h-8 bg-[var(--accent)] text-white'
                : 'top-2 left-2 w-8 h-4 bg-rose-500/20 text-rose-700 dark:text-rose-300'
            }`}
          >
            {good ? 'Buy' : 'ok'}
          </div>
        </div>
      );

    case 'rubber-banding':
      return (
        <div className="w-36 h-24 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden p-2">
          <div
            className="space-y-1.5 transition-transform duration-300 ease-out"
            style={{ transform: good ? 'translateY(14px)' : 'translateY(0px)' }}
          >
            <div className="h-5 rounded bg-[var(--accent-soft)] px-2 flex items-center text-[10px] font-medium text-[var(--accent-text)]">
              {good ? 'Edge stretch 0.5x' : 'Hard stop'}
            </div>
            <div className="h-5 rounded bg-[var(--surface-subtle)]" />
            <div className="h-5 rounded bg-[var(--surface-subtle)]" />
          </div>
        </div>
      );

    case 'open-graph':
      return good ? (
        <div className="w-48 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden">
          <div className="h-14 bg-gradient-to-br from-[var(--accent)]/80 to-indigo-500/60 flex items-center justify-center text-white text-[11px] font-semibold">
            1200 x 630 preview
          </div>
          <div className="p-2 text-left">
            <div className="text-[11px] font-semibold text-[var(--ink)] truncate">ui.md — UI Craft</div>
            <div className="text-[9.5px] font-mono text-[var(--ink-subtle)]">uimd.dev</div>
          </div>
        </div>
      ) : (
        <div className="px-3 py-2 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[11px] font-mono text-[var(--accent-text)] underline">
          https://uimd.dev
        </div>
      );

    case 'hidpi-images':
      return (
        <div className="flex items-center gap-3">
          <div
            className={`w-16 h-16 rounded-2xl bg-[var(--ink)] text-[var(--bg)] flex items-center justify-center font-display text-[22px] font-bold transition-[filter,opacity] duration-200 ${
              good ? '' : 'blur-[1.6px] opacity-80'
            }`}
          >
            Aa
          </div>
          <span className="text-[11px] font-mono text-[var(--ink-muted)]">
            {good ? '2x / 3x' : '1x low'}
          </span>
        </div>
      );

    case 'blurhash':
      return (
        <div
          className="w-44 h-24 rounded-xl overflow-hidden flex items-center justify-center transition-[background,box-shadow] duration-300"
          style={{
            background: good
              ? 'radial-gradient(circle at 22% 30%, #f59e0b 0%, transparent 55%), radial-gradient(circle at 78% 68%, #3b82f6 0%, transparent 60%), #1e293b'
              : 'var(--surface)',
            boxShadow: '0 0 0 1px var(--ring-strong)',
          }}
        >
          <span className={`text-[10.5px] font-mono ${good ? 'text-white font-semibold' : 'text-[var(--ink-subtle)]'}`}>
            {good ? 'LGF5]+Yk' : 'blank frame'}
          </span>
        </div>
      );

    case 'layout-shift':
      return (
        <div className="w-48 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] p-2.5 space-y-1.5 text-left overflow-hidden">
          <div
            className={`rounded text-[9.5px] font-mono flex items-center px-2 transition-[height,background-color,color] duration-200 ${
              good
                ? 'h-7 bg-[var(--accent-soft)] text-[var(--accent-text)]'
                : 'h-2 bg-rose-500/20 text-transparent'
            }`}
          >
            {good ? 'Reserved slot' : 'banner'}
          </div>
          <div
            className="space-y-1 transition-transform duration-200"
            style={{ transform: good ? 'translateY(0)' : 'translateY(10px)' }}
          >
            <div className="h-2 w-4/5 rounded bg-[var(--ink)]/20" />
            <div className="h-2 w-3/5 rounded bg-[var(--ink)]/12" />
          </div>
        </div>
      );

    case 'skeleton-screen':
      return good ? (
        <div className="w-48 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] p-3 flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-[var(--surface-hover)] animate-pulse shrink-0" />
          <div className="flex-1 space-y-1.5">
            <div className="h-2.5 w-3/4 rounded bg-[var(--surface-hover)] animate-pulse" />
            <div className="h-2 w-1/2 rounded bg-[var(--surface-subtle)] animate-pulse" />
          </div>
        </div>
      ) : (
        <div className="w-9 h-9 rounded-full border-2 border-[var(--ring-strong)] border-t-[var(--ink)] animate-spin" />
      );

    case 'compositor-properties':
      return (
        <div className="w-44 h-16 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] px-3 flex items-center justify-between">
          <span className={`px-2.5 py-1 rounded-md text-[10.5px] font-mono font-semibold ${good ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300' : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'}`}>
            {good ? 'transform' : 'left / width'}
          </span>
          <span className="text-[11px] font-mono text-[var(--ink-subtle)]">{good ? '60fps' : 'reflow'}</span>
        </div>
      );

    case 'microcopy':
      return (
        <div className="flex items-center gap-2">
          <span
            className={`px-4 py-2 rounded-full text-[12px] font-semibold transition-[background-color,color,border-color] duration-200 ${
              good
                ? 'bg-[var(--ink)] text-[var(--bg)]'
                : 'bg-[var(--surface)] text-[var(--ink-muted)] border border-[var(--ring-strong)]'
            }`}
          >
            {good ? 'Save draft' : 'Submit'}
          </span>
        </div>
      );

    case 'front-loading':
      return (
        <div className="w-48 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] px-3.5 py-3 text-left text-[12px]">
          {good ? (
            <>
              <span className="font-semibold text-[var(--ink)]">Export PDF</span>{' '}
              <span className="text-[var(--ink-subtle)]">report</span>
            </>
          ) : (
            <span className="text-[var(--ink-muted)]">Click here to export a PDF</span>
          )}
        </div>
      );

    case 'semantic-tokens':
      return (
        <div className="w-48 rounded-xl p-3 bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] font-mono text-[10.5px] text-left space-y-1">
          <div className="text-[var(--ink-muted)]">
            bg: <span className={good ? 'text-[var(--accent-text)] font-semibold' : 'text-rose-600 dark:text-rose-400'}>{good ? 'var(--surface)' : '#FFFFFF'}</span>
          </div>
          <div className="text-[var(--ink-muted)]">
            ink: <span className={good ? 'text-[var(--accent-text)] font-semibold' : 'text-rose-600 dark:text-rose-400'}>{good ? 'var(--ink)' : '#111111'}</span>
          </div>
        </div>
      );

    case 'tabular-numerals':
      return (
        <div className={`w-44 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] p-3 font-mono text-[14px] text-[var(--ink)] text-right leading-snug ${good ? 'tabular-nums' : ''}`}>
          <div>1,111.00</div>
          <div>8,888.88</div>
        </div>
      );

    case 'elevation-ladder':
      return (
        <div className="flex items-end gap-1.5">
          {(good ? ['#121212', '#1e1e1e', '#2d2d2d', '#3e3e44'] : ['#000000', '#000000', '#000000', '#000000']).map((bg, i) => (
            <div
              key={i}
              className="w-9 rounded-t-lg border border-white/12 flex items-center justify-center text-[9px] font-mono text-zinc-400"
              style={{ backgroundColor: bg, height: `${30 + i * 13}px` }}
            >
              L{i}
            </div>
          ))}
        </div>
      );

    case 'reduced-motion':
      return (
        <div className="w-44 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] p-3 flex items-center justify-between text-[11px] font-mono">
          <span className="text-[var(--ink)]">{good ? 'opacity 120ms' : 'bounce 800ms'}</span>
          <span className={`w-2.5 h-2.5 rounded-full ${good ? 'bg-emerald-500' : 'bg-rose-500 animate-bounce'}`} />
        </div>
      );

    case 'empty-state':
      return (
        <div className="w-48 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] p-3 flex flex-col items-center justify-center gap-1.5 text-center">
          {good ? (
            <>
              <span className="text-[11px] font-medium text-[var(--ink)]">No projects yet</span>
              <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent)] text-white text-[10px] font-medium">
                New project
              </span>
            </>
          ) : (
            <span className="text-[11px] text-[var(--ink-subtle)]">No data</span>
          )}
        </div>
      );

    default:
      return null;
  }
}

function DictionaryCard({
  entry,
  highlighted = false,
  onOpenPattern,
  onOpenFoundation,
}: {
  entry: DictionaryEntry;
  highlighted?: boolean;
  onOpenPattern?: (id: string) => void;
  onOpenFoundation?: (id: string) => void;
}) {
  const [mode, setMode] = useState<'bad' | 'good'>('good');
  const isGood = mode === 'good';

  return (
    <article
      id={`dict-${entry.id}`}
      className={`group flex flex-col gap-3 min-w-0 rounded-[18px] scroll-mt-24 ${highlighted ? 'focus-highlight' : ''}`}
    >
      <div
        onClick={() => setMode((m) => (m === 'good' ? 'bad' : 'good'))}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setMode((m) => (m === 'good' ? 'bad' : 'good'));
          }
        }}
        aria-label={`${entry.term}: toggle ${entry.badLabel} vs ${entry.goodLabel}`}
        className="relative h-48 rounded-[18px] specimen-stage p-4 flex flex-col items-center justify-center overflow-hidden cursor-pointer"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute top-3 right-3 inline-flex items-center p-[2px] rounded-full bg-[var(--surface)]/92 backdrop-blur-sm shadow-[0_0_0_1px_var(--ring)] text-[10.5px] font-medium"
        >
          <button
            type="button"
            onClick={() => setMode('bad')}
            className={`px-2 py-0.5 rounded-full transition-colors cursor-pointer ${
              !isGood ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300' : 'text-[var(--ink-subtle)] hover:text-[var(--ink)]'
            }`}
          >
            {entry.badLabel}
          </button>
          <button
            type="button"
            onClick={() => setMode('good')}
            className={`px-2 py-0.5 rounded-full transition-colors cursor-pointer ${
              isGood ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]' : 'text-[var(--ink-subtle)] hover:text-[var(--ink)]'
            }`}
          >
            {entry.goodLabel}
          </button>
        </div>

        <DictionaryVisual id={entry.id} good={isGood} />

        <span className="absolute bottom-2.5 right-3 text-[10px] text-[var(--ink-subtle)] opacity-0 group-hover:opacity-85 transition-opacity pointer-events-none">
          Click to compare
        </span>
      </div>

      <div className="flex flex-col gap-1.5 px-0.5">
        <div className="flex flex-wrap items-baseline gap-1.5 text-[14px] leading-snug">
          <span className="line-through text-[var(--ink-subtle)] opacity-70 text-[12.5px]">
            &ldquo;{entry.vaguePrompt}&rdquo;
          </span>
          <span aria-hidden="true" className="text-[var(--ink-subtle)] text-[12px]">→</span>
          <h3 className="font-display text-[15px] font-semibold tracking-[-0.015em] text-[var(--ink)]">
            {entry.term}
          </h3>
        </div>

        <p className="text-[13px] leading-[1.45] text-[var(--ink-muted)] line-clamp-1">
          {entry.shortDef}
        </p>

        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <CopyPromptPill text={entry.prompt} />
          {entry.relatedPatternId && onOpenPattern && (
            <button
              type="button"
              onClick={() => onOpenPattern(entry.relatedPatternId!)}
              className="h-7 px-2.5 rounded-full hover:bg-[var(--surface-subtle)] text-[11.5px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] inline-flex items-center gap-0.5 transition-colors cursor-pointer"
            >
              <span>Pattern</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          )}
          {entry.relatedFoundationId && onOpenFoundation && (
            <button
              type="button"
              onClick={() => onOpenFoundation(entry.relatedFoundationId!)}
              className="h-7 px-2.5 rounded-full hover:bg-[var(--surface-subtle)] text-[11.5px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] inline-flex items-center gap-0.5 transition-colors cursor-pointer"
            >
              <span>Guide</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export function DictionaryView({
  entries,
  focusedTermId,
  onOpenPattern,
  onOpenFoundation,
}: DictionaryViewProps) {
  const [cat, setCat] = useState<'all' | DictionaryCategoryId>('all');
  const [query, setQuery] = useState('');
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  useEffect(() => {
    if (!focusedTermId) return;
    setCat('all');
    setQuery('');
    setHighlightedId(focusedTermId);
    const scrollTarget = () => {
      const el = document.getElementById(`dict-${focusedTermId}`);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    };
    const r1 = window.requestAnimationFrame(() => window.requestAnimationFrame(scrollTarget));
    const t1 = window.setTimeout(scrollTarget, 180);
    const tClear = window.setTimeout(
      () => setHighlightedId((curr) => (curr === focusedTermId ? null : curr)),
      1400,
    );
    return () => {
      window.cancelAnimationFrame(r1);
      window.clearTimeout(t1);
      window.clearTimeout(tClear);
    };
  }, [focusedTermId]);

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const e of entries) map[e.category] = (map[e.category] ?? 0) + 1;
    return map;
  }, [entries]);

  const filtered = useMemo(() => {
    const scoped = cat === 'all' ? entries : entries.filter((e) => e.category === cat);
    return rankDictionary(scoped, query).map((m) => m.item);
  }, [entries, cat, query]);

  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-[var(--ring)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <h2 className="font-display text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] leading-tight text-[var(--ink)]">
              UI/UX Dictionary
            </h2>
            <span className="text-[13px] text-[var(--ink-subtle)] tabular-nums">
              {cat !== 'all' || query.trim() ? `${filtered.length} of ${entries.length}` : entries.length}
            </span>
          </div>
          <p className="text-[13.5px] text-[var(--ink-muted)]">
            Use the exact word, not &ldquo;make it pop&rdquo;.
          </p>
        </div>

        <ClearableSearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search term or vague phrase…"
          ariaLabel="Search dictionary"
          className="h-9 w-full sm:w-64 shrink-0"
        />
      </div>

      {/* Single Level-2 category strip */}
      <div className="overflow-x-auto demo-no-scrollbar pb-1">
        <div className="flex items-center gap-1.5 min-w-max">
          <button
            type="button"
            onClick={() => setCat('all')}
            className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              cat === 'all'
                ? 'bg-[var(--ink)] text-[var(--bg)]'
                : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            All <span className={`text-[11px] tabular-nums ml-0.5 ${cat === 'all' ? 'opacity-75' : 'text-[var(--ink-subtle)]'}`}>{entries.length}</span>
          </button>
          {DICTIONARY_CATEGORIES.map((c) => {
            const active = cat === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setCat(c.id)}
                className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[var(--ink)] text-[var(--bg)]'
                    : 'bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {c.label}{' '}
                <span className={`text-[11px] tabular-nums ml-0.5 ${active ? 'opacity-75' : 'text-[var(--ink-subtle)]'}`}>
                  {counts[c.id] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[18px] bg-[var(--surface-subtle)] py-16 text-center space-y-2.5">
          <p className="font-display text-lg font-semibold text-[var(--ink)]">No matching terms</p>
          <p className="text-[13px] text-[var(--ink-muted)]">Try searching &ldquo;optical&rdquo; or &ldquo;make it pop&rdquo;.</p>
          <button
            type="button"
            onClick={() => {
              setCat('all');
              setQuery('');
            }}
            className="mt-2 px-4 py-1.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-medium cursor-pointer"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-9">
          {filtered.map((entry) => (
            <DictionaryCard
              key={entry.id}
              entry={entry}
              highlighted={highlightedId === entry.id}
              onOpenPattern={onOpenPattern}
              onOpenFoundation={onOpenFoundation}
            />
          ))}
        </div>
      )}
    </div>
  );
}
