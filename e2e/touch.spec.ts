import type { Locator, Page } from '@playwright/test';
import { CATALOG_IDS, INDUSTRY_IDS, LOOK_IDS } from './catalogIds';
import { expect, test } from './fixtures';

// A phone: a finger and no mouse.
test.use({ viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true });

/** A real touch drag. Playwright has no API for it, so this talks to the browser. */
async function drag(page: Page, from: { x: number; y: number }, by: { x?: number; y?: number }, { steps = 12, hold = 0 } = {}) {
  const cdp = await page.context().newCDPSession(page);
  const at = (share: number) => [{ x: from.x + (by.x ?? 0) * share, y: from.y + (by.y ?? 0) * share }];
  // The page reads the speed of the finger from these times. Without them, a slow test machine turns a flick into a drag.
  let timestamp = Date.now() / 1000;
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: at(0), timestamp });
  for (let i = 1; i <= steps; i += 1) {
    timestamp += 0.016;
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: at(i / steps), timestamp });
    await page.waitForTimeout(12);
  }
  if (hold) await page.waitForTimeout(hold);
  timestamp += 0.016 + hold / 1000;
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [], timestamp });
}
async function middleOf(target: Locator) {
  const box = (await target.boundingBox())!;
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
}
async function openDemo(page: Page, id: string) {
  await page.goto(`/patterns/${id}`);
  const demo = page.locator('[data-demo]');
  await demo.scrollIntoViewIfNeeded();
  await expect(demo.locator(':scope > :not(noscript)').first()).toBeVisible();
  return demo;
}

/** Controls that are hard to tap, and fields that make an iPhone zoom in. */
const tooSmall = (root: Locator, label: string) =>
  root.evaluate((stage, name) => {
    const found: string[] = [];
    const shown = (el: Element) => {
      const box = el.getBoundingClientRect();
      return box.width > 1 && box.height > 1 && !el.closest('[inert], [aria-hidden="true"]') && el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
    };
    for (const el of stage.querySelectorAll<HTMLElement>('button, a[href], input, textarea, select, [role="slider"], [role="separator"]')) {
      if (el.matches('p a, li a')) continue; // links inside text are exempt
      if (!shown(el) || (el as HTMLButtonElement).disabled) continue;
      const text = (el.textContent?.trim() || el.getAttribute('aria-label') || el.tagName).slice(0, 24);
      const field = el.matches('input:not([type="checkbox"], [type="radio"], [type="range"]), textarea, select');
      if (field && parseFloat(getComputedStyle(el).fontSize) < 16) found.push(`${name}: "${text}" has text under 16px, so an iPhone zooms in`);
      // WCAG 2.5.8: 24 by 24 pixels. Ask the page what a finger hits, because the touch area can be larger than the box.
      const box = el.getBoundingClientRect();
      const [x, y] = [box.left + box.width / 2, box.top + box.height / 2];
      const label = el.closest('label');
      // Cut off by the screen or a scroller, or under a fixed bar: a person scrolls first.
      const cut = (px: number, py: number) => {
        if (px < 0 || py < 0 || px >= innerWidth || py >= innerHeight) return true;
        for (let up = el.parentElement; up && up !== document.body; up = up.parentElement) {
          const edge = up.getBoundingClientRect();
          if (getComputedStyle(up).overflow !== 'visible' && (px <= edge.left || px >= edge.right || py <= edge.top || py >= edge.bottom)) return true;
        }
        for (let over = document.elementFromPoint(px, py); over; over = over.parentElement) {
          if (/fixed|sticky/.test(getComputedStyle(over).position) && !over.contains(el)) return true;
        }
        return false;
      };
      const hits = (dx: number, dy: number) => {
        const top = document.elementFromPoint(x + dx, y + dy);
        return !!top && (el.contains(top) || !!label?.contains(top));
      };
      if (!hits(0, 0)) continue; // covered, for example a row action behind its row
      for (const [dx, dy, side] of [[0, -11, 'high'], [0, 11, 'high'], [-11, 0, 'wide'], [11, 0, 'wide']] as const) {
        if (hits(dx, dy) || cut(x + dx, y + dy)) continue;
        const near = document.elementFromPoint(x + dx, y + dy)?.closest('button, a[href], input');
        found.push(`${name}: "${text}" is less than 24px ${side}${near ? ' (a neighbor is in the way)' : ''}`);
        break;
      }
    }
    return found;
  }, label);

const GROUPS = 8;
for (let group = 0; group < GROUPS; group += 1) {
  test(`controls in every demo are large enough to tap (${group + 1} of ${GROUPS})`, async ({ page }) => {
    test.setTimeout(90_000);
    const problems: string[] = [];
    for (const id of CATALOG_IDS.filter((_, i) => i % GROUPS === group)) {
      const demo = await openDemo(page, id);
      problems.push(...(await tooSmall(demo, id)));
    }
    expect(problems).toEqual([]);
  });
}

for (const look of LOOK_IDS) test(`controls in every ${look} template are large enough to tap, and nothing is cut off`, async ({ page }) => {
  test.setTimeout(90_000);
  const problems: string[] = [];
  for (const id of INDUSTRY_IDS) {
    await page.goto(`/industries/${id}?look=${look}`);
    const stage = page.locator('[data-industry]');
    await stage.scrollIntoViewIfNeeded();
    await expect(stage.getByRole('heading').first()).toBeVisible();
    problems.push(...(await tooSmall(stage, id)));
    const spill = await stage.evaluate((el) => el.scrollWidth - el.clientWidth > 1 || [...el.querySelectorAll('button')].some((b) => b.getBoundingClientRect().bottom > el.getBoundingClientRect().bottom + 1));
    if (spill) problems.push(`${id}: part of the preview is cut off`);
  }
  expect(problems).toEqual([]);
});

for (const path of ['/', '/patterns', '/dictionary', '/sound', '/styles', '/hig', '/prompts', '/explore', '/accessibility', '/developers']) {
  test(`controls on ${path} are large enough to tap`, async ({ page }) => {
    await page.route('**/api/v1/**', (route) => route.fulfill({ json: { status: 'ok' } }));
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toBeAttached();
    await page.waitForTimeout(700);
    const problems = new Set<string>();
    // The page is long, so check a few screens of it.
    for (let screen = 0; screen < 5; screen += 1) {
      for (const problem of await tooSmall(page.locator('body'), path)) problems.add(problem);
      await page.evaluate(() => window.scrollBy({ top: 600, behavior: 'instant' }));
      await page.waitForTimeout(250);
    }
    expect([...problems]).toEqual([]);
  });
}

test('drag demos follow a finger', async ({ page }) => {
  const sheet = await openDemo(page, 'bottom-sheet-detents');
  const handle = await middleOf(sheet.getByText('Nearby cafes'));
  await drag(page, handle, { y: -70 }, { hold: 120 });
  await expect(sheet.getByRole('button', { name: 'Full' })).toHaveAttribute('aria-pressed', 'true');

  const row = await openDemo(page, 'swipe-row-actions');
  await drag(page, await middleOf(row.getByText('Design review')), { x: -90 });
  await page.waitForTimeout(350); // the row settles, as a person would see
  await row.getByRole('button', { name: 'Archive message' }).tap();
  await expect(row.getByText('Message archived')).toBeVisible();

  const panes = await openDemo(page, 'resizable-split-pane');
  const divider = panes.getByRole('separator');
  const before = Number(await divider.getAttribute('aria-valuenow'));
  await drag(page, await middleOf(divider), { x: 40 });
  expect(Number(await divider.getAttribute('aria-valuenow'))).toBeGreaterThan(before + 8);

  const icons = await openDemo(page, 'traveling-tooltip');
  const bold = await middleOf(icons.getByRole('button', { name: 'Bold' }));
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [bold] });
  await expect(icons.getByText('Bold', { exact: true })).toBeVisible();
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: bold.x + 80, y: bold.y }] });
  await expect(icons.getByText('Underline', { exact: true })).toBeVisible();
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
});

test('double tap zooms, a drag then pans, and a long press opens the menu', async ({ page }) => {
  const photo = await openDemo(page, 'double-tap-zoom-media');
  const picture = photo.getByRole('img');
  const { x, y } = await middleOf(picture);
  await page.touchscreen.tap(x + 30, y);
  await page.touchscreen.tap(x + 30, y);
  await expect(photo.getByRole('button', { name: 'Zoom out' })).toBeVisible();
  const style = await picture.getAttribute('style');
  await drag(page, { x, y }, { x: 40 });
  expect(await picture.getAttribute('style')).not.toBe(style);

  const box = await openDemo(page, 'desktop-context-menu');
  const edge = (await box.locator('> div').first().boundingBox())!;
  await drag(page, { x: edge.x + 30, y: edge.y + 20 }, {}, { steps: 1, hold: 600 });
  await expect(box.getByRole('menu')).toBeVisible();
});

test('hints on phones say what a finger can do', async ({ page }) => {
  await page.goto('/patterns/tilt-card');
  await expect(page.getByText('Drag across the card')).toBeVisible();
  await expect(page.getByText('Move pointer across card')).toBeHidden();
  await page.goto('/patterns?q=tilt+card');
  await expect(page.locator('#pattern-tilt-card').getByText('Drag across the card')).toBeVisible();
});

test('sliding a finger along the dock opens the section where it stops', async ({ page }) => {
  await page.goto('/patterns');
  const dock = page.getByRole('navigation', { name: 'Primary sections' }).last();
  await expect(page.locator('.pattern-card').first()).toBeVisible(); // the app has replaced the static page
  const from = await middleOf(dock.getByRole('link', { name: 'Patterns' }));
  const to = await middleOf(dock.getByRole('link', { name: 'Styles' }));
  // People do not slide in a straight line, so end well above the bar.
  await drag(page, from, { x: to.x - from.x, y: -140 });
  await expect(page).toHaveURL(/\/styles$/);
  await expect(dock.locator('[aria-current="page"]')).toHaveText('Styles');
  await page.waitForTimeout(400); // the browser can ignore a tap right after a swipe
  await dock.getByRole('link', { name: 'Sound' }).tap();
  await expect(page).toHaveURL(/\/sound$/);
});

test('the detail sheet follows the finger, springs back from a short pull, and closes on a long one', async ({ page }) => {
  await page.goto('/patterns?q=overshoot+toggle');
  const inspect = page.getByRole('button', { name: 'Inspect Overshoot toggle' });
  await inspect.tap();
  const sheet = page.getByRole('dialog', { name: 'Overshoot toggle' });
  const title = sheet.getByRole('heading', { name: 'Overshoot toggle' });
  await expect(title).toBeVisible();
  await page.waitForTimeout(400);
  await drag(page, await middleOf(title), { y: 50 }, { hold: 120 });
  await page.waitForTimeout(350);
  await expect(title).toBeVisible();
  await drag(page, await middleOf(title), { y: 240 });
  await expect(sheet).toBeHidden();
  await expect(inspect).toBeFocused();
});

test.describe('the edge of the homepage hero', () => {
  const scrollY = (page: Page) => page.evaluate(() => Math.round(window.scrollY));
  const contentTop = (page: Page) =>
    page.evaluate(() => Math.round(document.getElementById('workspace-tabs')!.getBoundingClientRect().top + window.scrollY));

  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');
    await page.waitForTimeout(500);
  });

  test('a short, slow drag bends the hero, and it springs back', async ({ page }) => {
    await drag(page, { x: 40, y: 700 }, { y: -60 }, { hold: 120 });
    await page.waitForTimeout(400);
    expect(await scrollY(page)).toBe(0);
    await expect(page.locator('#home-banner')).not.toHaveAttribute('data-pull');
  });

  test('one flick opens the patterns', async ({ page }) => {
    await drag(page, { x: 40, y: 700 }, { y: -80 }, { steps: 4 });
    await expect.poll(() => scrollY(page)).toBe(await contentTop(page));
  });

  test('one long drag opens the patterns, and one down goes back', async ({ page }) => {
    await drag(page, { x: 40, y: 700 }, { y: -300 });
    await expect.poll(() => scrollY(page)).toBe(await contentTop(page));
    await page.waitForTimeout(300);
    await drag(page, { x: 8, y: 300 }, { y: 300 });
    await expect.poll(() => scrollY(page)).toBe(0);
  });

  test('reduced motion turns the resistance off', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await drag(page, { x: 40, y: 700 }, { y: -60 }, { hold: 120 });
    expect(await scrollY(page)).toBeGreaterThan(30);
  });
});
