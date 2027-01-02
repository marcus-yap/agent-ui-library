import { BookA, BookOpen, Compass, Layers, Palette, Terminal, Volume2 } from 'lucide-react';
import { HOME_TITLE, SECTIONS, SECTION_IDS, sectionTitle, type Section } from '../collections';
import type { ExploreSubTab } from '../components/ExploreView';
import type { StylesSubView } from '../components/StylesView';
import { SITE_URL } from '../site';

export type { Section };

const NAV_ICONS: Record<Section, { mobileLabel: string; Icon: typeof Layers }> = {
  patterns: { mobileLabel: 'Patterns', Icon: Layers },
  dictionary: { mobileLabel: 'Dict', Icon: BookA },
  sound: { mobileLabel: 'Sound', Icon: Volume2 },
  styles: { mobileLabel: 'Styles', Icon: Palette },
  guidelines: { mobileLabel: 'Guides', Icon: BookOpen },
  prompts: { mobileLabel: 'Prompts', Icon: Terminal },
  explore: { mobileLabel: 'Explore', Icon: Compass },
};

export const NAV_ITEMS = SECTION_IDS.map((id) => ({ id, label: SECTIONS[id].label, href: SECTIONS[id].path, ...NAV_ICONS[id] }));

/** What a URL opens. `home` is `/`: the hero, with Patterns below it. */
export interface Route {
  home: boolean;
  section: Section;
  stylesSub: StylesSubView;
  exploreSub: ExploreSubTab;
}

/** Names that `?tab=` accepted before sections had their own URLs, and the sub-view each one opened. */
const LEGACY_TABS: Record<string, { section: Section; sub?: string }> = {
  foundations: { section: 'guidelines' },
  playbook: { section: 'styles', sub: 'colors' },
  websites: { section: 'explore', sub: 'websites' },
  ecosystem: { section: 'explore', sub: 'ecosystem' },
  ...Object.fromEntries(SECTION_IDS.map((section) => [section, { section }])),
};

/** Parameters that only make sense inside a section. On `/` they mark a link made before sections had URLs. */
const SECTION_PARAMS = ['tab', 'sub', 'cat', 'use', 'platform', 'q', 'render', 'topic', 'sort'];

const STYLES_SUBS: readonly string[] = ['kits', 'fonts', 'colors', 'blueprints'] satisfies StylesSubView[];

const EXPLORE_SUBS: readonly string[] = ['industries', 'websites', 'ecosystem'] satisfies ExploreSubTab[];

/** `/index` and `/patterns.html` are the same pages as `/` and `/patterns`. */
const pagePath = (pathname: string) => pathname.replace(/\.html$/, '').replace(/\/(index)?$/, '') || '/';

/** Rewrite `/?tab=sound&…` to `/sound?…` in the address bar, without a page load. */
export function upgradeLegacyUrl() {
  const url = new URL(window.location.href);
  if (pagePath(url.pathname) !== '/' || !SECTION_PARAMS.some((key) => url.searchParams.has(key))) return;
  const tab = url.searchParams.get('tab') ?? 'patterns';
  const target = Object.hasOwn(LEGACY_TABS, tab) ? LEGACY_TABS[tab] : LEGACY_TABS.patterns;
  url.pathname = SECTIONS[target.section].path;
  url.searchParams.delete('tab');
  if (target.sub) url.searchParams.set('sub', target.sub);
  else if (tab !== target.section) url.searchParams.delete('sub');
  window.history.replaceState(window.history.state, '', url);
}

export function readRoute(): Route {
  const path = pagePath(window.location.pathname);
  const sub = new URLSearchParams(window.location.search).get('sub') ?? '';
  const section = SECTION_IDS.find((id) => SECTIONS[id].path === path);
  return {
    home: !section,
    section: section ?? 'patterns',
    // "motion" was a sub-view of Styles until it moved into the color page.
    stylesSub: sub === 'motion' ? 'colors' : STYLES_SUBS.includes(sub) ? (sub as StylesSubView) : 'kits',
    exploreSub: EXPLORE_SUBS.includes(sub) ? (sub as ExploreSubTab) : 'industries',
  };
}

/** Keep the tab title and the canonical link, which share menus read, in step with the address bar. */
export function syncPageMeta({ home, section }: Pick<Route, 'home' | 'section'>) {
  document.title = home ? HOME_TITLE : sectionTitle(section);
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonical) canonical.href = `${SITE_URL}${home ? '/' : SECTIONS[section].path}`;
}
