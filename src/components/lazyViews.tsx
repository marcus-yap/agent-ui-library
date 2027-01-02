import { createElement, lazy, useState, type ComponentProps, type ComponentType } from 'react';
import { loadLibrary } from '../data/library';
import { loadSpecimenFonts } from '../utils/specimenFonts';
import { beforeNextTry } from './LoadBoundary';

// Each tab and overlay is its own chunk, fetched with the data it shows.
// Call preload on hover or focus to start the download before the click.
// `onShow` runs when the view is first shown, and not on a preload. It can run more than once.
function lazyView<P extends object>(load: () => Promise<ComponentType<P>>, onShow?: () => void) {
  let loaded: ComponentType<P> | null = null;
  let pending: Promise<{ default: ComponentType<P> }> | null = null;
  // React keeps a failed lazy() failed, so the next try needs a new one.
  const renew = () => {
    LazyView = lazy(fetchOnce);
  };
  const fetchOnce = () => {
    pending ??= load().then(
      (component) => {
        loaded = component;
        return { default: component };
      },
      (err) => {
        pending = null;
        beforeNextTry.add(renew);
        throw err;
      },
    );
    return pending;
  };
  /** Settles when the view can render. The render path reports a failure. */
  const preload = () => fetchOnce().then(() => {}, () => {});
  let LazyView = lazy(fetchOnce);
  // lazy() shows the Suspense fallback for a moment even when the chunk is here, so skip it then.
  const View = (props: P) => {
    const [Component] = useState<ComponentType<P>>(() => {
      onShow?.();
      return loaded ?? LazyView;
    });
    return createElement(Component, props);
  };
  return { View, preload };
}

const patterns = lazyView(() => import('./PatternsView').then((m) => m.PatternsView));

const dictionary = lazyView(async () => {
  const [{ DictionaryView }, { DICTIONARY_ENTRIES }] = await Promise.all([
    import('./DictionaryView'),
    import('../data/dictionary'),
  ]);
  return (props: Omit<ComponentProps<typeof DictionaryView>, 'entries'>) => (
    <DictionaryView {...props} entries={DICTIONARY_ENTRIES} />
  );
});

const sound = lazyView(async () => {
  const [{ SoundView }, { SOUND_LIBRARY }] = await Promise.all([import('./SoundView'), import('../data/sounds')]);
  return (props: Omit<ComponentProps<typeof SoundView>, 'sounds'>) => <SoundView {...props} sounds={SOUND_LIBRARY} />;
});

const styles = lazyView(async () => {
  const [{ StylesView }, { STYLE_KITS, LAYOUT_BLUEPRINTS }, { FONT_PAIRINGS }] = await Promise.all([
    import('./StylesView'),
    import('../data/styles'),
    import('../data/fonts'),
  ]);
  return (props: Omit<ComponentProps<typeof StylesView>, 'styleKits' | 'fontPairings' | 'blueprints'>) => (
    <StylesView {...props} styleKits={STYLE_KITS} fontPairings={FONT_PAIRINGS} blueprints={LAYOUT_BLUEPRINTS} />
  );
}, loadSpecimenFonts);

const guidelines = lazyView(async () => {
  const [{ FoundationsView }, { FOUNDATION_CHAPTERS }] = await Promise.all([
    import('./FoundationsView'),
    import('../data/foundations'),
  ]);
  return (props: Omit<ComponentProps<typeof FoundationsView>, 'chapters'>) => (
    <FoundationsView {...props} chapters={FOUNDATION_CHAPTERS} />
  );
});

const prompts = lazyView(async () => {
  const [{ PromptLibraryView }, { PROMPT_LIBRARY }] = await Promise.all([
    import('./PromptLibraryView'),
    import('../data/prompts'),
  ]);
  return (props: Omit<ComponentProps<typeof PromptLibraryView>, 'prompts'>) => (
    <PromptLibraryView {...props} prompts={PROMPT_LIBRARY} />
  );
});

const explore = lazyView(async () => {
  const [{ ExploreView }, { WEBSITES_LIBRARY }, { ECOSYSTEM_RESOURCES }, { INDUSTRIES }] = await Promise.all([
    import('./ExploreView'),
    import('../data/websites'),
    import('../data/ecosystem'),
    import('../data/industries'),
  ]);
  return (props: Omit<ComponentProps<typeof ExploreView>, 'websites' | 'ecosystem' | 'industries'>) => (
    <ExploreView {...props} industries={INDUSTRIES} websites={WEBSITES_LIBRARY} ecosystem={ECOSYSTEM_RESOURCES} />
  );
});

const commandMenu = lazyView(async () => {
  const [{ CommandMenuModal }, library] = await Promise.all([import('./CommandMenuModal'), loadLibrary()]);
  return (
    props: Omit<
      ComponentProps<typeof CommandMenuModal>,
      'items' | 'dictionary' | 'sounds' | 'styleKits' | 'fonts' | 'foundations' | 'prompts' | 'websites' | 'ecosystem' | 'industries'
    >,
  ) => (
    <CommandMenuModal
      {...props}
      items={library.patterns}
      dictionary={library.dictionary}
      sounds={library.sounds}
      styleKits={library.styleKits}
      fonts={library.fonts}
      foundations={library.foundations}
      prompts={library.prompts}
      websites={library.websites}
      ecosystem={library.ecosystem}
      industries={library.industries}
    />
  );
}, loadSpecimenFonts);

const checkout = lazyView(() => import('./BrandCheckoutDrawer').then((m) => m.BrandCheckoutDrawer), loadSpecimenFonts);

const detail = lazyView(() => import('./DetailDrawer').then((m) => m.DetailDrawer));

export const LazyPatternsView = patterns.View;
export const LazyDictionaryView = dictionary.View;
export const LazySoundView = sound.View;
export const LazyStylesView = styles.View;
export const LazyFoundationsView = guidelines.View;
export const LazyPromptLibraryView = prompts.View;
export const LazyExploreView = explore.View;
export const LazyCommandMenu = commandMenu.View;
export const LazyBrandCheckoutDrawer = checkout.View;
export const LazyDetailDrawer = detail.View;

export const preloadSection = {
  patterns: patterns.preload,
  dictionary: dictionary.preload,
  sound: sound.preload,
  styles: styles.preload,
  guidelines: guidelines.preload,
  prompts: prompts.preload,
  explore: explore.preload,
};
export const preloadCommandMenu = commandMenu.preload;

/**
 * Fetches the other sections once the page is idle, so a tap on a phone, where there is no hover
 * to start a preload, opens them at once.
 */
export function preloadSectionsWhenIdle() {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } };
  if (connection?.saveData || /2g/.test(connection?.effectiveType ?? '')) return () => {};
  const queue = [dictionary, sound, styles, guidelines, prompts, explore, detail];
  let stopped = false;
  const next = () => {
    const view = queue.shift();
    if (!stopped && view) void view.preload().then(() => window.setTimeout(next, 120));
  };
  const timer = window.setTimeout(next, 2000);
  return () => {
    stopped = true;
    window.clearTimeout(timer);
  };
}
