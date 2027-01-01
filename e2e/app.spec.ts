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
