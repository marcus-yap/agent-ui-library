import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { BRAND_PRESETS, isSampleName, type BrandPresetId } from '../app/brandPresets';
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
    return { ...EMPTY_BRAND_BAG, ...parsed, ...lists };
  } catch {
    return EMPTY_BRAND_BAG;
  }
}

/** The saved brand kit: one style, font, accent, and blueprint, plus lists of picked entries. */
export function useBrandBag({
  checkoutOpen,
  onLoadFailed,
  playSiteSound,
  pushToast,
}: {
  checkoutOpen: boolean;
  /** The records for the checkout did not load, so there is nothing to show in it. */
  onLoadFailed: () => void;
  playSiteSound: PlaySiteSound;
  pushToast: PushToast;
}) {
  const [brandBag, setBrandBag] = useState<BrandBagState>(loadSavedBag);
  const total = countBrandBagItems(brandBag);
  // For handlers that finish after a download: the bag as it is then, not as it was at the click.
  const latest = useRef(brandBag);
  useLayoutEffect(() => {
    latest.current = brandBag;
  }, [brandBag]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(brandBag));
    } catch {
      // ignore storage errors
    }
  }, [brandBag]);

  // The bag stores IDs only. Load the full records when it is used.
  const [library, setLibrary] = useState<Library | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  // A failed load is tried again on the next change to the bag, or when the checkout opens.
  useEffect(() => setLoadFailed(false), [brandBag]);
  const needsLibrary = !library && (checkoutOpen || (total > 0 && !loadFailed));
  useEffect(() => {
    if (!needsLibrary) return;
    let active = true;
    loadLibrary().then(
      (loaded) => {
        if (!active) return;
        setLibrary(loaded);
        // A bag from before 2027 can hold an old name of a look.
        setBrandBag((prev) => {
          const look = loaded.readLookId(prev.industryLook) ?? EMPTY_BRAND_BAG.industryLook;
          return look === prev.industryLook ? prev : { ...prev, industryLook: look };
        });
      },
      () => {
        if (!active) return;
        setLoadFailed(true);
        pushToast('Brand bag did not load. Check your connection.');
        onLoadFailed();
      },
    );
    return () => {
      active = false;
    };
  }, [needsLibrary, pushToast, onLoadFailed]);

  const resolved = useMemo<ResolvedBrandBag>(() => {
    const industry = library?.industries.find((i) => i.id === brandBag.industryId);
    return {
      state: brandBag,
      styleKit: library?.styleKits.find((s) => s.id === brandBag.styleKitId) ?? null,
      fontPairing: library?.fonts.find((f) => f.id === brandBag.fontPairingId) ?? null,
      industry: library && industry ? library.withLook(industry, brandBag.industryLook) : null,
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
    const snapshot = latest.current;
    pushToast(message, () => setBrandBag(snapshot));
  };

  const toggleItem = (key: ListKey, id: string, withUndo = false) => {
    const removing = latest.current[key].includes(id);
    if (!removing) playSiteSound('checkbox-snap', { volume: 0.28, pitchJitter: true });
    setBrandBag((prev) => {
      const others = prev[key].filter((x) => x !== id);
      return { ...prev, [key]: removing ? others : [...others, id] };
    });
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

  const applyPreset = (id: BrandPresetId) => {
    const { label, bag } = BRAND_PRESETS[id];
    playSiteSound('confirm-chime', { volume: 0.22 });
    setBrandBag((prev) => ({
      ...prev,
      ...bag,
      customAccent: null,
      industryId: null,
      // Keep a name the user typed. Replace an empty one or another preset's.
      projectName: isSampleName(prev.projectName, library?.industries ?? []) ? bag.projectName : prev.projectName,
    }));
    if (total > 0) offerUndo(`Switched to ${label}`);
  };

  /** Fill the bag from an industry template. What the user typed stays. */
  const applyIndustry = (item: Industry, look: IndustryLookId, { industries: templates, withLook }: Pick<Library, 'industries' | 'withLook'>) => {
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
    if (countBrandBagItems(latest.current) > 0) offerUndo(`Switched to ${item.name}`);
  };

  /** Another look for the template in the bag. A color mode that came from the old look changes with it. */
  const setIndustryLook = (look: IndustryLookId) => {
    const item = library?.industries.find((i) => i.id === brandBag.industryId);
    if (!library || !item) return;
    const { withLook } = library;
    setBrandBag((prev) => ({
      ...prev,
      industryLook: look,
      colorMode: prev.colorMode === withLook(item, prev.industryLook).look.mode ? withLook(item, look).look.mode : prev.colorMode,
    }));
  };

  const updateMeta = (patch: Partial<BrandBagState>) => setBrandBag((prev) => ({ ...prev, ...patch }));

  return { brandBag, total, resolved, libraryLoaded: library !== null, picked, toggleItem, toggleSlot, saveAccent, clearSlot, clearAll, applyPreset, applyIndustry, setIndustryLook, updateMeta };
}
