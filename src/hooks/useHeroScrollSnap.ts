import { useCallback, useEffect, useRef, useState } from 'react';

interface UseHeroScrollSnapOptions {
  disabled: boolean;
  startAtWorkspace: boolean;
  headerHeight?: number;
}

const DOWN_THRESHOLD = 135;
const UP_THRESHOLD = 145;
const MAX_TICK_DELTA = 75;
const REBOUND_IDLE_MS = 200;
const SNAP_LOCK_MS = 520;
const DEEP_SCROLL_MOMENTUM_GUARD_MS = 320;

function isIgnoredScrollTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  if (
    target.closest(
      '[role="dialog"], .demo-scroll, .demo-no-scrollbar, [data-scroll-isolated], input, textarea, select',
    )
  ) {
    return true;
  }
  return false;
}

export function useHeroScrollSnap({
  disabled,
  startAtWorkspace,
  headerHeight = 0,
}: UseHeroScrollSnapOptions) {
  const [heroPull, setHeroPull] = useState(0);
  const [upPull, setUpPull] = useState(0);
  const [inWorkspace, setInWorkspace] = useState(startAtWorkspace);

  const downAccumRef = useRef(0);
  const upAccumRef = useRef(0);
  const lockUntilRef = useRef(0);
  const lastDeepScrollAtRef = useRef(0);
  const reboundTimerRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchIgnoredRef = useRef(false);

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const getTabsTop = useCallback(() => {
    const el = document.getElementById('workspace-tabs');
    if (!el) return Math.max(0, window.innerHeight - headerHeight);
    return Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY - headerHeight));
  }, [headerHeight]);

  const clearReboundTimer = () => {
    if (reboundTimerRef.current !== null) {
      window.clearTimeout(reboundTimerRef.current);
      reboundTimerRef.current = null;
    }
  };

  const resetPulls = useCallback(() => {
    clearReboundTimer();
    downAccumRef.current = 0;
    upAccumRef.current = 0;
    setHeroPull(0);
    setUpPull(0);
  }, []);

  const scheduleRebound = useCallback(() => {
    clearReboundTimer();
    reboundTimerRef.current = window.setTimeout(() => {
      downAccumRef.current = 0;
      upAccumRef.current = 0;
      setHeroPull(0);
      setUpPull(0);
      reboundTimerRef.current = null;
    }, REBOUND_IDLE_MS);
  }, []);

  const scrollToWorkspace = useCallback(
    (smooth = true) => {
      resetPulls();
      lockUntilRef.current = Date.now() + SNAP_LOCK_MS;
      const top = getTabsTop();
      window.scrollTo({
        top,
        behavior: smooth && !prefersReducedMotion() ? 'smooth' : 'auto',
      });
    },
    [getTabsTop, resetPulls],
  );

  const scrollToHero = useCallback(
    (smooth = true) => {
      resetPulls();
      lockUntilRef.current = Date.now() + SNAP_LOCK_MS;
      window.scrollTo({
        top: 0,
        behavior: smooth && !prefersReducedMotion() ? 'smooth' : 'auto',
      });
    },
    [resetPulls],
  );

  // Land deep links directly at #workspace-tabs on initial mount
  useEffect(() => {
    if (!startAtWorkspace) return;
    const raf = window.requestAnimationFrame(() => {
      const top = getTabsTop();
      window.scrollTo({ top, behavior: 'auto' });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [startAtWorkspace, getTabsTop]);

  // Track deep scrolling + workspace visibility state
  useEffect(() => {
    const syncWorkspaceState = () => {
      const tabsTop = getTabsTop();
      setInWorkspace(window.scrollY >= Math.max(120, tabsTop - 140));
    };
    const onScroll = () => {
      const tabsTop = getTabsTop();
      if (window.scrollY > tabsTop + 18) {
        lastDeepScrollAtRef.current = Date.now();
      }
      if (window.scrollY > 14 && downAccumRef.current > 0) {
        downAccumRef.current = 0;
        setHeroPull(0);
      }
      syncWorkspaceState();
    };
    syncWorkspaceState();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', syncWorkspaceState);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', syncWorkspaceState);
    };
  }, [getTabsTop]);

  // Desktop wheel + mobile touch boundary resistance
  useEffect(() => {
    if (disabled) {
      resetPulls();
      return;
    }

    const onWheel = (e: WheelEvent) => {
      if (prefersReducedMotion()) return;
      if (e.ctrlKey || e.metaKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (isIgnoredScrollTarget(e.target)) return;

      const now = Date.now();
      if (now < lockUntilRef.current) {
        e.preventDefault();
        return;
      }

      const tabsTop = getTabsTop();
      const y = window.scrollY;
      const absDelta = Math.min(MAX_TICK_DELTA, Math.abs(e.deltaY));

      // Downward resistance at top of Home Banner (Hero -> Workspace Tabs)
      if (y <= 6 && e.deltaY > 0) {
        e.preventDefault();
        upAccumRef.current = 0;
        setUpPull(0);
        downAccumRef.current = Math.min(DOWN_THRESHOLD, downAccumRef.current + absDelta);
        const ratio = downAccumRef.current / DOWN_THRESHOLD;
        setHeroPull(ratio);
        if (downAccumRef.current >= DOWN_THRESHOLD) {
          scrollToWorkspace(true);
        } else {
          scheduleRebound();
        }
        return;
      }

      // Soft upward resistance cushion at top of Workspace Tabs (Workspace -> Hero)
      if (y > 6 && y <= tabsTop + 10 && e.deltaY < 0) {
        if (now - lastDeepScrollAtRef.current < DEEP_SCROLL_MOMENTUM_GUARD_MS) {
          e.preventDefault();
          if (y < tabsTop) {
            window.scrollTo({ top: tabsTop, behavior: 'auto' });
          }
          return;
        }
        e.preventDefault();
        downAccumRef.current = 0;
        setHeroPull(0);
        upAccumRef.current = Math.min(UP_THRESHOLD, upAccumRef.current + absDelta);
        const ratio = upAccumRef.current / UP_THRESHOLD;
        setUpPull(ratio);
        if (upAccumRef.current >= UP_THRESHOLD) {
          scrollToHero(true);
        } else {
          scheduleRebound();
        }
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (prefersReducedMotion()) return;
      if (e.touches.length !== 1) return;
      touchIgnoredRef.current = isIgnoredScrollTarget(e.target);
      touchStartYRef.current = e.touches[0].clientY;
      touchStartXRef.current = e.touches[0].clientX;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (prefersReducedMotion() || touchIgnoredRef.current) return;
      if (touchStartYRef.current === null || touchStartXRef.current === null || e.touches.length !== 1) {
        return;
      }
      const dy = touchStartYRef.current - e.touches[0].clientY;
      const dx = touchStartXRef.current - e.touches[0].clientX;
      if (Math.abs(dx) > Math.abs(dy)) return;

      const tabsTop = getTabsTop();
      const y = window.scrollY;
      const now = Date.now();
      if (now < lockUntilRef.current) return;

      if (y <= 6 && dy > 0) {
        e.preventDefault();
        const ratio = Math.min(1, dy / 110);
        downAccumRef.current = ratio * DOWN_THRESHOLD;
        setHeroPull(ratio);
        if (ratio >= 1) {
          touchStartYRef.current = null;
          scrollToWorkspace(true);
        }
        return;
      }

      if (y > 6 && y <= tabsTop + 10 && dy < 0) {
        if (now - lastDeepScrollAtRef.current < DEEP_SCROLL_MOMENTUM_GUARD_MS) return;
        e.preventDefault();
        const ratio = Math.min(1, Math.abs(dy) / 120);
        upAccumRef.current = ratio * UP_THRESHOLD;
        setUpPull(ratio);
        if (ratio >= 1) {
          touchStartYRef.current = null;
          scrollToHero(true);
        }
      }
    };

    const onTouchEnd = () => {
      touchStartYRef.current = null;
      touchStartXRef.current = null;
      touchIgnoredRef.current = false;
      if (downAccumRef.current > 0 || upAccumRef.current > 0) {
        scheduleRebound();
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      clearReboundTimer();
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [disabled, getTabsTop, resetPulls, scheduleRebound, scrollToHero, scrollToWorkspace]);

  return { heroPull, upPull, inWorkspace, scrollToWorkspace, scrollToHero };
}
