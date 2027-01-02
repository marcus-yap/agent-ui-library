import { useMemo, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { SOUND_CATEGORIES } from '../data/categories';
import { SOUND_PRINCIPLES } from '../data/sounds';
import { useFocusedEntry } from '../hooks/useFocusedEntry';
import type { SoundCategoryId, SoundEntry } from '../types/catalog';
import { rankSounds } from '../utils/smartSearch';
import { CategoryGroup } from './CategoryFilter';
import { ClearableSearchInput } from './ClearableSearchInput';
import { EmptyResults } from './EmptyResults';
import { ViewHeader } from './ViewHeader';
import { DetentScrubber } from './sound/DetentScrubber';
import { SoundCard } from './sound/SoundCard';

interface SoundViewProps {
  sounds: SoundEntry[];
  focusedSoundId?: string | null;
  selectedSoundIds?: Set<string>;
  onToggleBrandSound?: (id: string) => void;
}

export function SoundView({ sounds, focusedSoundId, selectedSoundIds, onToggleBrandSound }: SoundViewProps) {
  const [cat, setCat] = useState<'all' | SoundCategoryId>('all');
  const [query, setQuery] = useState('');
  const [volume, setVolume] = useState(0.55);
  const [muted, setMuted] = useState(false);
  const clearFilters = () => {
    setCat('all');
    setQuery('');
  };
  const highlightedId = useFocusedEntry(focusedSoundId, 'sound-', clearFilters);

  const filtered = useMemo(() => {
    const scoped = cat === 'all' ? sounds : sounds.filter((s) => s.category === cat);
    return rankSounds(scoped, query).map((m) => m.item);
  }, [sounds, cat, query]);

  return (
    <div className="space-y-7">
      <ViewHeader
        title="Sound"
        subtitle="Tap to hear. Copy Web Audio specs."
        count={{ shown: filtered.length, total: sounds.length, filtered: cat !== 'all' || query.trim() !== '' }}
      >
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {/* Volume / Mute control */}
          <div className="h-9 px-3 rounded-full bg-[var(--surface-subtle)] flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? 'Unmute UI sounds' : 'Mute UI sounds'}
              className="text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
            >
              {muted ? <VolumeX className="w-3.5 h-3.5 text-red-500" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={muted ? 0 : volume}
              onChange={(e) => {
                const v = Number(e.target.value);
                setVolume(v);
                setMuted(v === 0);
              }}
              aria-label="Sound volume"
              className="w-16 accent-[var(--accent)] cursor-pointer"
            />
          </div>

          <ClearableSearchInput
            value={query}
            onChange={setQuery}
            placeholder="Filter click, chime…"
            ariaLabel="Filter sounds"
            className="h-9 flex-1 sm:w-52"
          />
        </div>
      </ViewHeader>

      <DetentScrubber volume={volume} muted={muted} />

      <CategoryGroup
        ariaLabel="Filter sounds by category"
        categories={SOUND_CATEGORIES}
        entries={sounds}
        value={cat}
        onChange={setCat}
      />

      {filtered.length === 0 ? (
        <EmptyResults
          title="No matching sounds"
          hint="Clear your search or switch category."
          onClear={clearFilters}
        />
      ) : (
        <div className="grid sm:grid-cols-2 min-[1700px]:grid-cols-3 gap-x-7 gap-y-10">
          {filtered.map((entry) => (
            <SoundCard
              key={entry.id}
              entry={entry}
              volume={volume}
              muted={muted}
              highlighted={highlightedId === entry.id}
              inBrand={selectedSoundIds?.has(entry.id) ?? false}
              onToggleBrand={onToggleBrandSound}
            />
          ))}
        </div>
      )}

      {/* Sound Engineering Principles */}
      <section className="pt-4 space-y-4">
        <div>
          <h3 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
            Sound engineering principles
          </h3>
          <p className="text-[13px] text-[var(--ink-muted)] mt-0.5">
            Four rules for tasteful UI audio.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-5">
          {SOUND_PRINCIPLES.map((p, idx) => (
            <div key={p.title} className="border-t border-[var(--ring)] pt-3.5 space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="text-[13.5px] font-semibold text-[var(--ink)]">{p.title}</h4>
                <span className="font-mono text-[10.5px] text-[var(--ink-subtle)] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="text-[12.5px] leading-[1.5] text-[var(--ink-muted)]">{p.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
