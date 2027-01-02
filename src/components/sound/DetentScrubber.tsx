import { useRef, useState } from 'react';
import { ByInput, releaseTouch } from '../../patterns/touch';
import { playUiSound } from '../../utils/uiSoundEngine';

/** Row of ticks. Each one plays a detent sound on click or while dragging across. */
export function DetentScrubber({ volume, muted }: { volume: number; muted: boolean }) {
  const [scrubIdx, setScrubIdx] = useState(5);
  const lastScrubRef = useRef(0);

  const fireScrubTick = (idx: number) => {
    if (idx === scrubIdx) return;
    setScrubIdx(idx);
    const now = Date.now();
    if (!muted && now - lastScrubRef.current > 32) {
      lastScrubRef.current = now;
      playUiSound('detent-dial-tick', { volume, pitchJitter: true });
    }
  };

  return (
    <div className="rounded-[18px] bg-[var(--surface-subtle)] p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="space-y-0.5">
        <div className="text-[13px] font-semibold text-[var(--ink)]">
          Rapid detent scrubber
        </div>
        <p className="text-[12px] text-[var(--ink-muted)]">
          <ByInput mouse="Click" touch="Tap" /> or slide across the ticks. The pitch changes by up to 4% each time, like a real dial.
        </p>
      </div>
      <div
        onPointerDown={releaseTouch}
        className="touch-exact touch-pan-y select-none flex items-center max-sm:w-full"
        role="group" aria-label="Rapid detent scrubber">
        {Array.from({ length: 12 }, (_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              setScrubIdx(idx);
              if (!muted) playUiSound('detent-dial-tick', { volume, pitchJitter: true });
            }}
            onPointerEnter={(e) => {
              if (e.buttons === 1) fireScrubTick(idx);
            }}
            className="group/tick flex h-8 pointer-coarse:h-11 w-6 max-sm:w-auto max-sm:flex-1 pointer-coarse:sm:w-8 items-center justify-center cursor-pointer"
            aria-label={`Tick ${idx + 1}`}
            aria-pressed={scrubIdx === idx}
          >
            <span
              className={`w-2.5 sm:w-3 rounded-full transition-[height,background-color] duration-100 ${
                scrubIdx === idx
                  ? 'h-8 bg-[var(--accent)]'
                  : 'h-5 bg-[var(--ring-strong)] group-hover/tick:bg-[var(--ink-subtle)]'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
