import { useEffect, useRef, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { DemoModeToggle } from '../../DemoModeToggle';

export function Demo() {
  const [count, setCount] = useState(0);
  const [flying, setFlying] = useState(false);
  const [curved, setCurved] = useState(true);
  const [target, setTarget] = useState<'cart' | 'dock'>('cart');
  const timerRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (timerRef.current !== null) clearTimeout(timerRef.current);
  }, []);

  const trigger = () => {
    if (flying) return;
    setFlying(true);
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setCount((c) => c + 1);
      setFlying(false);
    }, 520);
  };

  const dx = target === 'cart' ? 152 : 12;
  const dy = -82;

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="flex items-center gap-1.5">
        <DemoModeToggle
          crafted={curved}
          onChange={setCurved}
          craftedLabel="Arc"
          naiveLabel="Straight"
        />
        <div
          role="group"
          aria-label="Arc destination"
          className="inline-flex rounded-full p-0.5 bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[10px] font-medium"
        >
          {(['cart', 'dock'] as const).map((dest) => (
            <button
              key={dest}
              type="button"
              aria-pressed={target === dest}
              onClick={() => setTarget(dest)}
              className={`px-2 py-0.5 rounded-full capitalize cursor-pointer ${
                target === dest ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]' : 'text-[var(--ink-muted)]'
              }`}
            >
              {dest}
            </button>
          ))}
        </div>
      </div>

      <div className="relative w-60 h-[126px] flex flex-col justify-between p-3 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] overflow-hidden">
        {/* Dotted trajectory guide */}
        <svg
          aria-hidden="true"
          viewBox="0 0 240 126"
          className="pointer-events-none absolute inset-0 w-full h-full"
        >
          {target === 'cart' ? (
            <path
              d={curved ? 'M 32 94 Q 58 10 198 22' : 'M 32 94 L 198 22'}
              fill="none"
              stroke="var(--accent)"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
          ) : (
            <path
              d={curved ? 'M 32 94 Q 90 36 32 22' : 'M 32 94 L 32 22'}
              fill="none"
              stroke="var(--accent)"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
          )}
        </svg>

        <div className="relative z-10 flex items-center justify-between">
          <span
            className={`px-1.5 py-0.5 rounded-md text-[10px] font-medium transition ${
              target === 'dock'
                ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                : 'text-[var(--ink-muted)]'
            }`}
          >
            Dock {target === 'dock' && count > 0 ? `(${count})` : ''}
          </span>
          <span
            className={`relative inline-flex items-center gap-1 text-xs font-medium ${
              target === 'cart' ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)]'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span
              key={count}
              className={`min-w-4 h-4 px-1 rounded-full bg-[var(--accent)] text-[var(--on-accent)] text-[10px] tabular-nums flex items-center justify-center ${
                count > 0 && target === 'cart' ? 'demo-badge-pop' : ''
              }`}
            >
              {count}
            </span>
          </span>
        </div>

        {/* Flying dot split across X and Y easing wrappers for curved arc */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-6 bottom-5 z-20"
          style={{
            opacity: flying ? 1 : 0,
            transform: flying ? `translateX(${dx}px)` : 'translateX(0px)',
            transition: flying
              ? curved
                ? 'transform 520ms cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                : 'transform 520ms linear'
              : 'none',
          }}
        >
          <div
            className="w-4 h-4 rounded-md bg-gradient-to-br from-amber-400 to-blue-600 shadow-md"
            style={{
              transform: flying ? `translateY(${dy}px) scale(0.6)` : 'translateY(0px) scale(1)',
              transition: flying
                ? curved
                  ? 'transform 520ms cubic-bezier(0.18, -0.55, 0.35, 1)'
                  : 'transform 520ms linear'
                : 'none',
            }}
          />
        </div>

        <div className="relative z-10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-blue-600 shrink-0" />
            <div className="text-[11px] leading-tight">
              <div className="font-medium text-[var(--ink)]">Tea bowl</div>
              <div className="text-[var(--ink-muted)] tabular-nums">$32</div>
            </div>
          </div>
          <button
            type="button"
            onClick={trigger}
            className="px-2.5 py-1 rounded-lg bg-[var(--ink)] text-[var(--bg)] text-[10.5px] font-medium active:scale-95 transition cursor-pointer"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
