import { useLayoutEffect, useRef, useState } from 'react';

/** Position of the sliding pill behind the active tab. `visible` re-measures when the bar appears. */
export function useSlidingThumb<Id extends string, Container extends HTMLElement>(active: Id, visible: boolean) {
  const containerRef = useRef<Container | null>(null);
  const buttonRefs = useRef<Partial<Record<Id, HTMLButtonElement | null>>>({});
  const [thumb, setThumb] = useState({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const update = () => {
      const button = buttonRefs.current[active];
      setThumb(button?.offsetWidth ? { left: button.offsetLeft, width: button.offsetWidth } : { left: 0, width: 0 });
    };
    update();
    const observer = new ResizeObserver(update);
    if (containerRef.current) observer.observe(containerRef.current);
    window.addEventListener('resize', update);
    document.fonts?.ready?.then(update).catch(() => {});
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [active, visible]);

  return { containerRef, buttonRefs, thumb };
}
