import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { readRoute, syncPageMeta, type Route } from '../app/routing';
import { SECTIONS, SECTION_IDS, type Section } from '../collections';

type SubViews = Partial<Pick<Route, 'stylesSub' | 'exploreSub'>>;

/** Which way the next page slides in, and a counter that restarts the animation. */
interface PageMotion {
  dir: -1 | 0 | 1;
  seq: number;
}

const SAVE_SCROLL_DELAY_MS = 120;

/** Each history entry remembers its own scroll position, so Back and Forward return to it. */
const saveScroll = () => window.history.replaceState({ ...window.history.state, scrollY: Math.round(window.scrollY) }, '');

/**
 * The open page, kept in step with the address bar. Changing section adds a history entry.
 * `onTraverse` runs when Back or Forward changes the page.
 */
export function useRoute(onTraverse: (route: Route) => void) {
  const [route, setRoute] = useState<Route & PageMotion>(() => ({ ...readRoute(), dir: 0, seq: 0 }));
  const { home, section } = route;
  // A section page has its content on the first render, so a reload can return to its place at once.
  const scrollTarget = useRef<number | null>(home ? null : (window.history.state?.scrollY ?? null));
  const focusHeading = useRef(false);
  const pageHeadingRef = useRef<HTMLHeadingElement | null>(null);

  const show = (next: Partial<Route>, scrollY: number) => {
    scrollTarget.current = scrollY;
    setRoute((prev) => {
      const to = { ...prev, ...next };
      if (to.section === prev.section) return to; // the same view stays mounted
      const step = Math.sign(SECTION_IDS.indexOf(to.section) - SECTION_IDS.indexOf(prev.section)) as -1 | 1;
      return { ...to, dir: prev.home || to.home ? 0 : step, seq: prev.seq + 1 };
    });
  };

  const push = (next: Partial<Route>, path: string) => {
    saveScroll();
    window.history.pushState(null, '', path);
    focusHeading.current = true;
    show(next, 0);
  };

  const isOpen = (id: Section) => !home && id === section;

  const openSection = (id: Section, subViews: SubViews = {}) => {
    if (isOpen(id)) setRoute((prev) => ({ ...prev, ...subViews }));
    else push({ home: false, section: id, ...subViews }, SECTIONS[id].path);
  };

  const openHome = () => push({ home: true, section: 'patterns' }, '/');

  useLayoutEffect(() => {
    if (scrollTarget.current === null) return;
    window.scrollTo({ top: scrollTarget.current, behavior: 'instant' });
    scrollTarget.current = null;
    // If the control that was pressed is gone, move focus to the new page's heading.
    if (focusHeading.current && document.activeElement === document.body) {
      pageHeadingRef.current?.focus({ preventScroll: true });
    }
    focusHeading.current = false;
  }, [route]);

  useEffect(() => syncPageMeta({ home, section }), [home, section]);

  useEffect(() => {
    const onPopState = (e: PopStateEvent) => {
      const next = readRoute();
      show(next, e.state?.scrollY ?? 0);
      onTraverse(next);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  });

  useEffect(() => {
    let timer = 0;
    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(saveScroll, SAVE_SCROLL_DELAY_MS);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(timer);
    };
  }, []);

  const setStylesSub = useCallback((stylesSub: Route['stylesSub']) => setRoute((prev) => ({ ...prev, stylesSub })), []);
  const setExploreSub = useCallback((exploreSub: Route['exploreSub']) => setRoute((prev) => ({ ...prev, exploreSub })), []);

  return { route, isOpen, openSection, openHome, setStylesSub, setExploreSub, pageHeadingRef };
}
