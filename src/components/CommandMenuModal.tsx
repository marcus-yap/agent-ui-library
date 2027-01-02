import { useEffect, useId, useMemo, useRef, useState, type RefObject } from 'react';
import { CornerDownLeft, Search, X } from 'lucide-react';
import { useDialog } from '../hooks/useDialog';
import type {
  BrandBagState,
  CatalogItem,
  DictionaryEntry,
  EcosystemResource,
  FontPairing,
  FoundationChapter,
  Industry,
  PromptEntry,
  SoundEntry,
  StyleKit,
  WebsiteEntry,
} from '../types/catalog';
import { STARTER_SEARCH_CHIPS } from '../utils/smartSearch';
import { ResultPreview, type BrandActions } from './command-menu/ResultPreview';
import { KIND_TABS, pickResults, rankLibrary, type Result, type ResultKind, type SearchableLibrary } from './command-menu/results';

interface CommandMenuModalProps extends SearchableLibrary, BrandActions {
  open: boolean;
  /** Holds the function that closes the search with its animation, for the ⌘K key. */
  closeRef?: RefObject<(() => void) | null>;
  brandBag: BrandBagState;
  onClose: () => void;
  onJumpToPattern: (item: CatalogItem) => void;
  onInspectPattern: (item: CatalogItem) => void;
  onSelectDictionary: (item: DictionaryEntry) => void;
  onSelectSound: (item: SoundEntry) => void;
  onSelectStyle: (item: StyleKit) => void;
  onSelectFont: (item: FontPairing) => void;
  onSelectFoundation: (item: FoundationChapter) => void;
  onSelectPrompt: (item: PromptEntry) => void;
  onSelectWebsite: (item: WebsiteEntry) => void;
  onSelectIndustry: (item: Industry) => void;
  onSelectEcosystem: (item: EcosystemResource) => void;
}

function KeyHint({ keys, action }: { keys: string; action: string }) {
  return (
    <span className="inline-flex items-center gap-1">
      <kbd className="px-1.5 py-0.5 rounded bg-[var(--surface-subtle)] shadow-[inset_0_0_0_1px_var(--ring)] font-mono text-[10px] leading-none text-[var(--ink-muted)]">
        {keys}
      </kbd>
      <span>{action}</span>
    </span>
  );
}

export function CommandMenuModal({
  open,
  closeRef,
  items,
  dictionary,
  sounds,
  styleKits,
  fonts,
  foundations,
  prompts,
  websites,
  ecosystem,
  industries,
  brandBag,
  onClose,
  onJumpToPattern,
  onInspectPattern,
  onSelectDictionary,
  onSelectSound,
  onSelectStyle,
  onSelectFont,
  onSelectFoundation,
  onSelectPrompt,
  onSelectWebsite,
  onSelectIndustry,
  onSelectEcosystem,
  ...brandActions
}: CommandMenuModalProps) {
  // The last query and tab stay for the next open. The query is selected, so typing replaces it.
  const [query, setQuery] = useState('');
  const [kindFilter, setKindFilter] = useState<'all' | ResultKind>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { dialogRef, closing, close } = useDialog({ open, exitMs: 110, initialFocusRef: inputRef, onClose });
  const listId = useId();
  const optionId = (index: number) => `${listId}-${index}`;

  useEffect(() => {
    if (!closeRef) return;
    closeRef.current = open ? close : null;
    return () => {
      closeRef.current = null;
    };
  });

  const library = useMemo(
    () => ({ items, dictionary, sounds, styleKits, fonts, foundations, prompts, websites, ecosystem, industries }),
    [items, dictionary, sounds, styleKits, fonts, foundations, prompts, websites, ecosystem, industries],
  );
  const ranked = useMemo(() => rankLibrary(library, query), [library, query]);
  const results = useMemo(() => pickResults(ranked, kindFilter, query), [ranked, kindFilter, query]);

  if (!open) return null;

  const clamped = Math.min(activeIndex, Math.max(0, results.length - 1));
  const activeResult = results[clamped] ?? null;
  const moveTo = (index: number) => {
    if (results.length === 0) return;
    const next = (index + results.length) % results.length;
    setActiveIndex(next);
    document.getElementById(optionId(next))?.scrollIntoView({ block: 'nearest' });
  };
  const hasQuery = query.trim().length > 0;
  const countOf = (tab: 'all' | ResultKind) =>
    tab === 'all' ? Object.values(ranked).reduce((sum, list) => sum + list.length, 0) : ranked[tab].length;

  // Leaves at once and keeps focus out of the way, because the page scrolls to the entry.
  const choose = (r: Result) => {
    if (r.kind === 'pattern') onJumpToPattern(r.item);
    else if (r.kind === 'dictionary') onSelectDictionary(r.item);
    else if (r.kind === 'sound') onSelectSound(r.item);
    else if (r.kind === 'style') onSelectStyle(r.item);
    else if (r.kind === 'font') onSelectFont(r.item);
    else if (r.kind === 'foundation') onSelectFoundation(r.item);
    else if (r.kind === 'prompt') onSelectPrompt(r.item);
    else if (r.kind === 'website') onSelectWebsite(r.item);
    else if (r.kind === 'industry') onSelectIndustry(r.item);
    else onSelectEcosystem(r.item);
    onClose();
  };

  return (
    <div
      ref={dialogRef}
      className={`fixed inset-0 z-50 flex items-start justify-center pt-[8vh] px-4 bg-black/35 dark:bg-black/65 backdrop-blur-[2px] transition-opacity duration-[110ms] ${
        closing ? 'opacity-0' : 'backdrop-enter'
      }`}
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-label="Search library"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-4xl rounded-2xl elevated-surface overflow-hidden ${
          closing ? 'modal-exit' : 'modal-enter'
        }`}
      >
        {/* Top search input */}
        <div className="flex items-center gap-3 px-4 h-12 border-b border-[var(--ring)]">
          <Search className="w-4 h-4 text-[var(--ink-subtle)] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-label="Search the library"
            aria-autocomplete="list"
            aria-expanded={results.length > 0}
            aria-controls={results.length > 0 ? listId : undefined}
            aria-activedescendant={activeResult ? optionId(clamped) : undefined}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                moveTo(clamped + 1);
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                moveTo(clamped - 1);
              } else if (e.key === 'Enter' && activeResult) {
                e.preventDefault();
                e.stopPropagation();
                choose(activeResult);
              }
            }}
            placeholder="Try “make it pop”, “optical center”, “sf pro”, “click sound”…"
            spellCheck={false}
            className="w-full bg-transparent text-base sm:text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] outline-none"
          />
          {hasQuery && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveIndex(0);
                inputRef.current?.focus();
              }}
              aria-label="Clear search query"
              className="w-6 h-6 rounded-full hover:bg-[var(--surface-subtle)] flex items-center justify-center text-[var(--ink-subtle)] hover:text-[var(--ink)] cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <kbd className="px-1.5 py-0.5 rounded bg-[var(--surface-subtle)] text-[10px] font-mono text-[var(--ink-subtle)] shrink-0">
            Esc
          </kbd>
        </div>

        {/* Section filter tabs */}
        <div className="px-3 py-2 border-b border-[var(--ring)] flex items-center gap-1 overflow-x-auto demo-no-scrollbar">
          {KIND_TABS.map((tab) => {
            const active = kindFilter === tab.id;
            const count = countOf(tab.id);
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setKindFilter(tab.id);
                  setActiveIndex(0);
                }}
                className={`px-2.5 py-1 rounded-full text-[11.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--ink)] text-[var(--bg)]'
                    : hasQuery && count === 0
                    ? 'text-[var(--ink-subtle)] opacity-45 hover:opacity-80'
                    : 'text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]'
                }`}
              >
                {tab.label}
                {hasQuery && (
                  <span className={`ml-1 text-[10px] tabular-nums ${active ? 'opacity-75' : 'text-[var(--ink-subtle)]'}`}>
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Starter chips when empty */}
        {!hasQuery && (
          <div className="px-3.5 py-2 border-b border-[var(--ring)] flex flex-wrap items-center gap-1.5 bg-[var(--surface-subtle)]/40">
            <span className="text-[10.5px] text-[var(--ink-subtle)] mr-1">Try:</span>
            {STARTER_SEARCH_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => {
                  setQuery(chip);
                  setKindFilter('all');
                  setActiveIndex(0);
                  inputRef.current?.focus();
                }}
                className="px-2.5 py-0.5 rounded-full bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-text)] text-[11px] text-[var(--ink-muted)] transition-colors cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>
        )}

        {/* Spotlight 2-pane split body */}
        <div className="md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]">
          <div
            id={listId}
            role={results.length > 0 ? 'listbox' : undefined}
            aria-label={results.length > 0 ? 'Search results' : undefined}
            className="max-h-[410px] overflow-y-auto overscroll-contain demo-scroll p-2"
          >
            {results.length === 0 ? (
              <div className="py-12 text-center text-xs text-[var(--ink-muted)] space-y-2">
                <p>No matches for &ldquo;{query}&rdquo;.</p>
                {kindFilter !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setKindFilter('all')}
                    className="text-[var(--accent-text)] font-medium hover:underline cursor-pointer"
                  >
                    Search all sections instead
                  </button>
                )}
              </div>
            ) : (
              results.map((res, i) => {
                const isSelected = i === clamped;
                return (
                  <button
                    key={res.id}
                    id={optionId(i)}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    tabIndex={-1}
                    // Not `enter`: the list also moves under a pointer that is still, when the arrow keys scroll it.
                    onPointerMove={() => setActiveIndex(i)}
                    onClick={() => choose(res)}
                    className={`w-full px-3 py-2 rounded-xl flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                      isSelected ? 'bg-[var(--accent-soft)]' : 'hover:bg-[var(--surface-subtle)]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className={`text-[13.5px] font-medium truncate ${isSelected ? 'text-[var(--accent-text)]' : 'text-[var(--ink)]'}`}>
                          {res.title}
                        </span>
                        <span className="font-mono text-[9.5px] uppercase tracking-wide text-[var(--ink-muted)] shrink-0">
                          {res.kind}
                        </span>
                        {res.hint && (
                          <span className="hidden sm:inline px-1.5 py-0.5 rounded bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[9px] font-medium text-[var(--ink-subtle)] shrink-0">
                            {res.hint}
                          </span>
                        )}
                      </div>
                      <div className="text-[11.5px] text-[var(--ink-muted)] truncate">{res.subtitle}</div>
                    </div>
                    {isSelected && <CornerDownLeft className="w-3.5 h-3.5 text-[var(--accent-text)] shrink-0" />}
                  </button>
                );
              })
            )}
          </div>

          {/* Right Live Preview Pane (Desktop) */}
          <div className="hidden md:flex flex-col border-l border-[var(--ring)] p-4 min-h-[380px] bg-[var(--bg)]/50">
            {activeResult ? (
              <ResultPreview
                result={activeResult}
                brandBag={brandBag}
                brandActions={brandActions}
                onJump={() => choose(activeResult)}
                onInspectPattern={(item) => {
                  onInspectPattern(item);
                  onClose();
                }}
              />
            ) : (
              <div className="m-auto text-xs text-[var(--ink-subtle)]">Select a result to preview</div>
            )}
          </div>
        </div>

        <p role="status" className="sr-only">
          {hasQuery ? `${results.length} ${results.length === 1 ? 'result' : 'results'}` : ''}
        </p>

        <div className="px-4 py-2 border-t border-[var(--ring)] flex items-center justify-between gap-2 text-[11px] text-[var(--ink-subtle)]">
          <div className="flex items-center gap-3">
            <KeyHint keys="↑↓" action="Navigate" />
            <KeyHint keys="↵" action="Open" />
            <KeyHint keys="Esc" action="Close" />
          </div>
          <span className="tabular-nums hidden sm:inline">
            {items.length} patterns · {dictionary.length} terms · {sounds.length} sounds · {styleKits.length} kits
          </span>
        </div>
      </div>
    </div>
  );
}
