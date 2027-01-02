import { useState } from 'react';
import { Home, Inbox, Search } from 'lucide-react';

/** Apple HIG & Liquid Glass. */
export function AppleHigWidget() {
  const [reduceTransparency, setReduceTransparency] = useState(false);
  const [typeScale, setTypeScale] = useState<'large-title' | 'body' | 'caption'>('body');

  const specs = {
    'large-title': { label: 'Large Title · 34pt Bold', cls: 'text-[26px] font-bold tracking-[-0.03em] leading-tight' },
    body: { label: 'Body · 17pt Regular (baseline)', cls: 'text-[17px] font-normal leading-snug' },
    caption: { label: 'Caption 2 · 11pt floor (iOS)', cls: 'text-[11px] font-medium leading-tight' },
  };

  return (
    <div className="rounded-xl bg-[var(--stage)] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-semibold text-[var(--ink)]">
          Control layer (glass) vs. Content layer (solid)
        </span>
        <button
          type="button"
          onClick={() => setReduceTransparency((v) => !v)}
          className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition cursor-pointer ${
            reduceTransparency
              ? 'bg-[var(--ink)] text-[var(--bg)]'
              : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring-strong)]'
          }`}
        >
          Reduce Transparency: {reduceTransparency ? 'ON' : 'OFF'}
        </button>
      </div>

      {/* Simulated iOS scrolling screen */}
      <div className="relative h-40 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-500/20 via-slate-200/60 to-amber-500/20 dark:from-blue-950/60 dark:via-zinc-900 dark:to-indigo-950/40 p-3 flex flex-col gap-2">
        <div className="rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] p-2.5">
          <div className="text-[10px] font-medium text-[var(--accent-text)]">Content Layer · Solid surface</div>
          <div className={`text-[var(--ink)] mt-0.5 truncate ${specs[typeScale].cls}`}>
            Inbox summary
          </div>
        </div>
        <div className="rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] p-2.5 text-[11px] text-[var(--ink-muted)]">
          Never wrap content rows in translucent glass.
        </div>

        {/* Floating Liquid Glass control pill */}
        <div
          className={`absolute bottom-2.5 left-1/2 -translate-x-1/2 px-2 py-1 rounded-full flex items-center gap-1 transition-[background-color,box-shadow] duration-200 ${
            reduceTransparency
              ? 'bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong),0_8px_18px_-8px_rgba(0,0,0,0.28)]'
              : 'bg-white/62 dark:bg-zinc-900/58 backdrop-blur-xl shadow-[0_0_0_1px_rgba(255,255,255,0.45),0_8px_22px_-8px_rgba(0,0,0,0.24)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.16),0_8px_22px_-8px_rgba(0,0,0,0.5)]'
          }`}
        >
          {[Home, Search, Inbox].map((Icon, i) => (
            <span
              key={i}
              className={`w-9 h-7 rounded-full flex items-center justify-center ${
                i === 0 ? 'bg-[var(--accent)] text-[var(--on-accent)]' : 'text-[var(--ink)]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
            </span>
          ))}
        </div>
      </div>

      {/* Dynamic Type preview buttons */}
      <div className="flex flex-wrap items-center gap-1.5">
        {(['large-title', 'body', 'caption'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTypeScale(t)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium cursor-pointer transition ${
              typeScale === t
                ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'
            }`}
          >
            {specs[t].label}
          </button>
        ))}
      </div>
    </div>
  );
}
