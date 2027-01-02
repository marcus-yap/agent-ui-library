import { useEffect, useRef, useState } from 'react';

/** True while the element is inside the viewport plus a margin. Stays true while it holds keyboard focus. */
export function useNearViewport<T extends Element>(margin = 600) {
  const ref = useRef<T | null>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let inside = false;
    const io = new IntersectionObserver(
      (entries) => {
        inside = entries[entries.length - 1].isIntersecting;
        if (inside || !el.contains(document.activeElement)) setNear(inside);
      },
      { rootMargin: `${margin}px 0px` },
    );
    // The focus leaves an element that is already off screen.
    const onFocusOut = (e: Event) => {
      if (!inside && !el.contains((e as FocusEvent).relatedTarget as Node | null)) setNear(false);
    };
    io.observe(el);
    el.addEventListener('focusout', onFocusOut);
    return () => {
      io.disconnect();
      el.removeEventListener('focusout', onFocusOut);
    };
  }, [margin]);

  return [ref, near] as const;
}
