import type { Page } from '@playwright/test';
import { LIBRARY_COUNTS } from '../src/data/counts';
import { GALLERY_LEAD_IDS, HERO_PICKS } from '../src/data/featured';
import { SECTIONS, SECTION_IDS, expect, openSection, sectionContent, test } from './fixtures';
import { HOME_TITLE, sectionTitle } from '../src/collections';

test('the Patterns section does not download other sections, overlays, or preview fonts', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (req) => requests.push(req.url()));
  await openSection(page, 'patterns');
  await page.waitForLoadState('networkidle');
  const unwanted =
    /fonts\.googleapis|(Dictionary|Sound|Styles|Foundations|PromptLibrary|Explore)View|CommandMenu|BrandCheckout|DetailDrawer/;
  expect(requests.filter((url) => unwanted.test(url))).toEqual([]);
});

test('only demos near the screen are mounted', async ({ page }) => {
  await openSection(page, 'patterns');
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

test('the navigation is links that open sections without a page load', async ({ page, context }) => {
  await openSection(page, 'explore');
  await page.evaluate(() => Object.assign(window, { sameDocument: true }));
  const nav = page.getByRole('navigation', { name: 'Primary sections' });
  for (const id of SECTION_IDS) {
    const { label, path, title } = SECTIONS[id];
    const link = nav.getByRole('link', { name: label, exact: true });
    await expect(link).toHaveAttribute('href', path);
    await link.click();
    await expect(page).toHaveURL(path);
    await expect(page).toHaveTitle(sectionTitle(id));
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://uimd.dev${path}`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
    await expect(nav.locator('[aria-current="page"]')).toHaveText([new RegExp(label)]);
    await expect(sectionContent(page)).toBeInViewport();
  }
  expect(await page.evaluate(() => 'sameDocument' in window)).toBe(true);

  const [tab] = await Promise.all([
    context.waitForEvent('page'),
    nav.getByRole('link', { name: 'Sound', exact: true }).click({ modifiers: ['ControlOrMeta'] }),
  ]);
  await expect(tab).toHaveURL('/sound');
  await expect(page).toHaveURL('/explore');
});

for (const id of SECTION_IDS) {
  test(`${SECTIONS[id].path} opens on its section, with no hero, loading state, or jump`, async ({ page }) => {
    await page.addInitScript(() => {
      const seen: string[] = [];
      let filled = false; // the browser can report #root before it has read what is inside
      Object.assign(window, { seen });
      new MutationObserver(() => {
        const size = document.querySelector('#root')?.childElementCount;
        if (size) filled = true;
        if (document.querySelector('#home-banner')) seen.push('hero');
        if (document.querySelector('#root [role="status"].min-h-\\[100dvh\\]')) seen.push('loading');
        if (filled && size === 0) seen.push('blank');
      }).observe(document, { childList: true, subtree: true });
      addEventListener('scroll', () => seen.push('scroll'));
    });
    await openSection(page, id);
    expect(await page.evaluate(() => (window as unknown as { seen: string[] }).seen)).toEqual([]);
    await expect(page).toHaveURL(SECTIONS[id].path);
    await expect(page.getByRole('navigation', { name: 'Primary sections' }).locator('[aria-current="page"]')).toHaveText(
      new RegExp(SECTIONS[id].label),
    );
  });
}

const OLD_LINKS = {
  ...Object.fromEntries(SECTION_IDS.map((id) => [`/?tab=${id}`, SECTIONS[id].path])),
  '/?tab=foundations': '/hig',
  '/?tab=playbook': '/styles?sub=colors',
  '/?tab=websites': '/explore?sub=websites',
  '/?tab=ecosystem': '/explore?sub=ecosystem',
  '/?tab=styles&sub=fonts': '/styles?sub=fonts',
  '/?tab=styles&sub=motion': '/styles?sub=colors',
  '/?tab=explore&sub=ecosystem': '/explore?sub=ecosystem',
  '/?tab=patterns&cat=mobile-patterns&utm_source=x': '/patterns?cat=mobile-patterns&utm_source=x',
  '/?tab=sound&ref=newsletter#top': '/sound?ref=newsletter#top',
  '/?tab=unknown': '/patterns',
  '/?q=liquid&platform=web': '/patterns?q=liquid&platform=web',
  '/index.html?tab=prompts': '/prompts',
};
for (const [from, to] of Object.entries(OLD_LINKS)) {
  test(`old link ${from} becomes ${to}`, async ({ page }) => {
    await page.goto(from);
    await expect(sectionContent(page)).toBeVisible();
    await expect(page).toHaveURL(to);
    await expect(page.locator('#home-banner')).toHaveCount(0);
    // Rewritten in place, so Back leaves the site instead of repeating the old link.
    expect(await page.evaluate(() => history.length)).toBe(2);
  });
}

test('other parameters on the homepage do not skip the hero', async ({ page }) => {
  await page.goto('/?utm_source=x');
  await expect(page.getByRole('region', { name: 'Try a pattern' })).toBeInViewport();
  await expect(page).toHaveURL('/?utm_source=x');
});

test('Back and Forward move between sections and restore them', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('navigation', { name: 'Library sections' }).getByRole('link', { name: 'Patterns' }).click();
  await expect(page).toHaveURL('/patterns');
  await expect(page.locator('#home-banner')).toHaveCount(0);

  await page.getByLabel('Filter by use case').selectOption('mobile-app');
  await expect(page).toHaveURL('/patterns?use=mobile-app');
  await page.evaluate(() => window.scrollTo(0, 1200));
  await expect.poll(() => page.evaluate(() => history.state?.scrollY)).toBe(1200);

  const nav = page.getByRole('navigation', { name: 'Primary sections' });
  await nav.getByRole('link', { name: 'Styles', exact: true }).click();
  await expect(page).toHaveURL('/styles');
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
  await page.getByRole('tab', { name: /Fonts/ }).click();
  await expect(page).toHaveURL('/styles?sub=fonts');
  await nav.getByRole('link', { name: 'Sound', exact: true }).click();
  await expect(page).toHaveURL('/sound');

  await page.goBack();
  await expect(page).toHaveURL('/styles?sub=fonts');
  await expect(page.getByRole('tab', { name: /Fonts/ })).toHaveAttribute('aria-selected', 'true');
  await expect(nav.locator('[aria-current="page"]')).toHaveText(/Styles/);
  await page.goBack();
  await expect(page).toHaveURL('/patterns?use=mobile-app');
  await expect(page.getByLabel('Filter by use case')).toHaveValue('mobile-app');
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(1200);
  await page.goBack();
  await expect(page).toHaveURL('/');
  await expect(page.locator('#home-banner')).toBeInViewport();
  await expect(page).toHaveTitle(HOME_TITLE);
  await page.goForward();
  await expect(page).toHaveURL('/patterns?use=mobile-app');
  await expect(page.getByLabel('Filter by use case')).toHaveValue('mobile-app');
});

test('a reload keeps the section, filters, and scroll position', async ({ page }) => {
  await openSection(page, 'patterns', '?cat=mobile-patterns');
  await page.evaluate(() => window.scrollTo(0, 900));
  await expect.poll(() => page.evaluate(() => history.state?.scrollY)).toBe(900);
  await page.reload();
  await expect(sectionContent(page)).toBeVisible();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(900);
  await expect(page).toHaveURL('/patterns?cat=mobile-patterns');
});

test('the logo returns to the homepage', async ({ page }) => {
  await openSection(page, 'patterns', '?q=toggle');
  await page.getByRole('navigation', { name: 'Primary sections' }).getByRole('link', { name: 'ui.md home' }).click();
  await expect(page).toHaveURL('/');
  await expect(page.locator('#home-banner')).toBeInViewport();
  // The bar is hidden over the hero, so it must not take keyboard focus there.
  await expect(page.locator('nav[aria-label="Primary sections"]').first()).toHaveAttribute('inert');
});

test('keyboard focus moves to the section heading when the pressed control is gone', async ({ page }) => {
  await page.goto('/');
  const tile = page.getByRole('navigation', { name: 'Library sections' }).getByRole('link', { name: 'Sound' });
  await tile.press('Enter');
  await expect(page.getByRole('heading', { level: 1, name: SECTIONS.sound.title })).toBeFocused();
});

test('search opens with the keyboard and jumps to a pattern', async ({ page }) => {
  await openSection(page, 'dictionary');
  await page.keyboard.press('ControlOrMeta+k');
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('textbox').or(dialog.getByRole('combobox')).first().fill('overshoot');
  await dialog.getByText('Overshoot', { exact: false }).first().click();
  await expect(page.locator('#pattern-overshoot-toggle')).toBeInViewport();
  await expect(page).toHaveURL('/patterns');
  await expect(page.getByRole('dialog', { name: /search|command/i })).toHaveCount(0);
});

for (const [name, trigger] of [
  ['the detail drawer', 'Inspect Overshoot toggle'],
  ['search', 'Search library'],
] as const) {
  test(`${name} keeps keyboard focus inside and returns it on Escape`, async ({ page }) => {
    await openSection(page, 'patterns');
    const opener = page.getByRole('button', { name: trigger }).first();
    await opener.press('Enter');
    const dialog = page.getByRole('dialog');
    const focusIsInside = () => dialog.evaluate((el) => el.contains(document.activeElement));
    await expect.poll(focusIsInside).toBe(true);
    const first = dialog.locator('button, input').first();
    await first.focus();
    await page.keyboard.press('Shift+Tab');
    await expect(first).not.toBeFocused();
    expect(await focusIsInside()).toBe(true);
    await page.keyboard.press('Tab');
    await expect(first).toBeFocused();
    await dialog.getByRole('button').last().focus();
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(opener).toBeFocused();
  });
}

test('⌘K closes an open search and returns focus', async ({ page }) => {
  await openSection(page, 'patterns');
  const opener = page.getByRole('button', { name: 'Search library' });
  await opener.press('Enter');
  await expect(page.getByRole('combobox', { name: 'Search the library' })).toBeFocused();
  await page.keyboard.press('ControlOrMeta+k');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(opener).toBeFocused();
});

test('the arrow keys in search move through the results', async ({ page }) => {
  await openSection(page, 'patterns');
  await page.keyboard.press('ControlOrMeta+k');
  const field = page.getByRole('combobox', { name: 'Search the library' });
  await field.fill('button');
  const options = page.getByRole('listbox', { name: 'Search results' }).getByRole('option');
  await expect(options.first()).toHaveAttribute('aria-selected', 'true');
  for (let i = 0; i < 9; i += 1) await field.press('ArrowDown');
  await expect(options.nth(9)).toHaveAttribute('aria-selected', 'true');
  await expect(options.nth(9)).toBeInViewport();
  await expect(field).toHaveAttribute('aria-activedescendant', (await options.nth(9).getAttribute('id'))!);
  await expect(field).toBeFocused();
});

test('a search result opens above a drawer and closes it', async ({ page }) => {
  await openSection(page, 'patterns');
  await page.getByRole('button', { name: 'Inspect Overshoot toggle' }).click();
  await page.keyboard.press('ControlOrMeta+k');
  await page.getByRole('combobox', { name: 'Search the library' }).fill('visual hierarchy');
  await page.getByRole('option', { name: /Visual hierarchy/i }).first().click();
  await expect(page).toHaveURL('/dictionary');
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('the page behind a dialog cannot get focus', async ({ page }) => {
  await openSection(page, 'patterns');
  await page.getByRole('button', { name: 'Inspect Overshoot toggle' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  const taken = await page.evaluate(() => {
    const link = document.querySelector<HTMLElement>('nav[aria-label="Primary sections"] a')!;
    link.focus();
    return document.activeElement === link;
  });
  expect(taken).toBe(false);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('navigation', { name: 'Primary sections' }).getByRole('link').first()).toBeVisible();
});

test('the first tab stop skips to the content, and no tab stop is invisible', async ({ page }) => {
  await openSection(page, 'sound');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  for (let i = 0; i < 12; i += 1) {
    await page.keyboard.press('Tab');
    const hidden = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement;
      return el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) ? null : el.outerHTML.slice(0, 200);
    });
    expect(hidden).toBeNull();
  }
  await skip.press('Enter');
  await expect(page.locator('#content')).toBeFocused();
  await expect(page).toHaveURL('/sound');
});

test('tabs and radio buttons are one tab stop and move with the arrow keys', async ({ page }) => {
  await openSection(page, 'styles');
  const kits = page.getByRole('tab', { name: /^Brand Kits/ });
  await kits.focus();
  await kits.press('ArrowRight');
  const fonts = page.getByRole('tab', { name: /^Fonts/ });
  await expect(fonts).toBeFocused();
  await expect(fonts).toHaveAttribute('aria-selected', 'true');
  await expect(kits).toHaveAttribute('tabindex', '-1');
  await expect(page).toHaveURL('/styles?sub=fonts');
  await expect(page.getByRole('tabpanel', { name: /^Fonts/ })).toBeVisible();

  await page.goto('/industries/hair-salon?look=illustrated');
  const wanted = page.locator('[data-industry]').getByRole('radiogroup', { name: 'What you want' });
  await wanted.getByRole('radio', { checked: true }).press('End');
  await expect(wanted.getByRole('radio', { name: 'Ice' })).toBeFocused();
  await expect(wanted.getByRole('radio', { name: 'Ice' })).toBeChecked();
});

test('a font search with no match offers a way back', async ({ page }) => {
  await openSection(page, 'styles', '?sub=fonts');
  await page.getByLabel('Filter font pairings').fill('zzzz');
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(page.locator('article[id^="font-"]').first()).toBeVisible();
});

test('search that fails to load says so, and the next try works', async ({ page, problems }) => {
  let offline = true;
  let tries = 0;
  await page.route(/CommandMenu.*\.js/, (route) => {
    tries += 1;
    return offline ? route.abort() : route.fallback();
  });
  await openSection(page, 'patterns');
  await page.keyboard.press('ControlOrMeta+k');
  await expect(page.getByText('Search did not load.', { exact: false })).toBeVisible();
  expect(tries).toBeLessThan(4); // it must not load again and again while offline
  offline = false;
  await page.keyboard.press('ControlOrMeta+k');
  await expect(page.getByRole('combobox', { name: 'Search the library' })).toBeFocused();
  problems.length = 0; // the failed download is a console error
});

test('Escape closes only the newest dialog', async ({ page }) => {
  await openSection(page, 'patterns');
  await page.getByRole('button', { name: 'Inspect Overshoot toggle' }).click();
  await page.keyboard.press('ControlOrMeta+k');
  await expect(page.getByRole('dialog')).toHaveCount(2);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(1);
  await expect(page.getByRole('dialog', { name: 'Overshoot toggle' })).toBeVisible();
});

test('every section adds entries with a Brand button', async ({ page }) => {
  for (const id of ['sound', 'styles', 'guidelines', 'prompts', 'explore'] as const) {
    await openSection(page, id, id === 'explore' ? '?sub=websites' : '');
    const button = page.locator('#workspace-tabs article').first().getByRole('button', { name: /^(In brand|Brand)$/ });
    await button.click();
    await expect(button).toHaveText('In brand');
    await expect(button).toHaveAttribute('aria-pressed', 'true');
  }
});

test('a shared link restores the category and search', async ({ page }) => {
  await openSection(page, 'patterns', '?cat=&q=liquid');
  await expect(page.locator('#pattern-liquid-glass-control-layer')).toBeVisible();
  await expect(page.locator('#pattern-overshoot-toggle')).toHaveCount(0);
});

test('accent buttons use dark text in dark mode', async ({ page }) => {
  await openSection(page, 'patterns');
  const onAccent = () => page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--on-accent').trim());
  expect(await onAccent()).toMatch(/^#fff(fff)?$/);
  await page.evaluate(() => localStorage.setItem('agent-ui-theme', 'dark'));
  await page.reload();
  await expect.poll(onAccent).toBe('#18181b');
});

test('hold to confirm works from the keyboard, and an early release does nothing', async ({ page }) => {
  await page.goto('/patterns/hold-to-confirm');
  const button = page.locator('[data-demo]').getByRole('button', { name: 'Hold to delete' });
  await button.focus();
  await page.keyboard.down('Space');
  await page.waitForTimeout(300);
  await page.keyboard.up('Space');
  await page.waitForTimeout(1200);
  await expect(button).toBeVisible();
  await page.keyboard.down('Space');
  await expect(page.locator('[data-demo]').getByText('Deleted')).toBeVisible();
  await page.keyboard.up('Space');
});

test('the stretching tab highlight ends exactly on the selected tab', async ({ page }) => {
  await page.goto('/patterns/stretch-tab-indicator');
  const demo = page.locator('[data-demo]');
  const tab = demo.getByRole('tab', { name: 'Artists' });
  await tab.click();
  await expect(tab).toHaveAttribute('aria-selected', 'true');
  const off = await tab.evaluate((el) => {
    const layer = el.closest('[data-demo]')!.querySelector<HTMLElement>('[role=tablist] + [aria-hidden]')!;
    const [, right, , left] = layer.style.clipPath.match(/[\d.]+(?=px)/g)!.map(Number);
    const box = layer.getBoundingClientRect();
    const target = el.getBoundingClientRect();
    return Math.max(Math.abs(box.left + left - target.left), Math.abs(box.right - right - target.right));
  });
  expect(off).toBeLessThan(1);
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

test('section pages are readable without JavaScript', async ({ browser }) => {
  const page = await (await browser.newContext({ javaScriptEnabled: false })).newPage();
  for (const id of SECTION_IDS) {
    await page.goto(SECTIONS[id].path);
    const main = page.getByRole('main');
    await expect(main.getByRole('heading', { level: 1 })).toHaveText(SECTIONS[id].title);
    await expect(main.getByRole('heading', { level: 2 }).first()).toBeVisible();
    await expect(main.getByRole('listitem').first()).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Primary sections' }).getByRole('link')).toHaveCount(SECTION_IDS.length + 1);
    await expect(page.getByRole('button')).toHaveCount(0);
  }
  await page.goto('/patterns');
  await expect(page.locator('main a[href^="/patterns/"]')).toHaveCount(LIBRARY_COUNTS.patterns);
  await page.goto('/dictionary');
  await page.getByRole('navigation', { name: 'Primary sections' }).getByRole('link', { name: 'Guidelines' }).click();
  await page.getByRole('main').getByRole('link').first().click();
  await expect(page).toHaveURL(/\/hig\/./);
  await page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link', { name: 'Guidelines' }).click();
  await expect(page).toHaveURL('/hig');
});

test.describe('phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  for (const id of SECTION_IDS) {
    test(`${id} section fits the screen width`, async ({ page }) => {
      await openSection(page, id);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
  test('the dock opens sections', async ({ page }) => {
    await openSection(page, 'patterns');
    const dock = page.getByRole('navigation', { name: 'Primary sections' });
    await dock.getByRole('link', { name: 'Guides' }).tap();
    await expect(page).toHaveURL('/hig');
    await expect(dock.locator('[aria-current="page"]')).toHaveText('Guides');
    await expect(sectionContent(page)).toBeInViewport();
  });

  for (const path of ['patterns/overshoot-toggle', 'dictionary/visual-hierarchy', 'hig/apple-hig-liquid-glass', 'developers']) {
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
      const index = page.getByRole('navigation', { name: 'Library sections' });
      const tiles = index.getByRole('link').or(index.getByRole('button', { name: 'Search' }));
      await expect(tiles).toHaveCount(SECTION_IDS.length + 1);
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
      const stage = specimen.locator('[data-stage]');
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
    await page.getByRole('navigation', { name: 'Library sections' }).getByRole('link', { name: 'Sound' }).click();
    await expect(page).toHaveURL('/sound');
    await expect(page.locator('#workspace-tabs h2').first()).toBeInViewport();
  });
});

test('the gallery is one list with the picks first', async ({ page }) => {
  await openSection(page, 'patterns');
  const ids = await page
    .locator('article[id^="pattern-"]')
    .evaluateAll((els) => els.map((el) => el.id.slice('pattern-'.length)));
  expect(ids.slice(0, GALLERY_LEAD_IDS.length).sort()).toEqual([...GALLERY_LEAD_IDS].sort());
  expect(new Set(ids).size).toBe(LIBRARY_COUNTS.patterns);
  expect(ids).toHaveLength(LIBRARY_COUNTS.patterns);
});

// One button per card, so the number of different left edges is the number of columns.
const WIDE_COLUMNS = [
  ['/patterns', /^Inspect /, 3],
  ['/styles', 'Copy DESIGN.md', 3],
  ['/sound', 'Copy Web Audio', 3],
  ['/dictionary', 'Copy prompt', 4],
  ['/explore?sub=websites', 'Copy style prompt', 4],
] as const;
for (const [path, button, columns] of WIDE_COLUMNS) {
  test(`${path} uses ${columns} columns on a large monitor`, async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto(path);
    const buttons = page.getByRole('button', { name: button });
    await expect(buttons.nth(columns)).toBeVisible();
    const edges = await buttons.evaluateAll((all) => all.map((el) => Math.round(el.getBoundingClientRect().left)));
    expect(new Set(edges).size).toBe(columns);
  });
}

test.describe('brand checkout', () => {
  const openCheckout = async (page: Page) => {
    await openSection(page, 'patterns');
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
      await page.goto('/patterns');
      await page.getByRole('button', { name: 'Checkout', exact: true }).click();
      const dialog = page.getByRole('dialog', { name: 'Brand checkout' });
      await expect(dialog.getByRole('button', { name: 'Copy DESIGN.md' })).toBeInViewport({ ratio: 1 });
      const overflow = await dialog.evaluate((el) => el.scrollWidth - el.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});

test('skipping the cards off screen does not change the height of the page', async ({ page }) => {
  // Taller than the guess in index.css, as with a font that wraps to more lines.
  await page.addInitScript(() => {
    document.addEventListener('DOMContentLoaded', () => {
      const style = document.createElement('style');
      style.textContent = '.pattern-card > :last-child { padding-bottom: 70px }';
      document.head.append(style);
    });
  });
  await page.goto('/patterns');
  const error = async () => {
    await expect(page.locator('[data-settled]')).toBeVisible();
    await page.waitForTimeout(400);
    return page.locator('[data-settled]').evaluate((el) => {
      const skipping = el.getBoundingClientRect().height;
      for (const card of el.children) (card as HTMLElement).style.contentVisibility = 'visible'; // lay out every card
      const real = el.getBoundingClientRect().height;
      for (const card of el.children) (card as HTMLElement).style.contentVisibility = '';
      return Math.abs(skipping - real);
    });
  };
  expect(await error(), 'at first').toBeLessThan(2);
  await page.setViewportSize({ width: 700, height: 900 });
  expect(await error(), 'after a resize').toBeLessThan(2);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.getByRole('button', { name: /^Motion/ }).first().click();
  expect(await error(), 'after a filter').toBeLessThan(2);
  await page.getByRole('button', { name: /^All/ }).first().click();
  expect(await error(), 'with all cards again').toBeLessThan(2);
});

test('scrolling does not redraw the page', async ({ page }) => {
  // With "save data" on, the app does not load the other sections while it is idle. That work would count here.
  await page.addInitScript(() => Object.defineProperty(navigator, 'connection', { value: { saveData: true } }));
  await page.goto('/patterns');
  await expect(page.locator('#pattern-overshoot-toggle')).toBeAttached();
  await page.waitForTimeout(1000);
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Performance.enable');
  const scriptMs = async () => {
    const { metrics } = await cdp.send('Performance.getMetrics');
    return metrics.find((m) => m.name === 'ScriptDuration')!.value * 1000;
  };
  const before = await scriptMs();
  await page.evaluate(async () => {
    for (let i = 0; i < 120; i += 1) {
      window.scrollBy({ top: 24, behavior: 'instant' });
      await new Promise(requestAnimationFrame);
    }
  });
  // About 60ms here. With the scroll position in React state it was over 1,000ms, and the page stuttered.
  expect((await scriptMs()) - before).toBeLessThan(500);
});
