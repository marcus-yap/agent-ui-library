import { useCallback, useEffect, useRef } from 'react';

/** `setTimeout` for a demo. Waiting timers stop when the demo leaves the page, which happens on each long scroll. */
export function useLater() {
  const timers = useRef(new Set<number>());
  useEffect(() => {
    const waiting = timers.current;
    return () => {
      waiting.forEach((id) => window.clearTimeout(id));
      waiting.clear();
    };
  }, []);
  return useCallback((run: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timers.current.delete(id);
      run();
    }, ms);
    timers.current.add(id);
  }, []);
}
