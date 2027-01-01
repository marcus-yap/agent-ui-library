import { useState } from 'react';

export function Demo() {
  const [atBottom, setAtBottom] = useState(true);
  return (
    <div className="w-56 flex flex-col items-center gap-2">
      <div className={`relative w-full h-24 rounded-xl bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring-strong)] p-2 flex flex-col ${atBottom ? 'justify-end' : 'justify-start'}`}>
        <div className="relative self-start">
          <div
            className={`absolute left-0 w-28 px-2 py-1 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-[10px] font-medium shadow-md ${
              atBottom ? 'bottom-full mb-1.5' : 'top-full mt-1.5'
            }`}
          >
            {atBottom ? 'Flipped above ↑' : 'Opens below ↓'}
          </div>
          <span className="inline-block px-2.5 py-1 rounded-lg bg-[var(--accent)] text-[var(--on-accent)] text-[10.5px] font-medium">
            Trigger
          </span>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setAtBottom((b) => !b)}
        className="text-[11px] font-medium text-[var(--accent-text)] cursor-pointer"
      >
        Move trigger to {atBottom ? 'top edge' : 'bottom edge'}
      </button>
    </div>
  );
}
