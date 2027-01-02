import { useEffect, useMemo, useState } from 'react';
import { BRAND_PRESETS, PRESET_PROJECT_NAMES, type BrandPresetId } from '../app/brandPresets';
import { readLookId, withLook } from '../data/industryLooks';
import { loadLibrary, type Library } from '../data/library';
import type { BrandBagState, CustomAccentSelection, Industry, IndustryLookId } from '../types/catalog';
import { EMPTY_BRAND_BAG, countBrandBagItems, type ResolvedBrandBag } from '../utils/brandExport';
import type { PlaySiteSound } from './useSiteSound';
import type { PushToast } from './useToasts';

const STORAGE_KEY = 'agent-ui-brand-bag-v1';
const LIST_KEYS = ['patternIds', 'soundIds', 'foundationIds', 'websiteIds', 'promptIds'] as const;
type ListKey = (typeof LIST_KEYS)[number];

function loadSavedBag(): BrandBagState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_BRAND_BAG;
    const parsed = JSON.parse(raw) as Partial<BrandBagState>;
    const lists = Object.fromEntries(LIST_KEYS.map((key) => [key, Array.isArray(parsed[key]) ? parsed[key] : []]));
    return { ...EMPTY_BRAND_BAG, ...parsed, ...lists, industryLook: readLookId(parsed.industryLook) ?? EMPTY_BRAND_BAG.industryLook };
  } catch {
    return EMPTY_BRAND_BAG;
  }
}

/** The saved brand kit: one style, font, accent, and blueprint, plus lists of picked entries. */
export function useBrandBag({
  checkoutOpen,
  playSiteSound,
  pushToast,
}: {
  checkoutOpen: boolean;
  playSiteSound: PlaySiteSound;
  pushToast: PushToast;
}) {
  const [brandBag, setBrandBag] = useState<BrandBagState>(loadSavedBag);
  const total = countBrandBagItems(brandBag);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(brandBag));
    } catch {
      // ignore storage errors
    }
  }, [brandBag]);

  // The bag stores IDs only. Load the full records when it is used.
  const [library, setLibrary] = useState<Library | null>(null);
  const needsLibrary = !library && (checkoutOpen || total > 0);
  useEffect(() => {
    if (!needsLibrary) return;
    let active = true;
    loadLibrary().then(
      (loaded) => {
        if (active) setLibrary(loaded);
      },
      () => {
        if (active) pushToast('Brand bag did not load. Check your connection.');
      },
    );
    return () => {
      active = false;
    };
    // Depends on the bag so that the next change retries a failed load.
  }, [needsLibrary, brandBag, pushToast]);

  const resolved = useMemo<ResolvedBrandBag>(() => {
    const industry = library?.industries.find((i) => i.id === brandBag.industryId);
    return {
      state: brandBag,
      styleKit: library?.styleKits.find((s) => s.id === brandBag.styleKitId) ?? null,
      fontPairing: library?.fonts.find((f) => f.id === brandBag.fontPairingId) ?? null,
      industry: industry ? withLook(industry, brandBag.industryLook) : null,
      blueprint: library?.blueprints.find((b) => b.id === brandBag.blueprintId) ?? null,
      patterns: library?.patterns.filter((p) => brandBag.patternIds.includes(p.id)) ?? [],
      sounds: library?.sounds.filter((s) => brandBag.soundIds.includes(s.id)) ?? [],
      foundations: library?.foundations.filter((f) => brandBag.foundationIds.includes(f.id)) ?? [],
      websites: library?.websites.filter((w) => brandBag.websiteIds.includes(w.id)) ?? [],
      prompts: library?.prompts.filter((pr) => brandBag.promptIds.includes(pr.id)) ?? [],
    };
  }, [brandBag, library]);

  const picked = {
    patternIds: useMemo(() => new Set(brandBag.patternIds), [brandBag.patternIds]),
    soundIds: useMemo(() => new Set(brandBag.soundIds), [brandBag.soundIds]),
    foundationIds: useMemo(() => new Set(brandBag.foundationIds), [brandBag.foundationIds]),
    websiteIds: useMemo(() => new Set(brandBag.websiteIds), [brandBag.websiteIds]),
    promptIds: useMemo(() => new Set(brandBag.promptIds), [brandBag.promptIds]),
  };

  const offerUndo = (message: string) => {
    const snapshot = brandBag;
    pushToast(message, () => setBrandBag(snapshot));
  };

  const toggleItem = (key: ListKey, id: string, withUndo = false) => {
    const list = brandBag[key];
    const removing = list.includes(id);
    if (!removing) playSiteSound('checkbox-snap', { volume: 0.28, pitchJitter: true });
    setBrandBag({ ...brandBag, [key]: removing ? list.filter((x) => x !== id) : [...list, id] });
    if (withUndo && removing) offerUndo('Removed from brand bag');
  };

  const toggleSlot = (key: 'styleKitId' | 'fontPairingId' | 'blueprintId', id: string) => {
    if (brandBag[key] !== id) playSiteSound('checkbox-snap', { volume: 0.28, pitchJitter: true });
    setBrandBag((prev) => ({ ...prev, [key]: prev[key] === id ? null : id }));
  };

  const saveAccent = (accent: CustomAccentSelection) => {
    playSiteSound('checkbox-snap', { volume: 0.24 });
    setBrandBag((prev) => ({ ...prev, customAccent: accent }));
  };

  const clearSlot = (slot: 'styleKitId' | 'fontPairingId' | 'customAccent' | 'blueprintId' | 'industryId') => {
    setBrandBag((prev) => ({ ...prev, [slot]: null }));
    if (brandBag[slot] !== null) offerUndo('Removed from brand bag');
  };

  const clearAll = () => {
    setBrandBag(EMPTY_BRAND_BAG);
    playSiteSound('swipe-archive-whoosh', { volume: 0.26 });
    offerUndo('Brand bag cleared');
  };

  /** A name that came from a preset or a template, and not from the user. */
  const isSampleName = (name: string, templates: Industry[] = library?.industries ?? []) =>
    PRESET_PROJECT_NAMES.has(name.trim()) || templates.some((t) => t.business === name.trim());

  const applyPreset = (id: BrandPresetId) => {
    const { label, bag } = BRAND_PRESETS[id];
    playSiteSound('confirm-chime', { volume: 0.22 });
    setBrandBag((prev) => ({
      ...prev,
      ...bag,
      customAccent: null,
      industryId: null,
      // Keep a name the user typed. Replace an empty one or another preset's.
      projectName: isSampleName(prev.projectName) ? bag.projectName : prev.projectName,
    }));
    if (total > 0) offerUndo(`Switched to ${label}`);
  };

  /** Fill the bag from an industry template. What the user typed stays. */
  const applyIndustry = (item: Industry, look: IndustryLookId, templates: Industry[]) => {
    playSiteSound('confirm-chime', { volume: 0.22 });
    setBrandBag((prev) => {
      const ownBrief = prev.brief.trim() !== '' && !templates.some((t) => t.brief === prev.brief);
      return {
        ...EMPTY_BRAND_BAG,
        ...item.picks,
        previewTintOnSite: prev.previewTintOnSite,
        industryId: item.id,
        industryLook: look,
        targetPlatform: 'web',
        colorMode: withLook(item, look).look.mode,
        projectName: isSampleName(prev.projectName, templates) ? item.business : prev.projectName,
        brief: ownBrief ? prev.brief : item.brief,
      };
    });
    if (total > 0) offerUndo(`Switched to ${item.name}`);
  };

  /** Another look for the template in the bag. A color mode that came from the old look changes with it. */
  const setIndustryLook = (look: IndustryLookId) => {
    const item = library?.industries.find((i) => i.id === brandBag.industryId);
    if (!item) return;
    setBrandBag((prev) => ({
      ...prev,
      industryLook: look,
      colorMode: prev.colorMode === withLook(item, prev.industryLook).look.mode ? withLook(item, look).look.mode : prev.colorMode,
    }));
  };

  const updateMeta = (patch: Partial<BrandBagState>) => setBrandBag((prev) => ({ ...prev, ...patch }));

  return { brandBag, total, resolved, libraryLoaded: library !== null, picked, toggleItem, toggleSlot, saveAccent, clearSlot, clearAll, applyPreset, applyIndustry, setIndustryLook, updateMeta };
}
