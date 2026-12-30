import { useEffect, useMemo, useState } from 'react';
import { Moon, Search, Sun } from 'lucide-react';
import { CATALOG } from './data/catalog';
import { CATEGORIES } from './data/categories';
import type { CatalogItem, CategoryId } from './types/catalog';
import { PatternCard } from './components/PatternCard';
import { DetailDrawer } from './components/DetailDrawer';
import { CommandMenuModal } from './components/CommandMenuModal';
import { PlaybookView } from './components/PlaybookView';
import { UnslopBanner } from './components/UnslopBanner';

type ViewTab = 'all' | CategoryId | 'playbook';
type SourceFilter = 'all' | 'tiktok' | 'curated' | 'canvas';

export function App() {
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains('dark'),
  );
  const [tab, setTab] = useState<ViewTab>('all');
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<CatalogItem | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('agent-ui-theme', next ? 'dark' : 'light');
    } catch {
      // ignore storage failure
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATALOG.filter((item) => {
      if (tab !== 'all' && tab !== 'playbook' && item.category !== tab) return false;
      if (sourceFilter === 'tiktok' && item.origin !== 'tiktok') return false;
      if (sourceFilter === 'curated' && item.origin !== 'curated') return false;
      if (sourceFilter === 'canvas' && item.renderMode !== 'canvas') return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [tab, sourceFilter, query]);

  const counts = useMemo(() => {
    const byCat: Record<string, number> = {};
    for (const item of CATALOG) {
      byCat[item.category] = (byCat[item.category] ?? 0) + 1;
    }
    return {
      byCat,
      tiktok: CATALOG.filter((i) => i.origin === 'tiktok').length,
      curated: CATALOG.filter((i) => i.origin === 'curated').length,
      canvas: CATALOG.filter((i) => i.renderMode === 'canvas').length,
    };
  }, []);

  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeCategoryMeta =
    tab !== 'all' && tab !== 'playbook'
      ? CATEGORIES.find((c) => c.id === tab)
      : null;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky header with frosted surface on scroll */}
      <header
        className={`sticky top-0 z-30 transition-all duration-200 ${
          scrolled
            ? 'bg-[var(--bg)]/82 backdrop-blur-md shadow-[0_1px_0_var(--ring)]'
            : 'bg-[var(--bg)]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              setTab('all');
              setQuery('');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 text-left cursor-pointer shrink-0"
          >
            <span className="w-6 h-6 rounded-md bg-[var(--ink)] text-[var(--bg)] text-[11px] font-bold flex items-center justify-center">
              UI
            </span>
            <span className="text-sm font-semibold tracking-tight text-[var(--ink)]">
              Agent UI Library
            </span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="h-8 px-3 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] hover:bg-[var(--surface-subtle)] text-xs text-[var(--ink-muted)] inline-flex items-center gap-2 cursor-pointer transition"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Search patterns</span>
              <kbd className="font-mono text-[10px] px-1 rounded bg-[var(--surface-subtle)] text-[var(--ink-subtle)]">
                ⌘K
              </kbd>
            </button>

            <a
              href="https://github.com/marcus-yap/agent-ui-library"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex h-8 px-3 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] hover:bg-[var(--surface-subtle)] text-xs font-medium text-[var(--ink)] items-center transition"
            >
              GitHub
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-8 h-8 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] hover:bg-[var(--surface-subtle)] flex items-center justify-center text-[var(--ink)] active:scale-95 transition cursor-pointer"
            >
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-8 pb-16">
        {/* Hero */}
        <section className="max-w-2xl space-y-3 pb-8">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-tight text-[var(--ink)] text-balance">
            Interactive UI craft and anti-slop reference
          </h1>
          <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--ink-muted)] text-pretty">
            Live CSS and canvas examples built for humans and AI coding agents. Copy any prompt, inspect minimal code, or load the included <code className="text-[12.5px] px-1.5 py-0.5 rounded bg-[var(--surface-subtle)] text-[var(--ink)]">SKILL.md</code> files into Claude Code, Cursor, Codex, or Antigravity.
          </p>
          <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--ink-subtle)] tabular-nums">
            <span>{CATALOG.length} live patterns</span>
            <span>{counts.tiktok} from your TikTok links</span>
            <span>{counts.curated} curated additions</span>
            <span>{counts.canvas} canvas islands</span>
          </div>
        </section>

        {/* Category navigation */}
        <nav aria-label="Categories" className="pb-4 flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setTab('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
              tab === 'all'
                ? 'bg-[var(--ink)] text-[var(--bg)]'
                : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)] hover:text-[var(--ink)]'
            }`}
          >
            All <span className="opacity-70 tabular-nums ml-0.5">{CATALOG.length}</span>
          </button>

          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setTab(cat.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                tab === cat.id
                  ? 'bg-[var(--ink)] text-[var(--bg)]'
                  : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)] hover:text-[var(--ink)]'
              }`}
            >
              {cat.shortTitle}{' '}
              <span className="opacity-70 tabular-nums ml-0.5">{counts.byCat[cat.id] ?? 0}</span>
            </button>
          ))}

          <button
            type="button"
            onClick={() => setTab('playbook')}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
              tab === 'playbook'
                ? 'bg-[var(--accent)] text-white'
                : 'bg-[var(--surface)] text-[var(--accent)] shadow-[0_0_0_1px_rgba(37,99,235,0.28)] hover:bg-[var(--accent-soft)]'
            }`}
          >
            Playbook
          </button>
        </nav>

        {tab === 'playbook' ? (
          <PlaybookView />
        ) : (
          <>
            {/* Search & origin filter row */}
            <div className="pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-sm">
                <Search className="w-3.5 h-3.5 text-[var(--ink-subtle)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter by name, tag, or behavior..."
                  aria-label="Filter patterns"
                  className="w-full h-9 pl-8 pr-3 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-xs text-[var(--ink)] placeholder:text-[var(--ink-subtle)] outline-none focus:shadow-[0_0_0_2px_var(--accent)]"
                />
              </div>

              <div className="flex items-center gap-1 text-[11px] font-medium">
                {(
                  [
                    ['all', 'All sources'],
                    ['tiktok', 'From TikTok'],
                    ['curated', 'Added'],
                    ['canvas', 'Canvas'],
                  ] as [SourceFilter, string][]
                ).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setSourceFilter(value)}
                    className={`px-2.5 py-1 rounded-md transition cursor-pointer ${
                      sourceFilter === value
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {activeCategoryMeta && (
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h2 className="text-lg font-semibold tracking-tight text-[var(--ink)]">
                    {activeCategoryMeta.title}
                  </h2>
                  <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                    {activeCategoryMeta.description}
                  </p>
                </div>
                <span className="text-xs font-mono text-[var(--ink-subtle)]">
                  {activeCategoryMeta.skillPath}
                </span>
              </div>
            )}

            {tab === 'anti-patterns' && <UnslopBanner />}

            {filtered.length === 0 ? (
              <div className="card-shell rounded-2xl py-16 text-center space-y-2">
                <p className="text-sm font-medium text-[var(--ink)]">No matching patterns</p>
                <p className="text-xs text-[var(--ink-muted)]">
                  Clear the search box or switch back to all sources.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setSourceFilter('all');
                  }}
                  className="mt-2 px-3.5 py-1.5 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-xs font-medium cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map((item) => (
                  <PatternCard key={item.id} item={item} onOpenDetail={setSelected} />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      <footer className="border-t border-[var(--ring)] py-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-subtle)]">
          <span>Agent UI Library · Open reference for humans and AI coding agents</span>
          <span>Live CSS + targeted canvas · Respects prefers-reduced-motion</span>
        </div>
      </footer>

      <DetailDrawer item={selected} onClose={() => setSelected(null)} />
      <CommandMenuModal
        open={cmdOpen}
        items={CATALOG}
        onClose={() => setCmdOpen(false)}
        onSelect={setSelected}
      />
    </div>
  );
}

export default App;
