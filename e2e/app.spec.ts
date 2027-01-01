import type { Page } from '@playwright/test';
import { LIBRARY_COUNTS } from '../src/data/counts';
import { GALLERY_LEAD_IDS, HERO_PICKS } from '../src/data/featured';
import { TABS, expect, openTab, test } from './fixtures';

test('the Patterns tab does not download other tabs, overlays, or preview fonts', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (req) => requests.push(req.url()));
  await openTab(page, 'patterns');
  await page.waitForLoadState('networkidle');
  const unwanted =
    /fonts\.googleapis|(Dictionary|Sound|Styles|Foundations|PromptLibrary|Explore)View|CommandMenu|BrandCheckout|DetailDrawer/;
  expect(requests.filter((url) => unwanted.test(url))).toEqual([]);
});

test('only demos near the screen are mounted', async ({ page }) => {
  await openTab(page, 'patterns');
  const stages = page.locator('article[id^="pattern-"] .specimen-stage');
  const total = await stages.count();
  const mounted = () => stages.evaluateAll((els) => els.filter((el) => el.querySelector(':scope > :not(span)')).length);
  expect(total).toBeGreaterThan(100);
  await expect.poll(mounted).toBeGreaterThan(0);
  expect(await mounted()).toBeLessThan(total / 4);

  const last = stages.last();
  await last.scrollIntoViewIfNeeded();
  await expect(last.locator(':scope > :not(span)').first()).toBeAttached();
  expect(await mounted()).toBeLessThan(total / 4);
});

test('every tab opens from the navigation', async ({ page }) => {
  await openTab(page, 'patterns');
  const nav = page.getByRole('tablist').first().getByRole('tab');
  await expect(nav).toHaveCount(TABS.length);
  for (const tab of await nav.all()) {
    await tab.click();
    await expect(tab).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#workspace-tabs h2, #workspace-tabs article').first()).toBeVisible();
  }
});

test('search opens with the keyboard and jumps to a pattern', async ({ page }) => {
  await openTab(page, 'dictionary');
  await page.keyboard.press('ControlOrMeta+k');
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('textbox').or(dialog.getByRole('combobox')).first().fill('overshoot');
  await dialog.getByText('Overshoot', { exact: false }).first().click();
  await expect(page.locator('#pattern-overshoot-toggle')).toBeInViewport();
  await expect(page.getByRole('dialog', { name: /search|command/i })).toHaveCount(0);
});

test('a shared link restores the category and search', async ({ page }) => {
  await openTab(page, 'patterns', '&cat=&q=liquid');
  await expect(page.locator('#pattern-liquid-glass-control-layer')).toBeVisible();
  await expect(page.locator('#pattern-overshoot-toggle')).toHaveCount(0);
});

test('accent buttons use dark text in dark mode', async ({ page }) => {
  await openTab(page, 'patterns');
  const onAccent = () => page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--on-accent').trim());
  expect(await onAccent()).toMatch(/^#fff(fff)?$/);
  await page.evaluate(() => localStorage.setItem('agent-ui-theme', 'dark'));
  await page.reload();
  await expect.poll(onAccent).toBe('#18181b');
});

test('a pattern page runs its live demo', async ({ page }) => {
  await page.goto('/patterns/overshoot-toggle.html');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Overshoot toggle');
  const toggle = page.locator('[data-demo]').getByRole('switch').first();
  const before = await toggle.getAttribute('aria-checked');
  await toggle.click();
  await expect(toggle).not.toHaveAttribute('aria-checked', before!);
});

test('entry pages are readable without JavaScript', async ({ browser }) => {
  const page = await (await browser.newContext({ javaScriptEnabled: false })).newPage();
  for (const path of ['/patterns/overshoot-toggle', '/dictionary/visual-hierarchy', '/hig/apple-hig-liquid-glass']) {
    await page.goto(`${path}.html`);
    await expect(page.getByRole('heading', { name: /coding agent/ })).toBeVisible();
    await expect(page.locator('.copy-block pre').first()).not.toBeEmpty();
  }
});

test.describe('phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  for (const tab of TABS) {
    test(`${tab} tab fits the screen width`, async ({ page }) => {
      await openTab(page, tab);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
  for (const path of ['patterns', 'patterns/overshoot-toggle', 'dictionary/visual-hierarchy', 'hig/apple-hig-liquid-glass', 'developers']) {
    test(`/${path} page fits the screen width`, async ({ page }) => {
      await page.route('**/api/v1/**', (route) => route.fulfill({ json: { status: 'ok' } }));
      await page.goto(`/${path}.html`);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});

test.describe('homepage', () => {
  // CSS pixels left for the page after the browser's own bars.
  const SCREENS = {
    'small phone': [320, 568],
    'iPhone SE': [375, 548],
    'iPhone': [390, 664],
    'iPhone Duo folded': [466, 548],
    'iPhone Duo folded, all bars showing': [466, 500],
    'iPhone Duo folded, landscape': [678, 390],
    'iPhone Duo open': [626, 800],
    'iPhone Duo open, landscape': [890, 560],
    'tablet': [768, 1024],
    'laptop': [1280, 720],
    'large monitor': [2560, 1440],
  } as const;
  for (const [name, [width, height]] of Object.entries(SCREENS)) {
    test(`shows every section without scrolling on ${name}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto('/');
      const tiles = page.getByRole('navigation', { name: 'Library sections' }).getByRole('button');
      await expect(tiles).toHaveCount(TABS.length + 1);
      const copy = page.getByRole('button', { name: 'Copy prompt' });
      for (const el of [...(await tiles.all()), copy]) await expect(el).toBeInViewport({ ratio: 1 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }

  test('each pick fits the smallest stage, and its prompt can be copied', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto('/');
    const specimen = page.getByRole('region', { name: 'Try a pattern' });
    for (const pick of HERO_PICKS) {
      await expect(specimen.getByText(pick.title, { exact: true })).toBeVisible();
      const stage = specimen.locator('[data-scroll-isolated]');
      await expect(stage.locator('.hero-demo > *').first()).toBeVisible();
      const fits = await stage.evaluate((el) => {
        const outer = el.getBoundingClientRect();
        const inner = el.querySelector('.hero-demo')!.getBoundingClientRect();
        return inner.height <= outer.height && inner.width <= outer.width;
      });
      expect(fits, `${pick.id} fits`).toBe(true);
      await specimen.getByRole('button', { name: 'Copy prompt' }).click();
      await expect(specimen.getByText('Copied')).toBeVisible();
      expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(pick.prompt);
      await specimen.getByRole('button', { name: 'Next pattern' }).click();
    }
    await expect(specimen.getByText(HERO_PICKS[0].title, { exact: true })).toBeVisible();
  });

  test('a section tile opens that section', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('navigation', { name: 'Library sections' }).getByRole('button', { name: 'Sound' }).click();
    await expect(page).toHaveURL(/tab=sound/);
    await expect(page.locator('#workspace-tabs h2').first()).toBeInViewport();
  });
});

test('the gallery is one list with the picks first', async ({ page }) => {
  await openTab(page, 'patterns');
  const ids = await page
    .locator('article[id^="pattern-"]')
    .evaluateAll((els) => els.map((el) => el.id.slice('pattern-'.length)));
  expect(ids.slice(0, GALLERY_LEAD_IDS.length).sort()).toEqual([...GALLERY_LEAD_IDS].sort());
  expect(new Set(ids).size).toBe(LIBRARY_COUNTS.patterns);
  expect(ids).toHaveLength(LIBRARY_COUNTS.patterns);
});

test.describe('brand checkout', () => {
  const openCheckout = async (page: Page) => {
    await openTab(page, 'patterns');
    await page.getByRole('button', { name: 'Open brand checkout' }).click();
    return page.getByRole('dialog', { name: 'Brand checkout' });
  };

  test('builds a file from a bundle, a brief, and the chosen platform', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    const dialog = await openCheckout(page);
    await dialog.getByRole('button', { name: /Dark Devtool/ }).click();
    await dialog.getByLabel('Project name').fill('Night Shift');
    await dialog.getByLabel(/What are you building/).fill('A log viewer for on-call engineers');
    // Windows hands text back with CRLF line endings.
    const clipboard = async () => (await page.evaluate(() => navigator.clipboard.readText())).replaceAll('\r\n', '\n');

    await dialog.getByRole('button', { name: 'Copy DESIGN.md' }).click();
    await expect(dialog.getByText('Copied DESIGN.md')).toBeVisible();
    const design = await clipboard();
    expect(design).toMatch(/^# Night Shift\n\nA log viewer for on-call engineers\. Built for a desktop app\./);
    expect(design).toContain('color-scheme: dark;');
    expect(design).not.toContain('prefers-color-scheme');
    expect(design).not.toContain('```swift');

    await dialog.getByRole('button', { name: 'Copy link' }).click();
    const link = new URL(await clipboard());
    expect(link.pathname).toBe('/api/v1/pack');
    expect(link.searchParams.get('export')).toBe('design');
    expect(link.searchParams.get('brief')).toBe('A log viewer for on-call engineers');

    await dialog.getByLabel('Platform').selectOption('ios');
    await dialog.getByRole('button', { name: 'Tokens' }).click();
    await expect(dialog.getByRole('button', { name: 'Copy Theme.swift' })).toBeVisible();
  });

  test('removing a pick updates the file', async ({ page }) => {
    const dialog = await openCheckout(page);
    await dialog.getByRole('button', { name: /Dark Devtool/ }).click();
    const file = dialog.getByLabel('DESIGN.md contents');
    await expect(file).toContainText('### Command menu');
    await dialog.getByRole('button', { name: 'Remove Command menu (⌘K)' }).click();
    await expect(file).not.toContainText('### Command menu');
  });

  for (const [width, height] of [[320, 568], [390, 664], [844, 390], [768, 1024], [1280, 720]]) {
    test(`fits a ${width} by ${height} screen`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.addInitScript(() =>
        localStorage.setItem('agent-ui-brand-bag-v1', JSON.stringify({ styleKitId: 'swiss-braun', patternIds: ['hit-slop'] })),
      );
      await page.goto('/?tab=patterns');
      await page.getByRole('button', { name: 'Checkout', exact: true }).click();
      const dialog = page.getByRole('dialog', { name: 'Brand checkout' });
      await expect(dialog.getByRole('button', { name: 'Copy DESIGN.md' })).toBeInViewport({ ratio: 1 });
      const overflow = await dialog.evaluate((el) => el.scrollWidth - el.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});
