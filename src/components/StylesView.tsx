import { useEffect, useId, useMemo, useState } from 'react';
import { useFocusedEntry } from '../hooks/useFocusedEntry';
import { useSlidingThumb } from '../hooks/useSlidingThumb';
import type { CustomAccentSelection, FontPairing, LayoutBlueprint, StyleKit } from '../types/catalog';
import { moveWithArrows } from '../utils/moveWithArrows';
import { rankFonts, rankStyleKits } from '../utils/smartSearch';
import { ClearableSearchInput } from './ClearableSearchInput';
import { ViewHeader } from './ViewHeader';
import { BlueprintsPanel } from './styles/BlueprintsPanel';
import { ColorsPanel } from './styles/ColorsPanel';
import { DEFAULT_FONT_OPTIONS, FontsPanel } from './styles/FontsPanel';
import { KitsPanel } from './styles/KitsPanel';

export type StylesSubView = 'kits' | 'fonts' | 'colors' | 'blueprints';

const STYLES_SUB_ORDER: StylesSubView[] = ['kits', 'fonts', 'colors', 'blueprints'];

interface StylesViewProps {
  styleKits: StyleKit[];
  fontPairings: FontPairing[];
  blueprints: LayoutBlueprint[];
  initialSubView?: StylesSubView;
  onSubViewChange?: (sub: StylesSubView) => void;
  focusedStyleId?: string | null;
  focusedFontId?: string | null;
  selectedStyleKitId?: string | null;
  selectedFontId?: string | null;
  selectedBlueprintId?: string | null;
  savedAccent?: CustomAccentSelection | null;
  onSelectStyleKit?: (id: string) => void;
  onSelectFont?: (id: string) => void;
  onSelectBlueprint?: (id: string) => void;
  onSaveAccent?: (accent: CustomAccentSelection) => void;
}

export function StylesView({
  styleKits,
  fontPairings,
  blueprints,
  initialSubView = 'kits',
  onSubViewChange,
  focusedStyleId,
  focusedFontId,
  selectedStyleKitId,
  selectedFontId,
  selectedBlueprintId,
  savedAccent,
  onSelectStyleKit,
  onSelectFont,
  onSelectBlueprint,
  onSaveAccent,
}: StylesViewProps) {
  const [subView, setSubView] = useState<StylesSubView>(initialSubView);
  const tabsId = useId();
  const [subMotion, setSubMotion] = useState<{ dir: -1 | 0 | 1; seq: number }>({ dir: 0, seq: 0 });
  const { containerRef, itemRefs, thumb } = useSlidingThumb<StylesSubView, HTMLDivElement>(subView, true);

  // The choices of each panel live here, so they survive a switch to another panel.
  const [query, setQuery] = useState('');
  const [fontOptions, setFontOptions] = useState(DEFAULT_FONT_OPTIONS);
  const [accent, setAccent] = useState({ hue: savedAccent?.hue ?? 252, chroma: savedAccent?.chroma ?? 0.18 });
  const [contrastPair, setContrastPair] = useState({ fg: '#242428', bg: '#F7F7F9' });
  const [mobileBlueprints, setMobileBlueprints] = useState(false);

  const showSubView = (next: StylesSubView) => {
    if (next === subView) return;
    const dir = STYLES_SUB_ORDER.indexOf(next) > STYLES_SUB_ORDER.indexOf(subView) ? 1 : -1;
    setSubMotion((m) => ({ dir, seq: m.seq + 1 }));
    setSubView(next);
  };
  const switchSubView = (next: StylesSubView) => {
    showSubView(next);
    if (next !== subView) onSubViewChange?.(next);
  };

  // Follow the prop only when it changes, not when the user switches the panel here.
  useEffect(() => showSubView(initialSubView), [initialSubView]);

  const highlightedKitId = useFocusedEntry(focusedStyleId, 'style-', () => {
    switchSubView('kits');
    setQuery('');
  });
  const highlightedFontId = useFocusedEntry(focusedFontId, 'font-', () => {
    switchSubView('fonts');
    setFontOptions((o) => ({ ...o, family: 'all' }));
    setQuery('');
  });

  const filteredKits = useMemo(() => rankStyleKits(styleKits, query).map((m) => m.item), [styleKits, query]);
  const filteredFonts = useMemo(() => {
    const { family } = fontOptions;
    const scoped = family === 'all' ? fontPairings : fontPairings.filter((f) => f.category === family);
    return rankFonts(scoped, query).map((m) => m.item);
  }, [fontPairings, fontOptions.family, query]);

  const tabs: [StylesSubView, string][] = [
    ['kits', `Brand Kits ${styleKits.length}`],
    ['fonts', `Fonts ${fontPairings.length}`],
    ['colors', 'Colors'],
    ['blueprints', `Layouts ${blueprints.length}`],
  ];

  return (
    <div className="space-y-7">
      <ViewHeader title="Styles" subtitle="Kits, fonts, color, and layouts.">
        {(subView === 'kits' || subView === 'fonts') && (
          <ClearableSearchInput
            value={query}
            onChange={setQuery}
            placeholder={subView === 'fonts' ? 'Filter SF Pro, serif…' : 'Filter brand kit, vibe…'}
            ariaLabel={subView === 'fonts' ? 'Filter font pairings' : 'Filter style kits'}
            className="h-9 w-full sm:w-56 shrink-0"
          />
        )}
      </ViewHeader>

      {/* Sub-view segmented capsules */}
      <div className="overflow-x-auto demo-no-scrollbar pb-1">
        <div
          ref={containerRef}
          role="tablist"
          onKeyDown={moveWithArrows}
          aria-label="Styles sections"
          className="relative inline-flex items-center p-[3px] rounded-full bg-[var(--surface-subtle)] min-w-max"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[3px] bottom-[3px] left-0 rounded-full bg-[var(--surface)] dark:bg-[#3a3a3c] shadow-sm transition-[transform,width,opacity] duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translateX(${thumb.left}px)`,
              width: thumb.width,
              opacity: thumb.width > 0 ? 1 : 0,
            }}
          />
          {tabs.map(([id, label]) => (
            <button
              key={id}
              ref={(el) => {
                itemRefs.current[id] = el;
              }}
              type="button"
              role="tab"
              id={`${tabsId}-${id}`}
              aria-selected={subView === id}
              aria-controls={subView === id ? `${tabsId}-panel` : undefined}
              tabIndex={subView === id ? 0 : -1}
              onClick={() => switchSubView(id)}
              className={`relative z-10 px-3.5 py-1.5 rounded-full text-[12.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                subView === id ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-clip">
        <div
          key={`${subView}-${subMotion.seq}`}
          role="tabpanel"
          id={`${tabsId}-panel`}
          aria-labelledby={`${tabsId}-${subView}`}
          className={
            subMotion.seq === 0
              ? undefined
              : subMotion.dir > 0
              ? 'page-scroll-sub-next'
              : 'page-scroll-sub-prev'
          }
        >
          {subView === 'kits' && (
            <KitsPanel
              kits={filteredKits}
              query={query}
              highlightedId={highlightedKitId}
              selectedId={selectedStyleKitId}
              onSelect={onSelectStyleKit}
            />
          )}
          {subView === 'fonts' && (
            <FontsPanel
              fonts={filteredFonts}
              total={fontPairings.length}
              options={fontOptions}
              onOptionsChange={setFontOptions}
              onClearFilters={() => {
                setFontOptions((o) => ({ ...o, family: 'all' }));
                setQuery('');
              }}
              highlightedId={highlightedFontId}
              selectedId={selectedFontId}
              onSelect={onSelectFont}
            />
          )}
          {subView === 'colors' && (
            <ColorsPanel
              accent={accent}
              onAccentChange={setAccent}
              onSaveAccent={onSaveAccent}
              contrastPair={contrastPair}
              onContrastPairChange={setContrastPair}
            />
          )}
          {subView === 'blueprints' && (
            <BlueprintsPanel
              blueprints={blueprints}
              mobile={mobileBlueprints}
              onMobileChange={setMobileBlueprints}
              selectedId={selectedBlueprintId}
              onSelect={onSelectBlueprint}
            />
          )}
        </div>
      </div>
    </div>
  );
}
