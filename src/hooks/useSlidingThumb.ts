import { useLayoutEffect, useRef, useState } from 'react';

/** Position of the sliding pill behind the active item. `visible` re-measures when the bar appears. */
export function useSlidingThumb<Id extends string, Container extends HTMLElement>(active: Id, visible: boolean) {
  const containerRef = useRef<Container | null>(null);
  const itemRefs = useRef<Partial<Record<Id, HTMLElement | null>>>({});
  const [thumb, setThumb] = useState({ left: 0, width: 0 });

  useLayoutEffect(() => {
    let mounted = true;
    const update = () => {
      if (!mounted) return;
      const item = itemRefs.current[active];
      setThumb(item?.offsetWidth ? { left: item.offsetLeft, width: item.offsetWidth } : { left: 0, width: 0 });
    };
    update();
    const observer = new ResizeObserver(update);
    if (containerRef.current) observer.observe(containerRef.current);
    window.addEventListener('resize', update);
    document.fonts?.ready?.then(update).catch(() => {});
    return () => {
      mounted = false;
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [active, visible]);

  return { containerRef, itemRefs, thumb };
}
