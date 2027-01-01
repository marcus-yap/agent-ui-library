import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'radial-pie-menu',
  title: 'Radial pie action menu',
  category: 'desktop-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Pops a circular 4-sector action wheel centered directly on the cursor so directional flicks or clicks trigger actions at equal Fitts’s Law distance.',
  whenToUse: 'Creative editors, stylus/Apple Pencil tools, 3D apps, and quick media tagging.',
  prompt: 'Implement a radial pie menu: open a circular cluster of 4–6 actions positioned around the pointer click point (clamped inside bounds); highlight whichever quadrant matches pointer angle/hover, commit immediately on click/release, and dismiss on Escape or center click.',
  timingSpec: '140ms scale 0.88 → 1 · equal radius',
  interactionHint: 'Click stage to open wheel',
  dos: [
    'Keep sector count compact (4–6 max) with short single-word labels or icons.',
    'Clamp menu center inside container padding so no wedge clips off-edge.',
  ],
  donts: [
    'Do not pack 12+ tiny wedges into a radial wheel.',
    'Do not replace standard right-click lists where users expect 10+ commands.',
  ],
  codeSnippet: `// Place items evenly around circle at radius R using cos/sin angles
const x = Math.cos(angle) * radius;
const y = Math.sin(angle) * radius;`,
  tags: ['blender', 'apple-pencil', 'radial', 'pie', 'menu', 'desktop', 'fitts'],
};
