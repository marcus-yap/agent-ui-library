import { MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'amazon-safe-triangle',
  title: 'Amazon safe triangle',
  category: 'navigation-ergonomics',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Keeps a nested submenu open while the pointer travels diagonally across adjacent parent rows.',
  whenToUse: 'Mega-menus, nested context submenus, and desktop flyouts.',
  prompt: 'Implement an Amazon safe triangle aim corridor: when the pointer moves toward an open submenu corner triangle, keep the current submenu open instead of switching rows immediately.',
  timingSpec: 'Geometric cross-product check on pointermove',
  interactionHint: 'Hover rows & move diagonally',
  touchHint: 'Tap a row (the triangle helps a mouse)',
  dos: [
    'Compute a triangle from the pointer exit point to the submenu top-left and bottom-left corners.',
    'Offer a debug overlay during testing to verify hit corridors.',
  ],
  donts: [
    'Do not switch submenus on the exact pixel the cursor crosses a neighbor row.',
    'Do not use a sluggish fixed 500ms hover delay on straight vertical moves.',
  ],
  codeSnippet: `// Point-in-triangle check using barycentric signs keeps submenu stable
function inTriangle(p, a, b, c) {
  const s = (p1, p2, p3) => (p1.x - p3.x)*(p2.y - p3.y) - (p2.x - p3.x)*(p1.y - p3.y);
  const d1 = s(p, a, b), d2 = s(p, b, c), d3 = s(p, c, a);
  return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
}`,
  tags: ['submenu', 'menu', 'triangle', 'ergonomics'],
  source: MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE,
  platforms: ['web', 'desktop'],
  useCases: ['saas-dashboard', 'desktop-tool', 'landing-page'],
  whyItWorks:
    'Users naturally move their mouse in a straight diagonal line from a hovered category row toward items inside the open submenu. Without a triangular grace corridor, crossing adjacent rows closes the submenu mid-aim.',
  implementationGuide:
    'Use Floating UI’s `safePolygon()` helper in production React apps rather than hand-coding edge cases, or compute barycentric point-in-triangle tests from pointer exit point to submenu top-left and bottom-left corners.',
  realWorldExamples: ['Amazon Mega-Menu', 'macOS Finder Menus', 'Linear', 'Floating UI'],
};
