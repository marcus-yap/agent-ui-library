import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'async-combobox',
  title: 'Async combobox',
  category: 'typography-forms',
  renderMode: 'css',
  origin: 'curated',
  summary: 'A text field that searches a server as you type, with clear loading and empty states and full keyboard control.',
  whenToUse: 'Choosing one item from a list too long to load at once: a city, a customer, an assignee, or a repository.',
  prompt: 'Build an async combobox: a labelled text input with role="combobox" and a popup with role="listbox". Search 250ms after the last key press. Each new search aborts the one before it, so an old response can never replace a newer one. Show four popup states: loading (a spinner in the field and "Searching…", with earlier results kept but not selectable), results (the first one highlighted), empty (No city matches "zz"), and error (with a way to try again). Keys: Down and Up open the list and move the highlight with wrap-around, Enter selects, Escape closes the list and a second Escape clears the field. Keep DOM focus in the input and point aria-activedescendant at the highlighted option. Set aria-expanded, aria-controls, and aria-autocomplete="list". Announce the result count in a role="status" element. If focus leaves before a choice is made, put back the last selected value. The popup sits on top of the page and never pushes content down.',
  timingSpec: '250ms debounce · 180ms popup fade · 0ms highlight',
  interactionHint: 'Type “li”, then ↓ and Enter',
  touchHint: 'Type “li”, then tap a name',
  dos: [
    'Abort or ignore the older request when a new search starts.',
    'Stop the pointer press on an option from taking focus away from the input.',
    'Match without accents, so "bogota" finds "Bogotá".',
  ],
  donts: [
    'Do not show "No results" while a search is still running.',
    'Do not select an item because the person tabbed away.',
    'Do not use a combobox for fewer than about ten fixed choices. Use a select or radio buttons.',
  ],
  codeSnippet: `import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';

type Option = { id: string; label: string };
type Props = {
  label: string;
  search: (query: string, signal: AbortSignal) => Promise<Option[]>;
  onSelect: (option: Option) => void;
};

export function AsyncCombobox({ label, search, onSelect }: Props) {
  const id = useId();
  const [query, setQuery] = useState('');
  const [chosen, setChosen] = useState('');
  const [options, setOptions] = useState<Option[]>([]);
  const [state, setState] = useState<'closed' | 'loading' | 'ready' | 'error'>('closed');
  const [active, setActive] = useState(0);
  const request = useRef<AbortController | null>(null);

  const cancel = () => request.current?.abort();
  const close = () => { cancel(); setState('closed'); setOptions([]); };
  useEffect(() => cancel, []);

  const run = (text: string) => {
    cancel();
    const controller = (request.current = new AbortController());
    setState('loading');
    const timer = setTimeout(async () => {
      try {
        const found = await search(text, controller.signal);
        if (controller.signal.aborted) return; // a newer search has started
        setOptions(found);
        setActive(0);
        setState('ready');
      } catch {
        if (!controller.signal.aborted) setState('error');
      }
    }, 250);
    controller.signal.addEventListener('abort', () => clearTimeout(timer));
  };

  const pick = (option: Option) => { setChosen(option.label); setQuery(option.label); onSelect(option); close(); };

  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (step) {
      e.preventDefault();
      if (state === 'closed') run(query);
      else if (state === 'ready' && options.length) setActive((i) => (i + step + options.length) % options.length);
    } else if (e.key === 'Enter' && state !== 'closed') {
      e.preventDefault();
      if (state === 'ready' && options[active]) pick(options[active]);
    } else if (e.key === 'Escape') {
      if (state === 'closed') { setQuery(''); setChosen(''); } else close();
    }
  };

  const message = { closed: '', loading: 'Searching…', error: 'Search failed. Try again.',
    ready: options.length ? \`\${options.length} results\` : \`No results for “\${query}”\` }[state];

  return (
    <div className="combobox">
      <label htmlFor={id}>{label}</label>
      <input id={id} role="combobox" autoComplete="off" aria-autocomplete="list" aria-controls={\`\${id}-list\`}
        aria-expanded={state !== 'closed'} value={query} onKeyDown={onKeyDown}
        aria-activedescendant={state === 'ready' && options[active] ? \`\${id}-\${active}\` : undefined}
        onChange={(e) => { setQuery(e.target.value); if (e.target.value.trim()) run(e.target.value); else { setChosen(''); close(); } }}
        onBlur={() => { close(); setQuery(chosen); }} />
      <ul id={\`\${id}-list\`} role="listbox" aria-label={label} hidden={state === 'closed' || !options.length}>
        {options.map((option, i) => (
          <li key={option.id} id={\`\${id}-\${i}\`} role="option" aria-selected={i === active}
            onMouseDown={(e) => e.preventDefault()} onClick={() => state === 'ready' && pick(option)}>
            {option.label}
          </li>
        ))}
      </ul>
      <p role="status">{message}</p>
    </div>
  );
}`,
  tags: ['forms', 'combobox', 'autocomplete', 'search', 'async', 'keyboard', 'select'],
  platforms: ['web', 'mobile', 'desktop'],
  useCases: ['forms-checkout', 'saas-dashboard', 'desktop-tool'],
  whyItWorks:
    'People know part of the name they want, so typing two letters is faster than scrolling a long list. Separate loading and empty states stop them from giving up on a search that has not finished yet.',
  implementationGuide:
    'Web: no native element does this, because datalist cannot show loading or empty states. Use the code here or a tested library such as Downshift, React Aria, or Ariakit. iOS: push a list screen with .searchable. Android: Material 3 SearchBar with a results list.',
  accessibilityNotes:
    'Follow the ARIA combobox pattern: focus stays in the input and aria-activedescendant names the highlighted option. Keep status text such as "Searching…" outside the listbox, because a listbox can contain only options and groups. Options need a height of at least 24px, or 44px on touch screens.',
  realWorldExamples: [],
};
