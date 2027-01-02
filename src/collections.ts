/**
 * The seven library sections. Each has its own page, which opens the app on that section.
 * `title` is the heading on the page. `searchTitle` is the browser tab and search result title: the words people search for.
 */
export const SECTIONS = {
  patterns: { path: '/patterns', label: 'Patterns', title: 'UI patterns', searchTitle: 'UI patterns with live demos, code, and prompts' },
  dictionary: { path: '/dictionary', label: 'Dictionary', title: 'UI dictionary', searchTitle: 'UI/UX dictionary: exact design terms and examples' },
  sound: { path: '/sound', label: 'Sound', title: 'UI sounds', searchTitle: 'UI sound effects with Web Audio code' },
  styles: { path: '/styles', label: 'Styles', title: 'Style kits, fonts, color, and layouts', searchTitle: 'Website style kits, font pairings, and color' },
  guidelines: { path: '/hig', label: 'Guidelines', title: 'Guidelines and HIG chapters', searchTitle: 'Apple HIG, Material 3, and WCAG rules in short' },
  prompts: { path: '/prompts', label: 'Prompts', title: 'Prompts for coding agents', searchTitle: 'UI design prompts for Claude Code, Cursor, and Codex' },
  explore: { path: '/explore', label: 'Explore', title: 'Templates, websites, and tools', searchTitle: 'Website templates, design examples, and UI tools' },
} as const;

export type Section = keyof typeof SECTIONS;
export const SECTION_IDS = Object.keys(SECTIONS) as Section[];

export const HOME_TITLE = 'ui.md — UI patterns and design prompts for AI agents';
export const sectionTitle = (id: Section) => `${SECTIONS[id].searchTitle} — ui.md`;
