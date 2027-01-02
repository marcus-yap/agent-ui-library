import { test as base, expect, type Locator, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import type axe from 'axe-core';
import { SECTIONS, SECTION_IDS, type Section } from '../src/collections';

declare global {
  interface Window {
    axe: typeof axe;
  }
}

const axeSource = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');

export { SECTIONS, SECTION_IDS };
export const THEMES = ['light', 'dark'] as const;

/** Fails a test on any page error, console error, or CSP violation. Stubs external fonts and API previews. */
export const test = base.extend<{ problems: string[] }>({
  problems: [
    async ({ page }, use) => {
      const problems: string[] = [];
      page.on('pageerror', (err) => problems.push(`page error: ${err.message}`));
      page.on('console', (msg) => {
        if (msg.type() === 'error') problems.push(`console error: ${msg.text()}`);
      });
      await page.route('https://fonts.googleapis.com/**', (route) =>
        route.fulfill({ contentType: 'text/css', body: '' }),
      );
      await page.route('**/api/preview**', (route) =>
        route.fulfill({
          contentType: 'image/svg+xml',
          body: '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="5"/>',
        }),
      );
      await use(problems);
      expect(problems).toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };

/** The app's own content. The server-rendered HTML that it replaces has no #workspace-tabs. */
export const sectionContent = (page: Page) => page.locator('#workspace-tabs h2, #workspace-tabs article').first();

export async function openSection(page: Page, id: Section, query = '') {
  await page.goto(`${SECTIONS[id].path}${query}`);
  await expect(sectionContent(page)).toBeVisible();
}

/** Runs the WCAG 2.2 A and AA rules and returns one readable line per failing element. */
export async function auditA11y(page: Page, scope?: Locator, exclude: string[] = []): Promise<string[]> {
  if (!(await page.evaluate(() => 'axe' in window))) await page.evaluate(axeSource);
  const run = async (root: Element | null, skip: string[]) => {
    // Let entrance transitions finish, so colours are measured at rest.
    const ending = document.getAnimations().filter((a) => a.effect?.getComputedTiming().endTime !== Infinity);
    await Promise.race([
      Promise.allSettled(ending.map((a) => a.finished)),
      new Promise((resolve) => setTimeout(resolve, 1000)),
    ]);
    const context = { include: root ?? document.documentElement, exclude: skip } as unknown as axe.ElementContext;
    const { violations } = await window.axe.run(context, {
      preload: false, // axe would fetch the font stylesheet, which the CSP blocks
      runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
    });
    return violations.flatMap((v) =>
      v.nodes.map((n) => {
        const d = n.any[0]?.data as { fgColor?: string; bgColor?: string; contrastRatio?: number } | undefined;
        const detail = d?.contrastRatio ? ` ${d.fgColor} on ${d.bgColor} = ${d.contrastRatio}:1` : '';
        return `${v.id}${detail}: ${n.html.slice(0, 160)}`;
      }),
    );
  };
  return scope ? scope.evaluate(run, exclude) : page.evaluate(([fn, skip]) => {
    const audit = new Function(`return (${fn})`)() as (root: Element | null, skip: string[]) => Promise<string[]>;
    return audit(null, skip);
  }, [run.toString(), exclude] as const);
}
