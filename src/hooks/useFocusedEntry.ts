import { useEffect, useRef, useState } from 'react';

/**
 * Scroll to the entry that search or a cross-link asked for, and highlight it for a moment.
 * @param onReveal Clears filters that could hide the entry.
 * @returns The ID of the entry to highlight.
 */
export function useFocusedEntry(
  focusedId: string | null | undefined,
  elementIdPrefix: string,
  onReveal: () => void,
  topOffset = 96,
) {
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const reveal = useRef(onReveal);
  useEffect(() => {
    reveal.current = onReveal;
  });

  useEffect(() => {
    if (!focusedId) return;
    reveal.current();
    setHighlightedId(focusedId);
    const scrollToEntry = () => {
      const el = document.getElementById(`${elementIdPrefix}${focusedId}`);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - topOffset;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    };
    // Scroll once the entry is rendered, then again after late layout changes.
    const frame = window.requestAnimationFrame(() => window.requestAnimationFrame(scrollToEntry));
    const again = window.setTimeout(scrollToEntry, 180);
    const clear = window.setTimeout(() => setHighlightedId((id) => (id === focusedId ? null : id)), 1400);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(again);
      window.clearTimeout(clear);
    };
  }, [focusedId, elementIdPrefix, topOffset]);

  return highlightedId;
}
