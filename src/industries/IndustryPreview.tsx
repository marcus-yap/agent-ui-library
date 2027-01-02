import { lazy, Suspense, useEffect, type ComponentType, type CSSProperties } from 'react';
import { industryKit } from '../brand/industry';
import { resolveThemes, type Theme } from '../brand/palette';
import { LoadBoundary } from '../components/LoadBoundary';
import { lookOr, withLook, type StudioLookId } from '../data/industryLooks';
import type { Industry, IndustryLookId } from '../types/catalog';
import type { LookProps } from './looks/shared';

const PREVIEWS: Record<string, ComponentType> = {
  'restaurant-fast-casual': lazy(() => import('./FastCasual')),
  'restaurant-fast-food': lazy(() => import('./FastFood')),
  'restaurant-bistro': lazy(() => import('./Bistro')),
  'bakery-cafe': lazy(() => import('./Bakery')),
  'hair-salon': lazy(() => import('./Salon')),
  'dental-clinic': lazy(() => import('./Dental')),
  'fitness-studio': lazy(() => import('./Fitness')),
  'marketing-agency': lazy(() => import('./Agency')),
  'home-services': lazy(() => import('./HomeServices')),
  'skincare-product': lazy(() => import('./Skincare')),
  'audio-product': lazy(() => import('./Speaker')),
  'saas-invoicing': lazy(() => import('./Invoicing')),
};
export const PREVIEW_IDS = Object.keys(PREVIEWS);
/** The looks that all businesses share. The illustrated look has its own preview for each business that has one, above. */
const LOOKS: Record<StudioLookId, ComponentType<LookProps>> = {
  minimalist: lazy(() => import('./looks/Minimalist')),
  'modern-clean': lazy(() => import('./looks/ModernClean')),
  'sleek-premium': lazy(() => import('./looks/SleekPremium')),
  luxury: lazy(() => import('./looks/Luxury')),
  editorial: lazy(() => import('./looks/Editorial')),
  bold: lazy(() => import('./looks/Bold')),
  playful: lazy(() => import('./looks/Playful')),
  vibrant: lazy(() => import('./looks/Vibrant')),
  retro: lazy(() => import('./looks/Retro')),
  vintage: lazy(() => import('./looks/Vintage')),
  classic: lazy(() => import('./looks/Classic')),
  artisanal: lazy(() => import('./looks/Artisanal')),
  corporate: lazy(() => import('./looks/Corporate')),
  clinical: lazy(() => import('./looks/Clinical')),
  'dark-moody': lazy(() => import('./looks/DarkMoody')),
  futuristic: lazy(() => import('./looks/Futuristic')),
  industrial: lazy(() => import('./looks/Industrial')),
};

const loadedFonts = new Set<string>();
function loadFont(fontImport?: string) {
  const href = fontImport?.match(/url\('([^']+)'\)/)?.[1];
  if (!href || loadedFonts.has(href)) return;
  loadedFonts.add(href);
  document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href }));
}

/** A working piece of the site for one business, in its own colors and fonts. Give the parent a height. */
export function IndustryPreview({ industry: base, lookId: wanted }: { industry: Industry; lookId: IndustryLookId }) {
  const lookId = lookOr(base, wanted);
  const industry = withLook(base, lookId);
  const { look } = industry;
  useEffect(() => loadFont(look.fontImport), [look.fontImport]);
  // The same colors as in the tokens file, which are adjusted for contrast.
  const theme = resolveThemes(industryKit(industry), look.mode, null)[look.mode] as Theme;
  const Illustrated = PREVIEWS[industry.id];
  const Studio = lookId === 'illustrated' ? null : LOOKS[lookId];
  const style = {
    '--t-bg': theme.bg, '--t-surface': theme.surface, '--t-ink': theme.ink, '--t-muted': theme.muted,
    '--t-accent': theme.accent, '--t-on-accent': theme.onAccent, '--t-accent-text': theme.accentText,
    '--t-border': theme.border, '--t-control': theme.control, '--t-danger': theme.danger,
    '--t-display': look.displayCss, '--t-weight': look.displayFont.match(/\d{3}/)?.[0] ?? '600',
    '--t-radius-control': `${Math.min(look.radiusPx, 12)}px`,
    '--accent': theme.ink, // the color of the focus ring
    backgroundColor: theme.bg, color: theme.ink, fontFamily: look.bodyCss,
  } as CSSProperties;
  return (
    <div className="@container h-full" style={style}>
      <LoadBoundary fallback={<p className="p-5 text-[13px]">The preview did not load. Reload the page.</p>}>
        <Suspense fallback={null}>{Studio ? <Studio industry={industry} /> : Illustrated ? <Illustrated /> : null}</Suspense>
      </LoadBoundary>
    </div>
  );
}
