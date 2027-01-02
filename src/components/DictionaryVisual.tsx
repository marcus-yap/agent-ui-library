import { Check, MousePointer2, Trash2, X } from 'lucide-react';

const PANEL = 'rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)]';
const BAD_TEXT = 'text-rose-700 dark:text-rose-300';

export function DictionaryVisual({ id, good }: { id: string; good: boolean }) {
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
                ? 'bg-[var(--accent)] text-[var(--on-accent)] shadow-sm scale-105'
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
            className="rounded-full bg-[var(--accent)] flex items-center justify-center text-[var(--on-accent)] text-[10px] font-mono transition-transform duration-200"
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
            {good ? 'modal: 300' : 'z-index: 9999'}
          </div>
        </div>
      );

    case 'affordance':
      return (
        <div className="flex items-center gap-3">
          <span
            className={`text-[12.5px] font-medium transition-[background-color,color,padding,box-shadow] duration-200 ${
              good
                ? 'px-4 py-2 rounded-full bg-[var(--accent)] text-[var(--on-accent)] shadow-[0_2px_10px_-3px_var(--accent)]'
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
            <span className="font-mono text-[10px]">{good ? '0ms' : '420ms'}</span>
          </span>
        </div>
      );

    case 'fitts-law':
      return (
        <div className="relative w-24 h-28 rounded-[16px] bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden p-2">
          <div
            className={`absolute transition-[background-color,color,width,height] duration-200 rounded-lg flex items-center justify-center text-[9.5px] font-semibold ${
              good
                ? 'inset-x-2 bottom-2 h-8 bg-[var(--accent)] text-[var(--on-accent)]'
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
          <div className="w-9 h-9 rounded-full bg-[var(--surface-hover)] motion-safe:animate-pulse shrink-0" />
          <div className="flex-1 space-y-1.5">
            <div className="h-2.5 w-3/4 rounded bg-[var(--surface-hover)] motion-safe:animate-pulse" />
            <div className="h-2 w-1/2 rounded bg-[var(--surface-subtle)] motion-safe:animate-pulse" />
          </div>
        </div>
      ) : (
        <div className="w-9 h-9 rounded-full border-2 border-[var(--ring-strong)] border-t-[var(--ink)] motion-safe:animate-spin" />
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
              className="w-9 rounded-t-lg border border-white/12 flex items-center justify-center text-[9px] font-mono text-zinc-300"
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
          <span className={`w-2.5 h-2.5 rounded-full ${good ? 'bg-emerald-500' : 'bg-rose-500 motion-safe:animate-bounce'}`} />
        </div>
      );

    case 'empty-state':
      return (
        <div className="w-48 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] p-3 flex flex-col items-center justify-center gap-1.5 text-center">
          {good ? (
            <>
              <span className="text-[11px] font-medium text-[var(--ink)]">No projects yet</span>
              <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent)] text-[var(--on-accent)] text-[10px] font-medium">
                New project
              </span>
            </>
          ) : (
            <span className="text-[11px] text-[var(--ink-subtle)]">No data</span>
          )}
        </div>
      );

    case 'truncation-vs-wrapping':
      return (
        <div className={`${PANEL} w-52 p-3 space-y-2.5 text-left text-[11.5px] leading-snug text-[var(--ink)]`}>
          <div className={`font-medium ${good ? '' : 'truncate'}`}>Payment failed because your card has expired</div>
          <div className="truncate font-mono text-[10.5px] text-[var(--ink-muted)]">
            {good ? 'team-budget…-final.xlsx' : 'team-budget-2026-draft-final.xlsx'}
          </div>
        </div>
      );

    case 'gutter':
      return (
        <div className={`flex h-20 items-stretch ${good ? 'gap-6' : ''}`}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="relative flex" style={{ marginLeft: good || i === 0 ? 0 : [0, 6, 26, 12][i] }}>
              <div className="w-10 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)]" />
              {i < 3 && good && (
                <span className="absolute inset-y-0 left-full w-6 flex items-center justify-center bg-[var(--accent-soft)] text-[10px] font-mono text-[var(--accent-text)]">
                  24
                </span>
              )}
            </div>
          ))}
        </div>
      );

    case 'measure':
      return (
        <div className="w-64 space-y-2">
          <div className="space-y-1.5" style={{ width: good ? '62%' : '100%', marginInline: 'auto' }}>
            <div className={`flex items-center gap-1.5 text-[10.5px] font-mono ${good ? 'text-[var(--accent-text)]' : BAD_TEXT}`}>
              <span className="h-2 w-px bg-current" />
              <span className="h-px flex-1 bg-current" />
              <span>{good ? '65ch' : '140ch'}</span>
              <span className="h-px flex-1 bg-current" />
              <span className="h-2 w-px bg-current" />
            </div>
            {(good ? [100, 94, 98, 91, 97, 58] : [100, 97, 44]).map((w, i) => (
              <div key={i} className="h-1.5 rounded-full bg-[var(--ink)]/25" style={{ width: `${w}%` }} />
            ))}
          </div>
        </div>
      );

    case 'vertical-rhythm': {
      const gaps = good ? [8, 24, 8] : [19, 11, 3];
      return (
        <div className={`${PANEL} w-52 px-3 py-2.5 text-[10px] font-mono`}>
          {[
            'h-2.5 w-2/5 bg-[var(--ink)]/70',
            'h-2 w-4/5 bg-[var(--ink)]/20',
            'h-2.5 w-1/3 bg-[var(--ink)]/70',
            'h-2 w-3/4 bg-[var(--ink)]/20',
          ].map((bar, i) => (
            <div key={bar}>
              <div className={`rounded-sm ${bar}`} />
              {i < 3 && (
                <div className="relative" style={{ height: gaps[i] }}>
                  <span
                    className={`absolute right-0 top-1/2 -translate-y-1/2 leading-none ${good ? 'text-[var(--accent-text)]' : BAD_TEXT}`}
                  >
                    {gaps[i]}px
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      );
    }

    case 'density':
      return (
        <div className={`${PANEL} w-52 h-26 overflow-hidden text-[11px] text-[var(--ink)]`}>
          {[
            ['Invoice 104', '$240.00'],
            ['Invoice 103', '$96.50'],
            ['Invoice 102', '$1,180.00'],
            ['Invoice 101', '$75.00'],
          ]
            .slice(0, good ? 4 : 2)
            .map(([name, amount]) => (
              <div
                key={name}
                className="flex items-center justify-between px-3 border-b border-[var(--ring)] last:border-b-0"
                style={{ height: good ? 26 : 52 }}
              >
                <span>{name}</span>
                <span className="tabular-nums text-[var(--ink-muted)]">{amount}</span>
              </div>
            ))}
        </div>
      );

    case 'sticky-vs-fixed':
      return (
        <div className={`${PANEL} relative w-48 h-26 overflow-hidden text-[11px] text-[var(--ink)]`}>
          <div
            className={`inset-x-0 top-0 h-7 px-3 flex items-center font-semibold ${
              good
                ? 'bg-[var(--surface-hover)]'
                : 'absolute z-10 bg-rose-500/15 text-rose-800 dark:text-rose-200 shadow-[inset_0_0_0_1px_rgba(244,63,94,0.5)] backdrop-blur-[2px]'
            }`}
          >
            {good ? 'Orders' : 'Orders (fixed)'}
          </div>
          {(good ? ['Row 1', 'Row 2', 'Row 3'] : ['Row 1', 'Row 2', 'Row 3', 'Row 4']).map((row) => (
            <div key={row} className="h-[25px] px-3 flex items-center justify-between border-b border-[var(--ring)]">
              {!good && row === 'Row 1' ? <span aria-hidden="true" /> : <span>{row}</span>}
              <span className="h-1.5 w-12 rounded-full bg-[var(--ink)]/15" />
            </div>
          ))}
        </div>
      );

    case 'scrim':
      return (
        <div
          className="relative w-52 h-28 rounded-xl overflow-hidden"
          style={{ background: 'linear-gradient(160deg, #7dd3fc 0%, #e0f2fe 38%, #fef3c7 62%, #d9f99d 100%)' }}
        >
          <span className="absolute right-7 top-4 w-7 h-7 rounded-full bg-amber-300" />
          <svg viewBox="0 0 208 112" className="absolute inset-0 w-full h-full" aria-hidden="true">
            <path d="M0 78 L52 44 L96 76 L136 52 L208 88 V112 H0 Z" fill="#a7d3a0" />
          </svg>
          {good && (
            <span
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to top, rgba(8,20,30,0.86) 0%, rgba(8,20,30,0.8) 32%, rgba(8,20,30,0.5) 52%, rgba(8,20,30,0.18) 72%, rgba(8,20,30,0) 90%)',
              }}
            />
          )}
          <div className="absolute inset-x-3 bottom-2.5 text-left text-white" aria-hidden={!good}>
            <div className="text-[13px] font-semibold leading-tight">Summer trails</div>
            <div className="text-[10.5px]">12 walks near you</div>
          </div>
        </div>
      );

    case 'safe-area':
      return (
        <div className="relative w-40 h-26 rounded-b-[26px] bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] overflow-hidden">
          <div className="p-3 space-y-1.5">
            <div className="h-1.5 w-4/5 rounded-full bg-[var(--ink)]/15" />
            <div className="h-1.5 w-3/5 rounded-full bg-[var(--ink)]/15" />
          </div>
          {good && (
            <div className="absolute inset-x-0 bottom-0 h-[22px] bg-[var(--accent-soft)] border-t border-dashed border-[var(--accent)]/60" />
          )}
          <div
            className="absolute inset-x-3 h-8 rounded-full bg-[var(--accent)] text-[var(--on-accent)] text-[11.5px] font-semibold flex items-center justify-center"
            style={{ bottom: good ? 28 : 2 }}
          >
            Check out
          </div>
          <span
            className={`absolute bottom-[7px] left-1/2 -translate-x-1/2 w-16 h-[4px] rounded-full ${good ? 'bg-[var(--ink)]' : 'bg-[var(--ink)] ring-2 ring-rose-500/70'}`}
          />
        </div>
      );

    case 'container-query': {
      const wide = (
        <div className={`${PANEL} w-36 p-2 flex items-center gap-2`}>
          <span className="w-10 h-10 shrink-0 rounded bg-[var(--accent)]/70" />
          <div className="min-w-0 text-left text-[10.5px] text-[var(--ink)] leading-tight">
            <div className="font-semibold">Oak desk</div>
            <div className="text-[var(--ink-muted)]">In stock</div>
          </div>
        </div>
      );
      return (
        <div className="flex items-start gap-3">
          <div className="space-y-1.5">
            {good ? (
              <div className={`${PANEL} w-20 p-2 space-y-1.5 text-left text-[10.5px] text-[var(--ink)] leading-tight`}>
                <div className="h-8 rounded bg-[var(--accent)]/70" />
                <div className="font-semibold">Oak desk</div>
                <div className="text-[var(--ink-muted)]">In stock</div>
              </div>
            ) : (
              <div className={`${PANEL} w-20 p-2 flex items-center gap-2 overflow-hidden ring-1 ring-rose-500/60`}>
                <span className="w-10 h-10 shrink-0 rounded bg-[var(--accent)]/70" />
                <div className="shrink-0 text-left text-[10.5px] text-[var(--ink)] leading-tight">
                  <div className="font-semibold">Oak desk</div>
                  <div className="text-[var(--ink-muted)]">In stock</div>
                </div>
              </div>
            )}
            <div className="text-[10px] font-mono text-[var(--ink-muted)]">sidebar</div>
          </div>
          <div className="space-y-1.5">
            {wide}
            <div className="text-[10px] font-mono text-[var(--ink-muted)]">main</div>
          </div>
        </div>
      );
    }

    case 'focus-trap':
      return (
        <div className={`${PANEL} relative w-56 h-28 p-2.5 text-[10.5px] text-[var(--ink-muted)] overflow-hidden`}>
          <div className="flex gap-3">
            {['Home', 'Reports', 'Team'].map((label, i) => (
              <span
                key={label}
                className={`px-1 rounded ${!good && i === 1 ? 'outline-2 outline-offset-1 outline-rose-600 dark:outline-rose-400 text-[var(--ink)]' : ''}`}
              >
                {label}
              </span>
            ))}
          </div>
          <div className="absolute inset-x-6 bottom-2.5 rounded-lg bg-[var(--surface-elevated)] shadow-[0_0_0_1px_var(--ring-strong),0_8px_20px_-8px_rgba(0,0,0,0.35)] p-2.5 space-y-2.5 text-left">
            <div className="text-[11.5px] font-semibold text-[var(--ink)]">Rename project</div>
            <div className="flex items-center justify-end gap-2.5 font-medium">
              <span className="mr-auto font-mono text-[10px]">{good ? 'Tab loops' : 'Tab leaks'}</span>
              <span className={`px-2 py-1 rounded-md bg-[var(--surface-hover)] text-[var(--ink)] ${good ? 'outline-2 outline-offset-2 outline-[var(--accent)]' : ''}`}>
                Cancel
              </span>
              <span className="px-2 py-1 rounded-md bg-[var(--ink)] text-[var(--bg)]">Save</span>
            </div>
          </div>
        </div>
      );

    case 'inert':
      return (
        <div className={`${PANEL} w-56 h-26 flex overflow-hidden text-[11px]`}>
          <div className="w-20 bg-[var(--surface-hover)] p-2.5 space-y-2 text-left text-[var(--ink)] font-medium">
            <div>Menu</div>
            <div className="h-1.5 w-10 rounded-full bg-[var(--ink)]/30" />
            <div className="h-1.5 w-12 rounded-full bg-[var(--ink)]/30" />
          </div>
          <div
            className={`flex-1 p-2.5 flex flex-col items-start gap-2 ${
              good ? 'bg-[repeating-linear-gradient(135deg,var(--ring)_0_1px,transparent_1px_7px)]' : ''
            }`}
          >
            <span className="font-mono text-[10px] text-[var(--ink-muted)]">{good ? '<main inert>' : '<main>'}</span>
            {good ? (
              <span className="px-2.5 py-1 rounded-md bg-[var(--surface)] border border-dashed border-[var(--ring-strong)] text-[var(--ink-subtle)]">Delete all</span>
            ) : (
              <span className="relative px-2.5 py-1 rounded-md bg-rose-700 text-white font-medium">
                Delete all
                <MousePointer2 className="absolute -right-2 -bottom-2.5 w-4 h-4 fill-[var(--ink)] text-[var(--surface)]" />
              </span>
            )}
          </div>
        </div>
      );

    case 'focus-ring':
      return (
        <div className="flex flex-col items-center gap-3.5">
          <div className="flex items-center gap-3 text-[11.5px] font-medium text-[var(--ink)]">
            {['Edit', 'Share', 'Archive'].map((label, i) => (
              <span
                key={label}
                className={`px-3 py-1.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] ${
                  good && i === 1 ? 'outline-2 outline-offset-2 outline-[var(--accent)]' : ''
                }`}
              >
                {label}
              </span>
            ))}
          </div>
          <span className="text-[10.5px] text-[var(--ink-muted)]">
            {good ? 'Share has focus' : 'Which one has focus?'}
          </span>
        </div>
      );

    case 'inline-validation':
      return (
        <div className="w-52 text-left space-y-1.5 text-[11.5px]">
          <div className="flex justify-between">
            <span className="font-medium text-[var(--ink)]">Email</span>
            <span className="text-[10.5px] text-[var(--ink-muted)]">{good ? 'Left the field' : 'Still typing'}</span>
          </div>
          <div className="h-8 px-2.5 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1.5px_var(--danger)] flex items-center text-[var(--ink)]">
            {good ? 'sam@example' : 's'}
            {!good && <span className="ml-px w-px h-4 bg-[var(--ink)]" />}
          </div>
          <div className="text-[11px] text-[var(--err)]">
            {good ? 'Add the ending, such as .com' : 'Invalid'}
          </div>
        </div>
      );

    case 'destructive-action':
      return (
        <div className={`${PANEL} w-56 p-3 space-y-3 text-left`}>
          <div className="space-y-0.5">
            <div className="text-[12.5px] font-semibold text-[var(--ink)]">{good ? 'Delete 3 files?' : 'Are you sure?'}</div>
            {good && <div className="text-[11px] text-[var(--ink-muted)]">You cannot get them back.</div>}
          </div>
          <div className="flex justify-end gap-2.5 text-[11.5px] font-medium">
            <span
              className={`px-2.5 py-1.5 rounded-lg bg-[var(--surface-hover)] text-[var(--ink)] ${good ? 'outline-2 outline-offset-2 outline-[var(--ink)]' : ''}`}
            >
              {good ? 'Cancel' : 'No'}
            </span>
            <span
              className={`px-2.5 py-1.5 rounded-lg ${good ? 'bg-[var(--danger)] text-[var(--on-accent)]' : 'bg-[var(--ink)] text-[var(--bg)]'}`}
            >
              {good ? 'Delete 3 files' : 'OK'}
            </span>
          </div>
        </div>
      );

    case 'toast-banner-dialog':
      return good ? (
        <div className="flex gap-3">
          {(
            [
              ['Toast', 'Saved', 'inset-x-3 bottom-1.5 bg-[var(--ink)] text-[var(--bg)]'],
              ['Banner', 'Offline', 'inset-x-0 top-0 rounded-none bg-amber-200 text-amber-950'],
              ['Dialog', 'Delete?', 'inset-x-2 top-5 py-2 bg-[var(--surface-elevated)] text-[var(--ink)] shadow-[0_0_0_1px_var(--ring-strong)]'],
            ] as const
          ).map(([label, text, position]) => (
            <div key={label} className="space-y-1.5 text-center text-[10.5px]">
              <div className={`${PANEL} relative w-[72px] h-20 overflow-hidden ${label === 'Dialog' ? 'bg-[var(--surface-hover)]' : ''}`}>
                <div className={`absolute rounded-md py-0.5 font-medium ${position}`}>{text}</div>
              </div>
              <div className="text-[var(--ink-muted)]">{label}</div>
            </div>
          ))}
        </div>
      ) : (
        <div className="w-52 h-26 rounded-xl bg-[var(--ink)]/25 flex items-center justify-center">
          <div className="w-36 rounded-lg bg-[var(--surface-elevated)] shadow-[0_0_0_1px_var(--ring-strong)] p-2.5 space-y-2 text-center text-[11px] text-[var(--ink)]">
            <div className="font-semibold">Settings saved</div>
            <div className="rounded-md bg-[var(--ink)] text-[var(--bg)] py-1 font-medium">OK</div>
          </div>
        </div>
      );

    case 'stagger':
      return (
        <div className="w-56 space-y-2 text-[10.5px] font-mono text-[var(--ink-muted)]">
          {[0, 40, 80, 120].map((delay, i) => (
            <div key={delay} className="flex items-center gap-2.5">
              <span className="w-11 text-right">Item {i + 1}</span>
              <div className="relative flex-1 h-3.5 border-l border-[var(--ring-strong)]">
                <span
                  className={`absolute inset-y-0 w-16 rounded-sm ${good ? 'bg-[var(--accent)]' : 'bg-rose-500/60'}`}
                  style={{ left: good ? i * 18 : 0 }}
                />
              </div>
              <span className="w-10">{good ? delay : 0}ms</span>
            </div>
          ))}
        </div>
      );

    case 'easing': {
      // Ease-out is cubic-bezier(0.16, 1, 0.3, 1). Dots mark equal time steps of 1/6.
      const travel = good ? [0, 0.69, 0.9, 0.97, 0.99, 1, 1] : [0, 1 / 6, 2 / 6, 3 / 6, 4 / 6, 5 / 6, 1];
      return (
        <div className="flex items-center gap-5">
          <svg viewBox="-3 -3 78 78" className="w-20 h-20 overflow-visible" aria-hidden="true">
            <path d="M0 0 V72 H72" fill="none" stroke="var(--ring-strong)" strokeWidth="1.5" />
            <path
              d={good ? 'M0 72 C 11.5 0, 21.6 0, 72 0' : 'M0 72 L72 0'}
              fill="none"
              stroke={good ? 'var(--accent)' : 'var(--ink-subtle)'}
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          <div className="w-32 space-y-2 text-left">
            <div className="relative h-4">
              {travel.map((x, i) => (
                <span
                  key={i}
                  className={`absolute top-0 w-4 h-4 rounded-full border ${
                    i === travel.length - 1
                      ? good
                        ? 'bg-[var(--accent)] border-transparent'
                        : 'bg-[var(--ink-subtle)] border-transparent'
                      : good
                        ? 'border-[var(--accent)]'
                        : 'border-[var(--ink-subtle)]'
                  }`}
                  style={{ left: `calc(${x} * (100% - 16px))` }}
                />
              ))}
            </div>
            <div className="text-[10.5px] text-[var(--ink-muted)]">{good ? 'Fast start, soft stop' : 'Same speed, hard stop'}</div>
          </div>
        </div>
      );
    }

    case 'debounce-vs-throttle': {
      const keys = [0, 7, 15, 24, 31, 40, 48, 56];
      const rows: [string, number[], string][] = good
        ? [
            ['Events', keys, 'bg-[var(--ink-subtle)]'],
            ['Debounce', [84], 'bg-[var(--accent)]'],
            ['Throttle', [0, 24, 48, 72], 'bg-[var(--accent)]'],
          ]
        : [
            ['Events', keys, 'bg-[var(--ink-subtle)]'],
            ['Requests', keys, 'bg-rose-500'],
          ];
      return (
        <div className="w-60 space-y-3 text-[10.5px] font-mono text-[var(--ink-muted)]">
          {rows.map(([label, ticks, color]) => (
            <div key={label} className="flex items-center gap-2.5">
              <span className="w-[58px] text-right">{label}</span>
              <div className="relative flex-1 h-5 border-b border-[var(--ring-strong)]">
                {ticks.map((x) => (
                  <span key={x} className={`absolute bottom-0 w-[4px] h-4 rounded-t-sm ${color}`} style={{ left: `${x}%` }} />
                ))}
              </div>
              <span className="w-3 tabular-nums">{ticks.length}</span>
            </div>
          ))}
        </div>
      );
    }

    case 'determinate-progress':
      return good ? (
        <div className={`${PANEL} w-52 p-3 space-y-2 text-[11.5px] text-[var(--ink)]`}>
          <div className="flex justify-between gap-2">
            <span className="font-medium">Uploading</span>
            <span className="tabular-nums text-[var(--ink-muted)]">64 of 100 files</span>
          </div>
          <div className="h-2 rounded-full bg-[var(--surface-hover)] overflow-hidden">
            <div className="h-full w-[64%] rounded-full bg-[var(--accent)]" />
          </div>
          <div className="text-right font-medium text-[var(--accent-text)]">Cancel</div>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-2.5 text-[11.5px] text-[var(--ink-muted)]">
          <div className="w-7 h-7 rounded-full border-2 border-[var(--ring-strong)] border-t-[var(--ink)] motion-safe:animate-spin" />
          Please wait…
        </div>
      );

    case 'lazy-loading':
      return (
        <div className="flex items-stretch gap-3">
          <div className="w-32 space-y-1.5 text-[10.5px] font-medium">
            <div
              className={`h-12 rounded-lg flex items-center justify-center ${
                good ? 'bg-[var(--accent)] text-[var(--on-accent)]' : 'border border-dashed border-rose-500/70 text-rose-700 dark:text-rose-300'
              }`}
            >
              {good ? 'Loads first' : 'Waiting'}
            </div>
            <div className="border-t-2 border-dashed border-[var(--ink-subtle)]" />
            <div className="grid grid-cols-2 gap-1.5">
              {[0, 1].map((i) => (
                <div
                  key={i}
                  className={`h-10 rounded-lg flex items-center justify-center ${
                    good ? 'border border-dashed border-[var(--ring-strong)] text-[var(--ink-muted)]' : 'bg-rose-500/15 text-rose-800 dark:text-rose-200'
                  }`}
                >
                  {good ? 'Later' : 'Loaded'}
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-around text-left text-[10px] font-mono text-[var(--ink-muted)]">
            <span>{good ? 'eager' : 'lazy'}</span>
            <span>{good ? 'lazy' : 'eager'}</span>
          </div>
        </div>
      );

    case 'design-token':
      return (
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center gap-2 text-[11.5px] font-medium">
            {['Save', 'Share', 'Print'].map((label, i) => (
              <span
                key={label}
                className="bg-[var(--surface)] text-[var(--ink)] shadow-[0_0_0_1px_var(--ring-strong)]"
                style={good ? { padding: '8px 12px', borderRadius: 8 } : { padding: ['7px 13px', '10px 17px', '5px 9px'][i], borderRadius: [7, 15, 3][i] }}
              >
                {label}
              </span>
            ))}
          </div>
          <span className={`text-[10.5px] font-mono ${good ? 'text-[var(--accent-text)]' : BAD_TEXT}`}>
            {good ? '--space-3, --radius-2' : '13/7px, 17/15px, 9/3px'}
          </span>
        </div>
      );

    case 'accessible-name':
      return (
        <div className="flex items-center gap-3">
          <span className="w-11 h-11 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] flex items-center justify-center text-[var(--ink)]">
            <Trash2 className="w-4.5 h-4.5" aria-hidden="true" />
          </span>
          <div className="text-left space-y-1">
            <div className="text-[10.5px] text-[var(--ink-muted)]">Screen reader says</div>
            <div
              className={`inline-block px-2.5 py-1 rounded-lg rounded-tl-none text-[12px] font-medium ${
                good ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]' : 'bg-rose-500/12 text-rose-700 dark:text-rose-300'
              }`}
            >
              {good ? '“Delete draft, button”' : '“Button”'}
            </div>
          </div>
        </div>
      );

    case 'contrast-ratio':
      return (
        <div className={`${PANEL} w-52 px-3.5 py-3 flex items-center justify-between gap-3`}>
          {/* A picture of text: the weak sample is the subject here, not content to read. */}
          <svg
            role="img"
            aria-label={good ? 'Text that is easy to read' : 'Text that is hard to read'}
            viewBox="0 0 92 34"
            className={`w-[92px] h-[34px] ${good ? 'fill-[var(--ink-muted)]' : 'fill-[#a8a8b0] dark:fill-[#5b5b64]'}`}
          >
            <text y="13" fontSize="13" fontWeight="500">Due 14 March</text>
            <text y="30" fontSize="11.5">Invoice 104</text>
          </svg>
          <span className={`text-[13px] font-mono font-semibold tabular-nums ${good ? 'text-[var(--ok)]' : 'text-[var(--err)]'}`}>
            {good ? '6.7:1' : '2.4:1'}
          </span>
        </div>
      );

    case 'color-only-signal':
      return (
        <div className={`${PANEL} w-48 text-[11.5px] text-[var(--ink)]`}>
          {(
            [
              ['Build', true],
              ['Tests', false],
              ['Deploy', true],
            ] as const
          ).map(([label, passed]) => (
            <div key={label} className="h-8 px-3 flex items-center justify-between border-b border-[var(--ring)] last:border-b-0">
              <span>{label}</span>
              {good ? (
                <span className={`inline-flex items-center gap-1 font-medium ${passed ? 'text-[var(--ok)]' : 'text-[var(--err)]'}`}>
                  {passed ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                  {passed ? 'Passed' : 'Failed'}
                </span>
              ) : (
                <span className={`w-2.5 h-2.5 rounded-full ${passed ? 'bg-emerald-600' : 'bg-rose-600'}`} />
              )}
            </div>
          ))}
        </div>
      );

    default:
      return null;
  }
}
