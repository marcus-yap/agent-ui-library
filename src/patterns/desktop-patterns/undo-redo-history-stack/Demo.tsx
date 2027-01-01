import { useState } from 'react';
import { Redo2, Undo2 } from 'lucide-react';

export function Demo() {
  const [history, setHistory] = useState<boolean[][]>([[true, false, false, true]]);
  const [index, setIndex] = useState(0);
  const current = history[index];

  const toggle = (cell: number) => {
    const next = current.map((v, i) => (i === cell ? !v : v));
    const trimmed = history.slice(0, index + 1);
    trimmed.push(next);
    setHistory(trimmed);
    setIndex(trimmed.length - 1);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex gap-2">
        {current.map((on, i) => (
          <button
            key={i}
            type="button"
            onClick={() => toggle(i)}
            aria-label={`Toggle block ${i + 1}`}
            className={`w-9 h-9 rounded-lg transition-colors cursor-pointer ${
              on ? 'bg-[var(--accent)]' : 'bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)]'
            }`}
          />
        ))}
      </div>
      <div className="flex items-center gap-2 text-xs">
        <button
          type="button"
          disabled={index === 0}
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          className="px-2 py-1 rounded-md bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] disabled:opacity-35 inline-flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed"
        >
          <Undo2 className="w-3 h-3" /> Undo
        </button>
        <span className="tabular-nums text-[11px] font-mono text-[var(--ink-muted)]">
          {index + 1}/{history.length}
        </span>
        <button
          type="button"
          disabled={index === history.length - 1}
          onClick={() => setIndex((i) => Math.min(history.length - 1, i + 1))}
          className="px-2 py-1 rounded-md bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] disabled:opacity-35 inline-flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed"
        >
          Redo <Redo2 className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
