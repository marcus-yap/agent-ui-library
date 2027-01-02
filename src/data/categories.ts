import type {
  CategoryMeta,
  EcosystemCategoryId,
  Platform,
  PromptCategoryId,
  SoundCategoryId,
  UseCaseId,
  WebsiteCategoryId,
} from '../types/catalog';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'micro-interactions',
    title: 'Micro-Interactions & Tactile Controls',
    shortTitle: 'Controls',
    description: 'Toggles, buttons, checkboxes, sliders, and icons that give clear physical feedback.',
    skillPath: 'skills/ui-craft-motion/SKILL.md',
  },
  {
    id: 'spatial-motion',
    title: 'Spatial Motion, Transitions & Physics',
    shortTitle: 'Motion',
    description: 'Arc trajectories, drag tilt, reorder gaps, progressive blur, modals, and easing guides.',
    skillPath: 'skills/ui-craft-motion/SKILL.md',
  },
  {
    id: 'loading-feedback',
    title: 'Loading, Perceived Performance & Feedback',
    shortTitle: 'Loading',
    description: 'Skeletons, BlurHash, optimistic updates, SWR, prefetching, stacked toasts, and undo flows.',
    skillPath: 'skills/ui-product-polish/SKILL.md',
  },
  {
    id: 'navigation-ergonomics',
    title: 'Navigation, Menus & Ergonomics',
    shortTitle: 'Navigation',
    description: 'Command menus, safe triangles, hit slop, roving tabindex, and layout-shift-free scroll rules.',
    skillPath: 'skills/ui-product-polish/SKILL.md',
  },
  {
    id: 'typography-forms',
    title: 'Typography, Forms & Surface Details',
    shortTitle: 'Type & Forms',
    description: 'Tabular numerals, balanced headlines, concentric radii, OTP autofill, inline rename, and STE copy.',
    skillPath: 'skills/ui-product-polish/SKILL.md',
  },
  {
    id: 'mobile-patterns',
    title: 'Mobile Craft (iOS & Android)',
    shortTitle: 'Mobile',
    description: 'Rubber-band overscroll, pull-to-refresh, Dynamic Island morph, swipe rows, detents, and thumb zones.',
    skillPath: 'skills/ui-mobile-desktop/SKILL.md',
  },
  {
    id: 'desktop-patterns',
    title: 'Desktop Craft (macOS & Windows)',
    shortTitle: 'Desktop',
    description: 'Split panes, number scrubbers, native context menus, marquee select, dock magnification, and history stacks.',
    skillPath: 'skills/ui-mobile-desktop/SKILL.md',
  },
  {
    id: 'anti-patterns',
    title: 'AI Design Slop Anti-Patterns',
    shortTitle: 'Anti-Patterns',
    description: 'Side-by-side Slop vs. Crafted comparisons for the most common AI-generated frontend clichés.',
    skillPath: 'skills/ui-unslop/SKILL.md',
  },
];

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((category) => [category.id, category]),
) as Record<(typeof CATEGORIES)[number]['id'], CategoryMeta>;

export const PLATFORMS: { id: Platform; label: string }[] = [
  { id: 'web', label: 'Web' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'desktop', label: 'Desktop' },
];

export const USE_CASES: { id: UseCaseId; label: string; description: string }[] = [
  { id: 'landing-page', label: 'Landing Page', description: 'Hero polish, scroll reveals, typography, and anti-slop checks.' },
  { id: 'saas-dashboard', label: 'SaaS Dashboard', description: 'SWR, skeletons, tabular numbers, command menus, and dense ergonomics.' },
  { id: 'mobile-app', label: 'Mobile App', description: 'iOS & Android physics, touch targets, sheets, safe areas, and gestures.' },
  { id: 'desktop-tool', label: 'Desktop Tool', description: 'Keyboard-first workflows, split panes, scrubbers, and context menus.' },
  { id: 'ai-app', label: 'AI / Agent App', description: 'Edge glow, reasoning scroll, dot loaders, optimistic state, and STE copy.' },
  { id: 'forms-checkout', label: 'Forms & Checkout', description: 'OTP autofill, idempotency keys, blur validation, and hold-to-confirm.' },
  { id: 'design-audit', label: 'Design Audit', description: '18 AI-slop comparisons plus reduced-motion and accessibility checks.' },
];

export const PROMPT_CATEGORIES: { id: PromptCategoryId; label: string; description: string }[] = [
  { id: 'writing-copy', label: 'Writing & UI Copy', description: 'Clear, direct prose rules like ASD-STE100 Simplified Technical English.' },
  { id: 'design-anti-slop', label: 'Design & Anti-Slop', description: 'DESIGN.md briefs, 3-step unslop workflows, and typography/color locks.' },
  { id: 'motion-platform', label: 'Motion, Mobile & Desktop', description: 'Exact animation specs, Jakub Krehel 10% audits, and native-feeling polish passes.' },
  { id: 'verification-workflow', label: 'Verification & Workflows', description: 'Real-browser verification loops, interview-first scoping, and artifact shipping.' },
  { id: 'prompt-anti-patterns', label: 'Prompt Anti-Patterns', description: 'Weak vague prompts vs. high-craft constrained prompts side-by-side.' },
];

export const ECOSYSTEM_CATEGORIES: { id: EcosystemCategoryId; label: string; description: string }[] = [
  { id: 'component-libraries', label: 'UI Libraries for Agents', description: 'Copy-paste source registries and headless primitives coding agents can own and edit.' },
  { id: 'agent-skills', label: 'Agent Skills & Plugins', description: 'Reusable SKILL.md packs and plugins for Claude Code, Cursor, Codex, and Antigravity.' },
  { id: 'motion-guides', label: 'Motion & Craft Guides', description: 'Authoritative design-engineering references on easing, springs, and polish.' },
  { id: 'platform-higs', label: 'Mobile & Desktop HIGs', description: 'Official guidelines for Apple iOS/macOS, Google Material 3, and Microsoft Fluent 2.' },
  { id: 'inspiration-archives', label: 'Inspiration Archives', description: 'Real-world production UI screenshots, flows, and interaction video libraries.' },
];

export const WEBSITE_CATEGORIES: { id: WebsiteCategoryId; label: string; description: string }[] = [
  { id: 'apple-native', label: 'Apple & Native', description: 'System-first typography, calm hierarchy, materials, and native spatial precision.' },
  { id: 'dev-tools', label: 'Dev Tools & SaaS', description: 'High-contrast dark/light craft, keyboard velocity, and restrained product chrome.' },
  { id: 'craft-labs', label: 'Motion & Craft Labs', description: 'Design-engineer portfolios and interactive playgrounds demonstrating tactile motion.' },
  { id: 'editorial-type', label: 'Editorial & Type', description: 'Print-inspired rhythm, bold type pairing, industrial precision, and physical warmth.' },
  { id: 'consumer-mobile', label: 'Consumer & Mobile', description: 'Delightful cross-platform calendars, browsers, and utilities with fluid gestures.' },
  { id: 'design-systems', label: 'Design Systems', description: 'Accessible primitives, clear documentation anatomy, and living token references.' },
  { id: 'fintech-banking', label: 'Fintech & Banking', description: 'Money products that earn trust with real screens, plain fees, and readable legal notes.' },
  { id: 'ecommerce-retail', label: 'Ecommerce & Retail', description: 'Stores from skincare to luxury, with strong product pages, menus, and bags.' },
  { id: 'public-sector', label: 'Public Sector & Civic', description: 'Government services and systems that work for everyone, on any device.' },
  { id: 'data-viz', label: 'Data Viz & Dashboards', description: 'Charts that people can question: change the view, the place, and the year.' },
  { id: 'ai-products', label: 'AI Products', description: 'Prompt fields, cited answers, and output that people can check and change.' },
  { id: 'hospitality-travel', label: 'Hospitality & Travel', description: 'Hotels and trips, with booking in reach and photos that set the mood.' },
  { id: 'nonprofit-impact', label: 'Nonprofit & Impact', description: 'Causes that show proof, and make it easy to give.' },
];

export const SOUND_CATEGORIES: { id: SoundCategoryId; label: string; description: string }[] = [
  { id: 'tactile-controls', label: 'Tactile Controls', description: 'Short micro-clicks, pops, ticks, and snaps under 45ms that make switches and dials feel physical.' },
  { id: 'state-feedback', label: 'State & Feedback', description: 'Restrained chimes, damped thuds, and gentle pings confirming success, warning, or arrival.' },
  { id: 'gestures-navigation', label: 'Gestures & Nav', description: 'Filtered noise sweeps and tension ramps synchronized directly to touch drag and hold actions.' },
  { id: 'sound-anti-patterns', label: 'Audio Anti-Patterns', description: 'Harsh, repetitive, or unrequested UI sounds contrasted side-by-side with crafted replacements.' },
];
