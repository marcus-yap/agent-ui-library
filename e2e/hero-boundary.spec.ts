import { expect, test } from './fixtures';
import type { Page } from '@playwright/test';

// The edge between the homepage hero and the patterns (src/app/heroBoundary.ts), with a mouse wheel and keys.
// e2e/touch.spec.ts has the same for a finger.

const scrollY = (page: Page) => page.evaluate(() => Math.round(window.scrollY));
const contentTop = (page: Page) =>
  page.evaluate(() => Math.round(document.getElementById('workspace-tabs')!.getBoundingClientRect().top + window.scrollY));
const hero = (page: Page) => page.locator('#home-banner');

async function openHome(page: Page) {
  await page.goto('/');
  await expect(hero(page)).toBeVisible();
  await expect(page.locator('#pattern-overshoot-toggle')).toBeAttached();
  await page.mouse.move(700, 120);
}

test.describe('with motion', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await openHome(page);
  });

  test('one wheel step bends the hero and springs back, and a slow second step gets through', async ({ page }) => {
    await page.mouse.wheel(0, 100);
    await expect(hero(page)).toHaveAttribute('data-pull', 'wheel');
    await expect(hero(page)).not.toHaveAttribute('data-pull');
    expect(await scrollY(page)).toBe(0);

    await page.waitForTimeout(900);
    await expect(page.getByText('Keep scrolling to enter')).toHaveCSS('opacity', '1');
    await page.mouse.wheel(0, 100);
    await expect.poll(() => scrollY(page)).toBe(await contentTop(page));
  });

  test('the momentum of a trackpad stops at the top of the patterns', async ({ page }) => {
    for (let px = 60; px > 2; px *= 0.94) {
      await page.mouse.wheel(0, px);
      await page.waitForTimeout(12);
    }
    await page.waitForTimeout(900);
    expect(await scrollY(page)).toBe(await contentTop(page));
  });

  test('scrolling goes on as usual below the edge', async ({ page }) => {
    await page.mouse.wheel(0, 100);
    await page.mouse.wheel(0, 100);
    const top = await contentTop(page);
    await expect.poll(() => scrollY(page)).toBe(top);
    await page.waitForTimeout(300);
    await page.mouse.wheel(0, 100);
    await expect.poll(() => scrollY(page)).toBe(top + 100);
  });

  test('a fast scroll up stops at the top of the patterns, and a new push opens the hero', async ({ page }) => {
    const top = await contentTop(page);
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), top + 350);
    await page.waitForTimeout(200);
    for (let i = 0; i < 8; i += 1) {
      await page.mouse.wheel(0, -100);
      await page.waitForTimeout(30);
    }
    await page.waitForTimeout(1000);
    expect(await scrollY(page)).toBe(top);

    await page.mouse.wheel(0, -100);
    await expect(page.locator('.pull-up-bar')).toHaveAttribute('data-pull', 'wheel');
    await page.mouse.wheel(0, -100);
    await expect.poll(() => scrollY(page)).toBe(0);
  });

  test('keys are never held', async ({ page }) => {
    await page.keyboard.press('ArrowDown');
    await expect.poll(() => scrollY(page)).toBeGreaterThan(20);
    await page.keyboard.press('End');
    await expect.poll(() => scrollY(page)).toBeGreaterThan(2000);
  });
});

test('reduced motion turns the resistance off', async ({ page }) => {
  await openHome(page);
  await page.mouse.wheel(0, 100);
  await expect.poll(() => scrollY(page)).toBe(100);
});

test('a hero taller than the screen scrolls as usual', async ({ page }) => {
  await page.setViewportSize({ width: 1000, height: 260 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await openHome(page);
  expect(await contentTop(page)).toBeGreaterThan(268);
  await page.mouse.wheel(0, 100);
  await expect.poll(() => scrollY(page)).toBe(100);
});

test('the pattern demo holds the page only while it uses the wheel', async ({ page }) => {
  await page.goto('/patterns/hero-scroll-resistance-snap');
  const frame = page.locator('.cursor-ns-resize').first();
  await expect(frame).toBeVisible();
  const box = (await frame.boundingBox())!;
  await page.mouse.move(box.x + 20, box.y + 20);
  await page.mouse.move(box.x + 60, box.y + 40);
  await page.mouse.wheel(0, 100);
  await expect(page.getByText('56%')).toBeVisible();
  await page.mouse.wheel(0, 100);
  await expect(page.getByRole('button', { name: 'Pull ↑ to hero' })).toBeVisible();
  expect(await scrollY(page)).toBe(0);
  await page.waitForTimeout(450);
  await page.mouse.wheel(0, 100);
  await expect.poll(() => scrollY(page)).toBeGreaterThan(50);
});
