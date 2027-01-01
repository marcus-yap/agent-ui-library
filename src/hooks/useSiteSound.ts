import { useState } from 'react';
import type { SoundPresetId } from '../types/catalog';
import { playUiSound, type PlaySoundOptions } from '../utils/uiSoundEngine';

const STORAGE_KEY = 'agent-ui-sound-enabled';

export type PlaySiteSound = (preset: SoundPresetId, opts?: PlaySoundOptions) => void;

/** Interface sounds: off by default, remembered, and silent under reduced motion. */
export function useSiteSound() {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });

  const playSiteSound: PlaySiteSound = (preset, opts) => {
    if (!soundEnabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    playUiSound(preset, opts);
  };

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next ? '1' : '0');
    } catch {
      // ignore storage errors
    }
    if (next) playUiSound('detent-dial-tick', { volume: 0.3 });
  };

  return { soundEnabled, toggleSound, playSiteSound };
}
