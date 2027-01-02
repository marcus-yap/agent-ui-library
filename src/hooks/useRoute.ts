import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { readRoute, syncPageMeta, type Route } from '../app/routing';
import { SECTIONS, SECTION_IDS, type Section } from '../collections';
import { useStableCallback } from './useStableCallback';

type SubViews = Partial<Pick<Route, 'stylesSub' | 'exploreSub'>>;

/** Which way the next page slides in, and a counter that restarts the animation. */
interface PageMotion {
  dir: -1 | 0 | 1;
  seq: number;
}

const SAVE_SCROLL_DELAY_MS = 120;
/** How long to wait for a page that is still too short for its saved position. */
const RESTORE_LIMIT_MS = 4000;

/** Each history entry remembers its own scroll position, so Back and Forward return to it. */
const saveScroll = () => window.history.replaceState({ ...window.history.state, scrollY: Math.round(window.scrollY) }, '');

/**
 * Go to a position now, or as soon as the page is tall enough, for example while a section still loads.
 * Stops when the visitor scrolls. Returns a function that stops it, or null when it is done.
 */
function restoreScroll(top: number, onStop: () => void): (() => void) | null {
  const arrived = () => {
    window.scrollTo({ top, behavior: 'instant' });
    return Math.abs(window.scrollY - top) <= 1;
  };
  if (arrived()) return null;
  const grown = new ResizeObserver(() => {
    if (arrived()) stop();
  });
  const limit = window.setTimeout(() => stop(), RESTORE_LIMIT_MS);
  const INPUTS = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;
  const stop = () => {
    grown.disconnect();
    window.clearTimeout(limit);
    INPUTS.forEach((type) => window.removeEventListener(type, stop));
    onStop();
  };
  grown.observe(document.body);
  INPUTS.forEach((type) => window.addEventListener(type, stop, { passive: true }));
  return stop;
}

/**
 * The open page, kept in step with the address bar. Changing section adds a history entry.
 * `onTraverse` runs when Back or Forward changes the page.
 */
export function useRoute(onTraverse: (route: Route) => void) {
  const [route, setRoute] = useState<Route & PageMotion>(() => ({ ...readRoute(), dir: 0, seq: 0 }));
  const { home, section } = route;
  const scrollTarget = useRef<number | null>(window.history.state?.scrollY ?? null);
  const stopRestore = useRef<(() => void) | null>(null);
  const saveTimer = useRef(0);
  const focusHeading = useRef(false);
  const pageHeadingRef = useRef<HTMLHeadingElement | null>(null);

  const show = (next: Partial<Route>, scrollY: number) => {
    window.clearTimeout(saveTimer.current); // it would save the old position in the new entry
    stopRestore.current?.();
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
    stopRestore.current = restoreScroll(scrollTarget.current, () => {
      stopRestore.current = null;
    });
    scrollTarget.current = null;
    // If the control that was pressed is gone, move focus to the new page's heading.
    if (focusHeading.current && document.activeElement === document.body) {
      pageHeadingRef.current?.focus({ preventScroll: true });
    }
    focusHeading.current = false;
  }, [route]);

  useEffect(() => syncPageMeta({ home, section }), [home, section]);

  const onPopState = useStableCallback((e: PopStateEvent) => {
    const next = readRoute();
    show(next, e.state?.scrollY ?? 0);
    onTraverse(next);
  });

  useEffect(() => {
    const onScroll = () => {
      window.clearTimeout(saveTimer.current);
      // A page that is still growing is not at its real position yet.
      if (!stopRestore.current) saveTimer.current = window.setTimeout(saveScroll, SAVE_SCROLL_DELAY_MS);
    };
    // Back and Forward inside the app restore the position here. The browser does it too early, on the old
    // page. It still does it for a reload, so hand the job back when the page goes away.
    const takeOver = () => {
      window.history.scrollRestoration = 'manual';
    };
    const handBack = () => {
      if (!stopRestore.current) saveScroll();
      window.history.scrollRestoration = 'auto';
    };
    takeOver();
    window.addEventListener('popstate', onPopState);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pageshow', takeOver);
    window.addEventListener('pagehide', handBack);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pageshow', takeOver);
      window.removeEventListener('pagehide', handBack);
      window.clearTimeout(saveTimer.current);
      stopRestore.current?.();
    };
  }, [onPopState]);

  const setStylesSub = useCallback((stylesSub: Route['stylesSub']) => setRoute((prev) => ({ ...prev, stylesSub })), []);
  const setExploreSub = useCallback((exploreSub: Route['exploreSub']) => setRoute((prev) => ({ ...prev, exploreSub })), []);

  return { route, isOpen, openSection, openHome, setStylesSub, setExploreSub, pageHeadingRef };
}
