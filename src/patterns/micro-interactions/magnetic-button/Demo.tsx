import { useState } from 'react';

export function Demo() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);
  const [showField, setShowField] = useState(false);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.28;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
    setActive(true);
    setOffset({
      x: Math.max(-10, Math.min(10, dx)),
      y: Math.max(-10, Math.min(10, dy)),
    });
  };

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div
        onPointerDown={onMove}
        onPointerMove={onMove}
        onPointerLeave={() => {
          setActive(false);
          setOffset({ x: 0, y: 0 });
        }}
        className={`touch-pan-y relative px-8 py-4 flex items-center justify-center rounded-full transition-colors ${
          showField ? 'border border-dashed border-[var(--accent)]/45 bg-[var(--accent-soft)]/30' : 'border border-transparent'
        }`}
      >
        {showField && (
          <svg
            aria-hidden="true"
            viewBox="-96 -42 192 84"
            className="pointer-events-none absolute inset-0 w-full h-full z-20"
          >
            <circle cx="0" cy="0" r="2.5" fill="var(--accent)" opacity="0.6" />
            <line
              x1="0"
              y1="0"
              x2={offset.x * 2.4}
              y2={offset.y * 2.4}
              stroke="var(--accent)"
              strokeWidth="1.5"
              strokeDasharray="2 2"
            />
            <circle cx={offset.x * 2.4} cy={offset.y * 2.4} r="3" fill="var(--accent)" />
          </svg>
        )}
        <button
          type="button"
          style={{
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
            transition: active
              ? 'transform 90ms ease-out'
              : 'transform 360ms cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
          className="relative z-10 px-5 py-2.5 rounded-full bg-[var(--ink)] text-[var(--bg)] text-sm font-medium shadow-md active:scale-95 cursor-pointer"
        >
          Get started
        </button>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-pressed={showField}
          onClick={() => setShowField((v) => !v)}
          className={`px-2 py-0.5 rounded-full text-[10px] font-medium transition cursor-pointer ${
            showField
              ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
              : 'bg-[var(--surface)] text-[var(--ink-muted)] shadow-[0_0_0_1px_var(--ring)] hover:text-[var(--ink)]'
          }`}
        >
          {showField ? 'Field: ON' : 'Show field'}
        </button>
        {showField && (
          <span className="text-[10px] font-mono tabular-nums text-[var(--ink-subtle)]">
            dx:{offset.x.toFixed(1)} · dy:{offset.y.toFixed(1)}px
          </span>
        )}
      </div>
    </div>
  );
}
