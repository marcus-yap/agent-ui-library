import { useCallback, useInsertionEffect, useRef } from 'react';

/** A callback that never changes identity but always runs the newest version. Lets memo() children skip renders. */
export function useStableCallback<Args extends unknown[], Result>(callback: (...args: Args) => Result) {
  const latest = useRef(callback);
  useInsertionEffect(() => {
    latest.current = callback;
  });
  return useCallback((...args: Args) => latest.current(...args), []);
}
