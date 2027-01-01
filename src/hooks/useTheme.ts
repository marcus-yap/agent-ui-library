import { useState } from 'react';
import type { PlaySiteSound } from './useSiteSound';

/** The `dark` class on <html>, set before first paint by /theme-init.js. */
export function useTheme(playSiteSound: PlaySiteSound) {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));

  const toggleTheme = () => {
    const root = document.documentElement;
    const next = !dark;
    root.classList.add('theme-switching');
    root.classList.toggle('dark', next);
    setDark(next);
    playSiteSound('soft-toggle-pop', { volume: 0.3, variant: next ? 'off' : 'on' });
    try {
      localStorage.setItem('agent-ui-theme', next ? 'dark' : 'light');
    } catch {
      // ignore
    }
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => root.classList.remove('theme-switching'));
    });
  };

  return { dark, toggleTheme };
}
