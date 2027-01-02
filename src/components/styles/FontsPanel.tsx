import { FONT_CATEGORIES } from '../../data/fonts';
import type { FontCategoryId, FontPairing } from '../../types/catalog';
import { BrandToggleButton } from '../BrandToggleButton';
import { CopyButton } from '../CopyButton';
import { EmptyResults } from '../EmptyResults';

export interface FontOptions {
  family: 'all' | FontCategoryId;
  sample: string;
  scale: 'display' | 'ui' | 'compact';
}

export const DEFAULT_FONT_OPTIONS: FontOptions = {
  family: 'all',
  sample: 'Calm craft, engineered to last.',
  scale: 'display',
};

interface FontCardProps {
  font: FontPairing;
  sample: string;
  scale: FontOptions['scale'];
  highlighted: boolean;
  selected: boolean;
  onSelect?: (id: string) => void;
}

function FontCard({ font, sample, scale, highlighted, selected, onSelect }: FontCardProps) {
  return (
    <article
      id={`font-${font.id}`}
      className={`flex flex-col gap-3 min-w-0 rounded-[18px] scroll-mt-24 ${highlighted ? 'focus-highlight' : ''}`}
    >
      <div className="rounded-[18px] bg-[var(--surface)] shadow-[var(--shadow-card)] p-5 space-y-3">
        <div className="flex items-center justify-between gap-2 text-[10.5px]">
          <span className="px-2 py-0.5 rounded-full bg-[var(--surface-subtle)] font-medium text-[var(--ink-muted)]">
            {font.category === 'apple-sf' ? 'Apple SF · Mac / iOS' : `${font.displayFont} + ${font.bodyFont}`}
          </span>
          <span className="font-mono text-[var(--ink-subtle)]">{font.trackingSpec}</span>
        </div>
        <div
          className={`font-semibold tracking-[-0.025em] leading-[1.12] text-[var(--ink)] break-words ${
            scale === 'display' ? 'text-[26px] sm:text-[30px]' : scale === 'ui' ? 'text-[20px]' : 'text-[16px]'
          }`}
          style={{ fontFamily: font.displayCss }}
        >
          {sample.trim() || DEFAULT_FONT_OPTIONS.sample}
        </div>
        <p className="text-[13px] leading-[1.52] text-[var(--ink-muted)]" style={{ fontFamily: font.bodyCss }}>
          {font.summary}
        </p>
        {font.swiftUiSnippet && (
          <pre tabIndex={0} className="p-2.5 rounded-lg bg-[#18181b] text-[#ececf0] font-mono text-[10px] leading-[1.45] overflow-x-auto">
            <code>{font.swiftUiSnippet}</code>
          </pre>
        )}
      </div>

      <div className="flex flex-col gap-1.5 px-0.5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display text-[15px] font-semibold text-[var(--ink)]">{font.name}</h3>
          <span className="text-[11px] text-[var(--ink-subtle)]">{font.leadingSpec}</span>
        </div>
        <div className="text-[11.5px] text-[var(--ink-subtle)]">Best for: {font.bestFor}</div>
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <CopyButton text={font.cssTokens} label="Copy CSS" />
          <CopyButton text={font.prompt} label="Copy prompt" />
          {font.swiftUiSnippet && (
            <CopyButton text={font.swiftUiSnippet} label="SwiftUI" />
          )}
          {onSelect && <BrandToggleButton selected={selected} onClick={() => onSelect(font.id)} />}
        </div>
      </div>
    </article>
  );
}

interface FontsPanelProps {
  fonts: FontPairing[];
  /** Number of pairings before filtering. */
  total: number;
  options: FontOptions;
  onOptionsChange: (next: FontOptions) => void;
  onClearFilters: () => void;
  highlightedId: string | null;
  selectedId?: string | null;
  onSelect?: (id: string) => void;
}

export function FontsPanel({ fonts, total, options, onOptionsChange, onClearFilters, highlightedId, selectedId, onSelect }: FontsPanelProps) {
  const change = (patch: Partial<FontOptions>) => onOptionsChange({ ...options, ...patch });

  return (
    <div className="space-y-6">
      <div className="rounded-[18px] bg-[var(--surface-subtle)] p-3.5 flex flex-col sm:flex-row sm:items-center gap-2.5 justify-between">
        <input
          type="text"
          value={options.sample}
          onChange={(e) => change({ sample: e.target.value })}
          placeholder="Type headline to preview…"
          aria-label="Live font specimen text"
          className="flex-1 h-9 px-3 rounded-[10px] bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-base sm:text-[13.5px] text-[var(--ink)] outline-none focus:ring-2 focus:ring-[var(--accent)]/40"
        />
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <select
            aria-label="Filter fonts by family"
            value={options.family}
            onChange={(e) => change({ family: e.target.value as FontOptions['family'] })}
            className={`h-9 px-3 rounded-[10px] text-[12px] font-medium outline-none focus:ring-2 focus:ring-[var(--accent)]/40 cursor-pointer transition-colors ${
              options.family !== 'all'
                ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] shadow-[inset_0_0_0_1px_var(--accent)]'
                : 'bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[var(--ink)]'
            }`}
          >
            <option value="all">All families ({total})</option>
            {FONT_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
          <div className="inline-flex items-center p-[3px] rounded-full bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] shrink-0">
            {([['display', 'Display'], ['ui', 'UI'], ['compact', 'Compact']] as const).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={options.scale === id}
                onClick={() => change({ scale: id })}
                className={`px-3 py-1 rounded-full text-[11.5px] font-medium cursor-pointer ${
                  options.scale === id ? 'bg-[var(--ink)] text-[var(--bg)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {fonts.length === 0 && (
        <EmptyResults title="No matching fonts" hint={`Clear your filters to see all ${total} font pairings.`} onClear={onClearFilters} />
      )}
      <div className="grid sm:grid-cols-2 3xl:grid-cols-3 gap-x-7 gap-y-9">
        {fonts.map((font) => (
          <FontCard
            key={font.id}
            font={font}
            sample={options.sample}
            scale={options.scale}
            highlighted={highlightedId === font.id}
            selected={selectedId === font.id}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  );
}
