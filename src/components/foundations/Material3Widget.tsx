import { useState } from 'react';
import { Home, Search, User } from 'lucide-react';

/** Material Design 3 Adaptive Size Class + Spatial vs Effects. */
export function Material3Widget() {
  const [sizeClass, setSizeClass] = useState<'compact' | 'medium' | 'expanded'>('compact');
  const [pulse, setPulse] = useState(false);

  return (
    <div className="rounded-xl bg-[var(--stage)] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1">
          {(
            [
              ['compact', 'Compact <600dp'],
              ['medium', 'Medium 600–839dp'],
              ['expanded', 'Expanded ≥840dp'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setSizeClass(id)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium cursor-pointer transition ${
                sizeClass === id
                  ? 'bg-[var(--ink)] text-[var(--bg)]'
                  : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPulse((p) => !p)}
          className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-[var(--accent)] text-[var(--on-accent)] cursor-pointer"
        >
          Compare springs
        </button>
      </div>

      {/* Adaptive scaffold preview */}
      <div className="h-28 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] overflow-hidden flex flex-col">
        <div className="flex-1 flex min-h-0">
          {sizeClass === 'medium' && (
            <div className="w-11 border-r border-[var(--ring)] bg-[var(--surface-subtle)] flex flex-col items-center justify-center gap-2 text-[var(--ink-muted)]">
              <Home className="w-3.5 h-3.5 text-[var(--accent-text)]" />
              <Search className="w-3.5 h-3.5" />
              <User className="w-3.5 h-3.5" />
            </div>
          )}
          {sizeClass === 'expanded' && (
            <div className="w-28 border-r border-[var(--ring)] bg-[var(--surface-subtle)] p-2 space-y-1 text-[10.5px]">
              <div className="px-2 py-1 rounded bg-[var(--accent-soft)] text-[var(--accent-text)] font-medium">Home</div>
              <div className="px-2 py-1 text-[var(--ink-muted)]">Search</div>
              <div className="px-2 py-1 text-[var(--ink-muted)]">Profile</div>
            </div>
          )}
          <div className="flex-1 p-3 flex flex-col justify-between">
            <div className="text-[11px] font-semibold text-[var(--ink)]">
              {sizeClass === 'compact'
                ? 'Bottom bar navigation'
                : sizeClass === 'medium'
                ? 'Compact navigation rail'
                : 'Permanent side drawer'}
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-[var(--ink-subtle)] w-24 shrink-0">Spatial (ζ 0.8)</span>
                <div className="flex-1 h-2 rounded-full bg-[var(--surface-subtle)] relative overflow-hidden">
                  <span
                    className="absolute top-0 bottom-0 w-6 rounded-full bg-[var(--accent)]"
                    style={{
                      left: pulse ? 'calc(100% - 24px)' : '0px',
                      transition: 'left 420ms cubic-bezier(0.34, 1.38, 0.64, 1)',
                    }}
                  />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-[var(--ink-subtle)] w-24 shrink-0">Effects (ζ 1.0)</span>
                <div className="flex-1 h-2 rounded-full bg-[var(--surface-subtle)] relative overflow-hidden">
                  <span
                    className="absolute inset-0 rounded-full bg-emerald-500"
                    style={{
                      opacity: pulse ? 1 : 0.25,
                      transition: 'opacity 260ms cubic-bezier(0.2, 0, 0, 1)',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        {sizeClass === 'compact' && (
          <div className="h-8 border-t border-[var(--ring)] bg-[var(--surface-subtle)] flex items-center justify-around text-[var(--ink-muted)]">
            <Home className="w-3.5 h-3.5 text-[var(--accent-text)]" />
            <Search className="w-3.5 h-3.5" />
            <User className="w-3.5 h-3.5" />
          </div>
        )}
      </div>
    </div>
  );
}
