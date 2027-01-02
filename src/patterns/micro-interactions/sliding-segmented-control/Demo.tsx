import { useState } from 'react';
import { moveWithArrows } from '../../../utils/moveWithArrows';

export function Demo() {
  const options = ['Day', 'Week', 'Month'];
  const [index, setIndex] = useState(0);
  return (
    <div
      role="tablist"
      aria-label="Timeframe"
      onKeyDown={moveWithArrows}
      className="relative inline-grid grid-cols-3 p-1 rounded-xl bg-zinc-200/70 dark:bg-zinc-800/80 w-56"
    >
      <span
        aria-hidden="true"
        className="absolute top-1 bottom-1 left-1 w-[calc((100%-8px)/3)] rounded-lg bg-[var(--surface)] shadow-sm transition-transform duration-240 ease-out"
        style={{ transform: `translateX(${index * 100}%)` }}
      />
      {options.map((opt, i) => (
        <button
          key={opt}
          type="button"
          role="tab"
          aria-selected={index === i}
          tabIndex={index === i ? 0 : -1}
          onClick={() => setIndex(i)}
          className={`relative z-10 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
            index === i ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
