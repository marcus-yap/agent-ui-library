/** Connects the saved brand bag to the files and links built from it. Loaded with the checkout. */
import { MAX_BRIEF_LENGTH, MAX_LABEL_LENGTH, MAX_PACK_IDS, QUERY } from '../../api/_contract';
import type { BrandBagState } from '../types/catalog';
import type { ResolvedBrandBag } from '../utils/brandExport';
import { industryFont, industryKit } from './industry';
import { normalizeHex } from './palette';
import { buildBrandFile, cleanLabel, type BrandExportFormat, type BrandSpec } from './spec';

/** The picks as the input of buildBrandFile(). */
export function toBrandSpec(resolved: ResolvedBrandBag): BrandSpec {
  const { state, styleKit, fontPairing, ...lists } = resolved;
  return {
    ...lists,
    name: cleanLabel(state.projectName, MAX_LABEL_LENGTH),
    brief: cleanLabel(state.brief, MAX_BRIEF_LENGTH),
    platform: state.targetPlatform,
    mode: state.colorMode,
    accent: state.customAccent ? normalizeHex(state.customAccent.hex) : null,
    // A picked style or font replaces that part of the template. Its words stay.
    kit: styleKit ?? (resolved.industry ? industryKit(resolved.industry) : null),
    font: fontPairing ?? (resolved.industry ? industryFont(resolved.industry) : null),
  };
}

/** A link that serves the same file, or null when the picks do not fit in one request. */
export function buildPackUrl(origin: string, state: BrandBagState, format: BrandExportFormat): string | null {
  const ids = [
    state.industryId,
    state.styleKitId,
    state.fontPairingId,
    state.blueprintId,
    ...state.foundationIds,
    ...state.patternIds,
    ...state.soundIds,
    ...state.websiteIds,
    ...state.promptIds,
  ].filter((x): x is string => Boolean(x));
  const { maxLength } = QUERY.pack.ids.schema;
  if (ids.length === 0 || ids.length > MAX_PACK_IDS || ids.join(',').length > maxLength) return null;
  const params = new URLSearchParams({ export: format, ids: ids.join(',') });
  const name = cleanLabel(state.projectName, MAX_LABEL_LENGTH);
  const brief = cleanLabel(state.brief, MAX_BRIEF_LENGTH);
  if (name) params.set('name', name);
  if (brief) params.set('brief', brief);
  if (state.targetPlatform !== 'cross-platform') params.set('platform', state.targetPlatform);
  if (state.colorMode !== 'both') params.set('mode', state.colorMode);
  if (state.industryId && state.industryLook !== 'illustrated') params.set('look', state.industryLook);
  if (state.customAccent) params.set('accent', state.customAccent.hex);
  return `${origin}/api/v1/pack?${params.toString().replaceAll('%2C', ',')}`;
}

export const designMdFor = (resolved: ResolvedBrandBag) => buildBrandFile('design', toBrandSpec(resolved)).content;
