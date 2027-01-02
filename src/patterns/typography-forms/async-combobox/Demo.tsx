import { useEffect, useId, useRef, useState } from 'react';
import { Loader2, Search } from 'lucide-react';

const CITIES = [
  'Amsterdam', 'Athens', 'Barcelona', 'Berlin', 'Bogotá', 'Cape Town', 'Chicago', 'Copenhagen', 'Dublin', 'Helsinki',
  'Istanbul', 'Lagos', 'Lima', 'Lisbon', 'London', 'Madrid', 'Melbourne', 'Mumbai', 'Nairobi', 'Oslo', 'Paris', 'Porto',
  'Prague', 'Seoul', 'Singapore', 'Stockholm', 'Sydney', 'Tokyo', 'Toronto', 'Vienna',
];
const fold = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();

export function Demo() {
  const id = useId();
  const [query, setQuery] = useState('');
  const [chosen, setChosen] = useState('');
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<string[]>([]);
  const [active, setActive] = useState(-1);
  const timer = useRef<number | undefined>(undefined);
  const listRef = useRef<HTMLUListElement | null>(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // One timer stands in for the 250ms debounce and the request. A new search cancels the old one.
  const search = (text: string) => {
    window.clearTimeout(timer.current);
    setOpen(true);
    setLoading(true);
    setActive(-1);
    timer.current = window.setTimeout(() => {
      const found = CITIES.filter((city) => fold(city).includes(fold(text))).slice(0, 8);
      setResults(found);
      setLoading(false);
      setActive(found.length > 0 ? 0 : -1);
    }, 650);
  };

  const close = () => {
    window.clearTimeout(timer.current);
    setOpen(false);
    setLoading(false);
    setResults([]);
    setActive(-1);
  };

  const choose = (city: string) => {
    setChosen(city);
    setQuery(city);
    close();
  };

  const move = (step: number) => {
    if (results.length === 0 || loading) return;
    const next = (active + step + results.length) % results.length;
    setActive(next);
    listRef.current?.children[next]?.scrollIntoView({ block: 'nearest' });
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) search(query === chosen ? '' : query);
      else move(e.key === 'ArrowDown' ? 1 : -1);
    } else if (e.key === 'Enter' && open) {
      e.preventDefault();
      if (results[active]) choose(results[active]);
    } else if (e.key === 'Escape' && (open || query)) {
      e.stopPropagation();
      if (open) close();
      else {
        setQuery('');
        setChosen('');
      }
    }
  };

  const status = !open
    ? ''
    : loading
      ? 'Searching'
      : results.length === 0
        ? `No city matches ${query}`
        : `${results.length} ${results.length === 1 ? 'city' : 'cities'} found`;

  return (
    <div className="w-[calc(100%-20px)] max-w-64 h-44 flex flex-col">
      <label htmlFor={`${id}-input`} className="pb-1.5 text-[11.5px] font-medium text-[var(--ink)]">
        Departure city
      </label>
      <div className="relative">
        <div className="h-8 px-2.5 flex items-center gap-2 rounded-lg bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] focus-within:shadow-[0_0_0_2px_var(--accent)] transition-shadow duration-150">
          {loading ? (
            <Loader2 aria-hidden="true" className="w-3.5 h-3.5 shrink-0 text-[var(--accent-text)] animate-spin motion-reduce:animate-none" />
          ) : (
            <Search aria-hidden="true" className="w-3.5 h-3.5 shrink-0 text-[var(--ink-subtle)]" />
          )}
          <input
            id={`${id}-input`}
            type="text"
            role="combobox"
            aria-expanded={open}
            aria-controls={`${id}-list`}
            aria-autocomplete="list"
            aria-activedescendant={open && active >= 0 ? `${id}-${active}` : undefined}
            aria-describedby={`${id}-hint`}
            autoComplete="off"
            spellCheck={false}
            value={query}
            placeholder="Search cities"
            onChange={(e) => {
              setQuery(e.target.value);
              if (e.target.value.trim()) search(e.target.value);
              else {
                setChosen('');
                close();
              }
            }}
            onKeyDown={onKeyDown}
            onBlur={() => {
              close();
              setQuery(chosen);
            }}
            className="w-full h-full min-w-0 bg-transparent text-xs text-[var(--ink)] placeholder:text-[var(--ink-subtle)] outline-hidden"
          />
        </div>
        {open && (
          <div className="absolute z-10 inset-x-0 top-full mt-1.5 p-1 rounded-lg bg-[var(--surface-elevated)] shadow-[0_0_0_1px_var(--ring-strong),0_10px_22px_-12px_rgba(0,0,0,0.35)] demo-fade-in">
            <ul
              ref={listRef}
              id={`${id}-list`}
              role="listbox"
              aria-label="Cities"
              aria-busy={loading}
              hidden={results.length === 0}
              className="max-h-[104px] overflow-y-auto overscroll-contain demo-scroll"
            >
              {results.map((city, i) => (
                <li
                  key={city}
                  id={`${id}-${i}`}
                  role="option"
                  aria-selected={i === active}
                  onMouseDown={(e) => e.preventDefault()}
                  onMouseMove={() => !loading && setActive(i)}
                  onClick={() => !loading && choose(city)}
                  className={`h-[26px] px-2 rounded-md flex items-center text-xs cursor-pointer ${
                    i === active
                      ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] font-medium'
                      : loading
                        ? 'text-[var(--ink-subtle)]'
                        : 'text-[var(--ink)]'
                  }`}
                >
                  {city}
                </li>
              ))}
            </ul>
            {results.length === 0 && (
              <p className="px-2 py-1.5 text-[11.5px] leading-snug text-[var(--ink-muted)] break-words">
                {loading ? 'Searching…' : `No city matches “${query}”. Check the spelling.`}
              </p>
            )}
          </div>
        )}
      </div>
      <p id={`${id}-hint`} className="pt-2 text-[11px] text-[var(--ink-subtle)]">
        {chosen ? `Selected: ${chosen}` : 'Try “li”, or “zz” for no results.'}
      </p>
      <span role="status" className="sr-only">
        {status}
      </span>
    </div>
  );
}
