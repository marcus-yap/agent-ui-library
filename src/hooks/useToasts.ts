import { useCallback, useRef, useState } from 'react';
import type { ToastNotice } from '../components/UndoToast';

export type PushToast = (message: string, onAction?: () => void, actionLabel?: string) => void;

/** Up to three stacked notices, each with an optional action. */
export function useToasts() {
  const [toasts, setToasts] = useState<ToastNotice[]>([]);
  const nextId = useRef(0);

  const dismissToast = useCallback((id: number) => setToasts((prev) => prev.filter((t) => t.id !== id)), []);
  const pushToast = useCallback<PushToast>((message, onAction, actionLabel = 'Undo') => {
    const id = ++nextId.current;
    setToasts((prev) => [...prev.slice(-2), { id, message, actionLabel, onAction }]);
  }, []);

  return { toasts, pushToast, dismissToast };
}
