import { useCallback, useEffect, useRef, useState } from 'react';
import { createHeroBoundary, type HeroBoundary } from '../app/heroBoundary';
import { useStableCallback } from './useStableCallback';

interface WorkspaceScrollOptions {
  home: boolean;
  /** True while a dialog is open. */
  paused: boolean;
  /** Runs when a push gets through the edge of the hero. */
  onPass: () => void;
}

/**
 * Whether the visitor is past the homepage hero, and the resistance at its edge.
 * The navigation bar shows only past the hero.
 */
export function useWorkspaceScroll({ home, paused, onPass }: WorkspaceScrollOptions) {
  const [pastHero, setPastHero] = useState(false);
  const boundary = useRef<HeroBoundary | null>(null);
  const upBarRef = useRef<HTMLDivElement | null>(null);
  const passed = useStableCallback(onPass);

  useEffect(() => {
    const hero = document.getElementById('home-banner');
    const content = document.getElementById('workspace-tabs');
    if (!home || !hero || !content) return;
    const current = createHeroBoundary({ hero, content, upBar: upBarRef.current, onPastHero: setPastHero, onPass: passed });
    boundary.current = current;
    return () => {
      current.destroy();
      boundary.current = null;
    };
  }, [home, passed]);

  useEffect(() => boundary.current?.setPaused(paused), [home, paused]);

  const scrollToWorkspace = useCallback(() => boundary.current?.glideTo('content'), []);
  const scrollToHero = useCallback(() => boundary.current?.glideTo('hero'), []);
  return { inWorkspace: !home || pastHero, upBarRef, scrollToWorkspace, scrollToHero };
}
