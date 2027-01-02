import { useCallback, useEffect, useRef, useState } from 'react';

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
}

/**
 * Copy text and report success for a moment.
 * With several copy buttons, pass a key for each one and compare it with `copiedKey`.
 */
export function useCopy(resetMs = 1500) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = useCallback(
    async (text: string, key = '') => {
      await copyText(text);
      setCopiedKey(key);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopiedKey(null), resetMs);
    },
    [resetMs],
  );
  const reset = useCallback(() => {
    window.clearTimeout(timer.current);
    setCopiedKey(null);
  }, []);

  return { copied: copiedKey !== null, copiedKey, copy, reset };
}
