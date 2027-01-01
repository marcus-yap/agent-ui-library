import { BookA, BookOpen, Compass, Layers, Palette, Terminal, Volume2 } from 'lucide-react';
import type { ExploreSubTab } from '../components/ExploreView';
import type { StylesSubView } from '../components/StylesView';

export type Section = 'patterns' | 'dictionary' | 'sound' | 'styles' | 'guidelines' | 'prompts' | 'explore';

export const NAV_ITEMS: { id: Section; label: string; mobileLabel: string; Icon: typeof Layers }[] = [
  { id: 'patterns', label: 'Patterns', mobileLabel: 'Patterns', Icon: Layers },
  { id: 'dictionary', label: 'Dictionary', mobileLabel: 'Dict', Icon: BookA },
  { id: 'sound', label: 'Sound', mobileLabel: 'Sound', Icon: Volume2 },
  { id: 'styles', label: 'Styles', mobileLabel: 'Styles', Icon: Palette },
  { id: 'guidelines', label: 'Guidelines', mobileLabel: 'Guides', Icon: BookOpen },
  { id: 'prompts', label: 'Prompts', mobileLabel: 'Prompts', Icon: Terminal },
  { id: 'explore', label: 'Explore', mobileLabel: 'Explore', Icon: Compass },
];

export const SECTION_ORDER: Section[] = NAV_ITEMS.map((item) => item.id);
const VALID_SECTIONS = new Set<Section>(SECTION_ORDER);
const VALID_STYLES_SUBS = new Set<StylesSubView>(['kits', 'fonts', 'colors', 'blueprints']);

export function readInitialParams() {
  try {
    return new URLSearchParams(window.location.search);
  } catch {
    return new URLSearchParams();
  }
}

export function resolveInitialSection(): { section: Section; exploreSub: ExploreSubTab; stylesSub: StylesSubView } {
  const params = readInitialParams();
  const raw = params.get('tab');
  const rawSub = params.get('sub');
  if (raw === 'foundations') return { section: 'guidelines', exploreSub: 'websites', stylesSub: 'kits' };
  if (raw === 'playbook') return { section: 'styles', exploreSub: 'websites', stylesSub: 'colors' };
  if (raw === 'websites') return { section: 'explore', exploreSub: 'websites', stylesSub: 'kits' };
  if (raw === 'ecosystem') return { section: 'explore', exploreSub: 'ecosystem', stylesSub: 'kits' };
  if (raw && VALID_SECTIONS.has(raw as Section)) {
    const exploreSub: ExploreSubTab = rawSub === 'ecosystem' ? 'ecosystem' : 'websites';
    const stylesSub: StylesSubView =
      raw === 'styles' && rawSub && VALID_STYLES_SUBS.has(rawSub as StylesSubView)
        ? (rawSub as StylesSubView)
        : raw === 'styles' && rawSub === 'motion'
        ? 'colors'
        : 'kits';
    return { section: raw as Section, exploreSub, stylesSub };
  }
  return { section: 'patterns', exploreSub: 'websites', stylesSub: 'kits' };
}

export function hasInitialDeepLink(): boolean {
  const p = readInitialParams();
  return ['tab', 'sub', 'cat', 'use', 'platform', 'q', 'render', 'topic', 'sort'].some((k) => p.has(k));
}
