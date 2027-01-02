/** The seven library sections. Each has its own page, which opens the app on that section. */
export const SECTIONS = {
  patterns: { path: '/patterns', label: 'Patterns', title: 'UI patterns' },
  dictionary: { path: '/dictionary', label: 'Dictionary', title: 'UI dictionary' },
  sound: { path: '/sound', label: 'Sound', title: 'UI sounds' },
  styles: { path: '/styles', label: 'Styles', title: 'Style kits, fonts, color, and layouts' },
  guidelines: { path: '/hig', label: 'Guidelines', title: 'Guidelines and HIG chapters' },
  prompts: { path: '/prompts', label: 'Prompts', title: 'Prompts for coding agents' },
  explore: { path: '/explore', label: 'Explore', title: 'Templates, websites, and tools' },
} as const;

export type Section = keyof typeof SECTIONS;
export const SECTION_IDS = Object.keys(SECTIONS) as Section[];

export const HOME_TITLE = 'ui.md — UI Patterns, Apple HIG, Sound & Anti-Slop API';
export const sectionTitle = (id: Section) => `${SECTIONS[id].title} — ui.md`;
