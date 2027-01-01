import { useEffect, useRef, useState } from 'react';

/** True while the element is inside the viewport plus a margin. Stays true while it holds keyboard focus. */
export function useNearViewport<T extends Element>(margin = 600) {
  const ref = useRef<T | null>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        const inside = entries[entries.length - 1].isIntersecting;
        if (inside || !el.contains(document.activeElement)) setNear(inside);
      },
      { rootMargin: `${margin}px 0px` },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);

  return [ref, near] as const;
}
