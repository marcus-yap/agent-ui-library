import { useState } from 'react';
import { Heart } from 'lucide-react';
import { useLater } from '../../useLater';

export function Demo() {
  const later = useLater();
  const [optimistic, setOptimistic] = useState(true);
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(42);
  const [syncing, setSyncing] = useState(false);

  const toggleLike = () => {
    if (syncing && !optimistic) return;
    const next = !liked;
    if (optimistic) {
      setLiked(next);
      setCount((c) => c + (next ? 1 : -1));
      setSyncing(true);
      later(() => setSyncing(false), 600);
    } else {
      setSyncing(true);
      later(() => {
        setLiked(next);
        setCount((c) => c + (next ? 1 : -1));
        setSyncing(false);
      }, 600);
    }
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="inline-flex rounded-full p-0.5 bg-[var(--surface)] shadow-[0_0_0_1px_var(--ring)] text-[11px] font-medium">
        <button
          type="button"
          onClick={() => setOptimistic(true)}
          className={`px-2.5 py-0.5 rounded-full cursor-pointer ${optimistic ? 'bg-[var(--ink)] text-[var(--bg)]' : 'text-[var(--ink-muted)]'}`}
        >
          Optimistic (0ms)
        </button>
        <button
          type="button"
          onClick={() => setOptimistic(false)}
          className={`px-2.5 py-0.5 rounded-full cursor-pointer ${!optimistic ? 'bg-[var(--ink)] text-[var(--bg)]' : 'text-[var(--ink-muted)]'}`}
        >
          Wait (600ms)
        </button>
      </div>
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={toggleLike}
          className={`px-4 py-2 rounded-full text-xs font-medium inline-flex items-center gap-1.5 shadow-[0_0_0_1px_var(--ring-strong)] active:scale-95 transition cursor-pointer ${
            liked ? 'bg-rose-500/12 text-rose-600 dark:text-rose-400' : 'bg-[var(--surface)] text-[var(--ink)]'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${liked ? 'fill-current' : ''}`} />
          <span className="tabular-nums">{count}</span>
        </button>
        <span className="text-[11px] text-[var(--ink-subtle)] w-16">
          {syncing ? 'Syncing...' : 'Synced'}
        </span>
      </div>
    </div>
  );
}
