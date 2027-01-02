import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'load-more-vs-infinite-scroll',
  title: 'Load more or infinite scroll',
  category: 'loading-feedback',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Compare the two ways to show a long list. A button keeps the footer in reach. Scroll loading suits feeds.',
  whenToUse: 'Product grids, search results, activity logs, comments, and feeds with more items than one page should load.',
  prompt: 'Add paging to this list. Use a "Load more" button by default. Use automatic loading only for a feed that people browse without a goal, and even then load two pages on scroll and show the button after that, so the page footer can be reached. The button names the amount ("Load 20 more"). While loading, it keeps its size, shows a spinner and "Loading", and ignores more clicks (use aria-disabled, not disabled, so it keeps focus). New items go in above the button and nothing already on screen moves. After a button load, move focus to the first new item, which has tabindex="-1". For automatic loading, watch an empty element at the end of the list with IntersectionObserver and a rootMargin of 400px, so items arrive before the person gets there. Announce "40 of 120 items shown" in a role="status" element. At the end, say so: "That is all 120 items". If a load fails, keep the list and change the button to "Could not load. Try again". Put the page number or cursor in the URL, and restore the items and the scroll position when the person comes back.',
  timingSpec: '400px preload margin · 2 automatic pages, then a button',
  interactionHint: 'Switch modes and try to reach the footer',
  dos: [
    'Restore the scroll position and the loaded items after Back.',
    'Say when the list ends.',
    'Use numbered pages instead when people need to return to a known place.',
  ],
  donts: [
    'Do not put a footer under a list that loads without end.',
    'Do not let new items push the content that a person is reading.',
    'Do not use infinite scroll for search results or for tasks with a goal.',
  ],
  codeSnippet: `import { useEffect, useRef, useState } from 'react';

type Page<T> = { items: T[]; next: string | null; total?: number };
type Props<T extends { id: string; title: string }> = {
  first: Page<T>;
  load: (cursor: string) => Promise<Page<T>>;
  /** Pages to load on scroll before the button takes over. 0 gives a plain Load more list. */
  autoPages?: number;
};

export function PagedList<T extends { id: string; title: string }>({ first, load, autoPages = 0 }: Props<T>) {
  const [items, setItems] = useState(first.items);
  const [next, setNext] = useState(first.next);
  const [state, setState] = useState<'ready' | 'loading' | 'failed'>('ready');
  const [autoLeft, setAutoLeft] = useState(autoPages);
  const [focusAt, setFocusAt] = useState<number | null>(null);
  const list = useRef<HTMLUListElement>(null);
  const end = useRef<HTMLDivElement>(null);

  const loadMore = async (byButton: boolean) => {
    if (!next || state === 'loading') return;
    setState('loading');
    try {
      const page = await load(next);
      setItems((prev) => [...prev, ...page.items]);
      setNext(page.next);
      setState('ready');
      if (byButton) setFocusAt(items.length);
      else setAutoLeft((n) => n - 1);
    } catch {
      setState('failed');
    }
  };

  // After a button load, continue from the first new item.
  useEffect(() => {
    if (focusAt === null) return;
    (list.current?.children[focusAt] as HTMLElement | undefined)?.focus({ preventScroll: true });
    setFocusAt(null);
  }, [focusAt]);

  useEffect(() => {
    if (!next || autoLeft <= 0 || state !== 'ready' || !end.current) return;
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) void loadMore(false); }, { rootMargin: '400px' });
    observer.observe(end.current);
    return () => observer.disconnect();
  });

  return (
    <>
      <ul ref={list}>{items.map((item) => <li key={item.id} tabIndex={-1}>{item.title}</li>)}</ul>
      <div ref={end} style={{ minHeight: 44 }}>
        {next && (state !== 'ready' || autoLeft <= 0) && (
          <button type="button" aria-disabled={state === 'loading'} onClick={() => void loadMore(true)}>
            {state === 'loading' ? 'Loading' : state === 'failed' ? 'Could not load. Try again' : 'Load more'}
          </button>
        )}
      </div>
      <p role="status" className="sr-only">{state === 'loading' ? 'Loading more' : \`\${items.length} items shown\`}</p>
    </>
  );
}`,
  tags: ['pagination', 'infinite-scroll', 'list', 'feed', 'loading', 'scroll'],
  platforms: ['web', 'mobile'],
  useCases: ['saas-dashboard', 'mobile-app', 'landing-page'],
  whyItWorks:
    'A button gives people a place to stop, and a clear idea of how much is left. Automatic loading removes a step when there is no goal, but it also takes away the end of the page and the sense of position.',
  implementationGuide:
    'Web: use cursor paging, because page offsets repeat or skip rows when new items arrive. Add content-visibility: auto or a virtual list after a few hundred rows. iOS: load in .onAppear of a row near the end. Android: the Paging 3 library covers loading, error, and retry.',
  accessibilityNotes:
    'Infinite scroll can trap keyboard users above the footer, so it always needs a limit. Moving focus to the first new item lets screen reader users continue in order. Do not move focus after an automatic load, because the person did not ask for it.',
  realWorldExamples: [],
};
