import { useEffect, useRef, useState } from 'react';

/**
 * Drives the progress line at the top of the page. It writes to the element and not to state,
 * because a state change here would render the whole app on every frame of a scroll.
 * Measures again when `resetKey` changes the page height.
 */
export function useScrollProgress(resetKey: unknown) {
  const barRef = useRef<HTMLDivElement | null>(null);
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
      setShowTopBtn(y > 900); // the same value again does not render
    };
    const onScroll = () => {
      frame ||= window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, [resetKey]);

  return { barRef, showTopBtn };
}
