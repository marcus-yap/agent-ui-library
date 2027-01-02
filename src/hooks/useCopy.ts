import { useCallback, useEffect, useRef, useState } from 'react';

/** Returns false when the browser did not allow the copy. */
async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const focused = document.activeElement;
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.readOnly = true; // no keyboard on phones
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px'; // the page must not scroll to it
    // Inside an open dialog, because the page behind it cannot get focus.
    (focused?.closest('[role="dialog"]') ?? document.body).append(ta);
    ta.select();
    const done = document.execCommand('copy');
    ta.remove();
    if (focused instanceof HTMLElement) focused.focus({ preventScroll: true });
    return done;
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
    async (text: string, key = ''): Promise<boolean> => {
      if (!(await copyText(text))) return false;
      setCopiedKey(key);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopiedKey(null), resetMs);
      return true;
    },
    [resetMs],
  );
  const reset = useCallback(() => {
    window.clearTimeout(timer.current);
    setCopiedKey(null);
  }, []);

  return { copied: copiedKey !== null, copiedKey, copy, reset };
}
