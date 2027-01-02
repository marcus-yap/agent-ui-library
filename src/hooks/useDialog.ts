import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from 'react';
import { flushSync } from 'react-dom';
import { prefersReducedMotion } from '../utils/motion';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';

/** Open dialogs, newest last. Only the newest one reacts to the keyboard. */
const openDialogs: symbol[] = [];
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((run) => run());
const subscribe = (run: () => void) => {
  listeners.add(run);
  return () => {
    listeners.delete(run);
  };
};

/** True while a dialog is open. The app makes the page behind it inert. */
export const useAnyDialogOpen = () => useSyncExternalStore(subscribe, () => openDialogs.length > 0);

function keepTabInside(e: KeyboardEvent, dialog: HTMLElement) {
  const stops = [...dialog.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => el.tabIndex >= 0 && el.getClientRects().length > 0);
  if (stops.length === 0) return;
  const first = stops[0];
  const last = stops[stops.length - 1];
  const outside = !dialog.contains(document.activeElement);
  if (outside || document.activeElement === (e.shiftKey ? first : last)) {
    e.preventDefault();
    (e.shiftKey ? last : first).focus();
  }
}

interface DialogOptions {
  /** Truthy while the dialog is shown. A new value, such as another item, cancels an exit in progress. */
  open: unknown;
  /** Length of the exit animation. `onClose` runs when it ends. */
  exitMs: number;
  /** Gets focus when the dialog opens. Text in an input is also selected. */
  initialFocusRef: RefObject<HTMLElement | null>;
  onClose: () => void;
}

/**
 * Keyboard and focus behavior of a modal: focus moves in, Tab stays inside, Escape closes,
 * and focus returns to the element that opened it.
 * Put `dialogRef` on the role="dialog" element and use `closing` to start the exit animation.
 * To leave without the animation or the focus return, call your own `onClose`, not `close`.
 */
export function useDialog<T extends HTMLElement = HTMLDivElement>({ open, exitMs, initialFocusRef, onClose }: DialogOptions) {
  const dialogRef = useRef<T | null>(null);
  const [closing, setClosing] = useState(false);
  const exitTimer = useRef<number | undefined>(undefined);
  const returnFocusTo = useRef<Element | null>(null);
  const latestOnClose = useRef(onClose);
  useEffect(() => {
    latestOnClose.current = onClose;
  });

  const close = () => {
    if (exitTimer.current !== undefined) return;
    setClosing(true);
    exitTimer.current = window.setTimeout(() => {
      exitTimer.current = undefined;
      // At once, because the page behind the dialog cannot get focus until the dialog is gone.
      flushSync(() => latestOnClose.current());
      const target = returnFocusTo.current;
      if (target instanceof HTMLElement && target.isConnected) window.setTimeout(() => target.focus(), 0);
    }, prefersReducedMotion() ? 0 : exitMs);
  };

  // `close` only reads refs, so it does not need to be a dependency.
  useEffect(() => {
    if (!open) return;
    if (!dialogRef.current?.contains(document.activeElement)) returnFocusTo.current = document.activeElement;
    const focusTimer = window.setTimeout(() => {
      const el = initialFocusRef.current;
      el?.focus();
      if (el instanceof HTMLInputElement) el.select();
    }, 0);

    const id = Symbol('dialog');
    openDialogs.push(id);
    notify();
    const onKey = (e: KeyboardEvent) => {
      if (openDialogs[openDialogs.length - 1] !== id) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      } else if (e.key === 'Tab' && dialogRef.current) {
        keepTabInside(e, dialogRef.current);
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.clearTimeout(focusTimer);
      window.clearTimeout(exitTimer.current);
      exitTimer.current = undefined;
      setClosing(false);
      window.removeEventListener('keydown', onKey);
      openDialogs.splice(openDialogs.indexOf(id), 1);
      notify();
    };
  }, [open]);

  return { dialogRef, closing, close };
}
