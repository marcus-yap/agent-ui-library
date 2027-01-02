import { useState } from 'react';
import { releaseTouch } from '../../touch';

export function Demo() {
  const [pos, setPos] = useState({ x: 100, y: 70, inside: false, overTarget: false });

  return (
    <div
      onPointerDown={releaseTouch}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos((p) => ({ ...p, x: e.clientX - r.left, y: e.clientY - r.top, inside: true }));
      }}
      onPointerLeave={() => setPos((p) => ({ ...p, inside: false, overTarget: false }))}
      className="touch-none select-none relative w-56 h-32 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] flex items-center justify-center overflow-hidden cursor-none"
    >
      <button
        type="button"
        onPointerEnter={() => setPos((p) => ({ ...p, overTarget: true }))}
        onPointerLeave={() => setPos((p) => ({ ...p, overTarget: false }))}
        className="px-4 py-1.5 rounded-full bg-[var(--surface-subtle)] text-xs font-medium text-[var(--ink)] cursor-none"
      >
        Target
      </button>
      {pos.inside && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 rounded-full border border-[var(--accent)] flex items-center justify-center text-[9px] font-medium text-[var(--accent-text)]"
          style={{
            width: pos.overTarget ? 44 : 18,
            height: pos.overTarget ? 44 : 18,
            backgroundColor: pos.overTarget ? 'var(--accent-soft)' : 'transparent',
            transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
            transition: 'width 160ms ease-out, height 160ms ease-out, background-color 160ms ease',
          }}
        >
          {pos.overTarget ? 'View' : ''}
        </div>
      )}
    </div>
  );
}
