import { useEffect, useRef, useState } from 'react';
import { DemoModeToggle } from '../../DemoModeToggle';

export function Demo() {
  const [slot, setSlot] = useState(0);
  const [crafted, setCrafted] = useState(true);
  const [pendingCount, setPendingCount] = useState(0);
  const queueRef = useRef<number[]>([]);
  const busyRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const slots = [0, 1, 2, 3];

  const clearQueue = () => {
    queueRef.current = [];
    busyRef.current = false;
    setPendingCount(0);
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => () => {
    if (timerRef.current !== null) clearTimeout(timerRef.current);
  }, []);

  const drainQueue = () => {
    const next = queueRef.current.shift();
    setPendingCount(queueRef.current.length);
    if (next === undefined) {
      busyRef.current = false;
      return;
    }
    busyRef.current = true;
    setSlot(next);
    timerRef.current = window.setTimeout(drainQueue, 380);
  };

  const selectSlot = (s: number) => {
    if (crafted) {
      setSlot(s);
      return;
    }
    queueRef.current.push(s);
    if (!busyRef.current) {
      drainQueue();
    } else {
      setPendingCount(queueRef.current.length);
    }
  };

  return (
    <div className="w-56 flex flex-col items-center gap-2.5">
      <DemoModeToggle
        crafted={crafted}
        onChange={(v) => {
          clearQueue();
          setCrafted(v);
        }}
        craftedLabel="Interruptible"
        naiveLabel="Queued"
      />
      <div className="w-full relative h-10 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] p-1 grid grid-cols-4">
        <span
          aria-hidden="true"
          className={`absolute top-1 bottom-1 left-1 w-[calc((100%-8px)/4)] rounded-lg transition-transform duration-360 ${
            crafted ? 'bg-[var(--accent)]' : 'bg-rose-600/90'
          }`}
          style={{
            transitionTimingFunction: crafted ? 'cubic-bezier(0.22, 1, 0.36, 1)' : 'linear',
            transform: `translateX(${slot * 100}%)`,
          }}
        />
        {slots.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => selectSlot(s)}
            className={`relative z-10 text-xs font-medium transition-colors cursor-pointer ${
              slot === s ? 'text-white' : 'text-[var(--ink-muted)]'
            }`}
          >
            {s + 1}
          </button>
        ))}
      </div>
      <span className="text-[10.5px] text-center text-[var(--ink-muted)] tabular-nums">
        {crafted
          ? 'Click rapidly — retargets mid-flight.'
          : pendingCount > 0
            ? `Queue: ${pendingCount} waiting (laggy)`
            : 'Click 1 → 4 → 2 fast to queue lag.'}
      </span>
    </div>
  );
}
