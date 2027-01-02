import { useCallback, useEffect, useState } from 'react';

const workspaceTop = () => {
  const el = document.getElementById('workspace-tabs');
  return el ? Math.round(el.getBoundingClientRect().top + window.scrollY) : window.innerHeight;
};
const scrollToY = (top: number) =>
  window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });

/**
 * Whether the visitor is past the homepage hero. The navigation bar shows only then.
 * It only watches the scroll position. It never blocks or changes a scroll.
 */
export function useWorkspaceScroll(home: boolean) {
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    if (!home) return;
    const update = () => setPastHero(window.scrollY >= Math.max(120, workspaceTop() - 140));
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [home]);

  const scrollToWorkspace = useCallback(() => scrollToY(workspaceTop()), []);
  const scrollToHero = useCallback(() => scrollToY(0), []);
  return { inWorkspace: !home || pastHero, scrollToWorkspace, scrollToHero };
}
