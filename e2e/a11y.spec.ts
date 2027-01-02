import { INDUSTRY_IDS, LOOKS } from './catalogIds';
import { CATEGORIES } from '../src/data/categories';
import { HERO_PICKS } from '../src/data/featured';
import { SECTIONS, SECTION_IDS, THEMES, auditA11y, expect, openSection, sectionContent, test } from './fixtures';

// Contrast is not checked where low contrast is the subject of the demo. Every other rule still runs.
const LOW_CONTRAST_ON_PURPOSE = [
  /^pattern-slop-/, // anti-patterns that show what to avoid
  /^pattern-scroll-text-highlight-reveal$/, // words start dim and light up on scroll
  /^pattern-reduced-motion-fallback$/, // shows the faded half of a transition
  /^pattern-asymmetric-enter-exit$/, // shows the faded half of a transition
];

for (const theme of THEMES) {
  test.describe(`${theme} theme`, () => {
    test.use({ colorScheme: theme });

    for (const id of SECTION_IDS) {
      test(`${id} section has no WCAG A or AA failures`, async ({ page }) => {
        await openSection(page, id);
        // Pattern demos are audited one by one below.
        expect(await auditA11y(page, undefined, ['article[id^="pattern-"] .specimen-stage'])).toEqual([]);
      });
    }

    for (const path of ['/styles?sub=fonts', '/styles?sub=colors', '/styles?sub=blueprints', '/explore?sub=websites', '/explore?sub=ecosystem']) {
      test(`${path} has no WCAG A or AA failures`, async ({ page }) => {
        await page.goto(path);
        await expect(sectionContent(page)).toBeVisible();
        expect(await auditA11y(page)).toEqual([]);
      });
    }

    test.describe('phone', () => {
      test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
      for (const id of SECTION_IDS) {
        test(`${id} section has no WCAG A or AA failures`, async ({ page }) => {
          await openSection(page, id);
          expect(await auditA11y(page, undefined, ['article[id^="pattern-"] .specimen-stage'])).toEqual([]);
        });
      }
    });

    test('a section page without JavaScript has no WCAG A or AA failures', async ({ page }) => {
      await page.route('**/_astro/*.js', (route) => route.fulfill({ contentType: 'text/javascript', body: '' }));
      for (const id of SECTION_IDS) {
        await page.goto(SECTIONS[id].path);
        expect(await auditA11y(page), id).toEqual([]);
      }
    });

    test('homepage and its picks have no WCAG A or AA failures', async ({ page }) => {
      await page.goto('/');
      const specimen = page.getByRole('region', { name: 'Try a pattern' });
      for (const pick of HERO_PICKS) {
        await expect(specimen.getByText(pick.title, { exact: true })).toBeVisible();
        await expect(specimen.locator('.hero-demo > *').first()).toBeVisible();
        expect(await auditA11y(page, page.locator('#home-banner')), pick.id).toEqual([]);
        await specimen.getByRole('button', { name: 'Next pattern' }).click();
      }
    });

    for (const { id } of CATEGORIES) {
      test(`${id} demos have no WCAG A or AA failures`, async ({ page }) => {
        await openSection(page, 'patterns', `?cat=${id}`);
        const failures: string[] = [];
        for (const card of await page.locator('article[id^="pattern-"]').all()) {
          const name = (await card.getAttribute('id'))!;
          await card.scrollIntoViewIfNeeded();
          const stage = card.locator('.specimen-stage');
          await expect(stage.locator(':scope > :not(span)').first()).toBeAttached();
          const found = (await auditA11y(page, stage)).filter(
            (f) => !(f.startsWith('color-contrast') && LOW_CONTRAST_ON_PURPOSE.some((re) => re.test(name))),
          );
          failures.push(...found.map((f) => `${name} ${f}`));
        }
        expect(failures).toEqual([]);
      });
    }

    test('details, search, and brand checkout have no WCAG A or AA failures', async ({ page }) => {
      await openSection(page, 'patterns');
      const card = page.locator('#pattern-overshoot-toggle');
      const dialog = page.getByRole('dialog');

      await card.getByRole('button', { name: 'Inspect Overshoot toggle' }).click();
      await expect(dialog).toBeVisible();
      expect(await auditA11y(page, dialog)).toEqual([]);
      await page.keyboard.press('Escape');
      await expect(dialog).toHaveCount(0);

      await page.getByRole('button', { name: 'Search library' }).click();
      await dialog.locator('input').first().fill('toggle');
      expect(await auditA11y(page, dialog)).toEqual([]);
      await page.keyboard.press('Escape');
      await expect(dialog).toHaveCount(0);

      await card.getByRole('button', { name: 'Brand' }).click();
      await page.getByRole('button', { name: 'Open brand checkout' }).click();
      await expect(dialog.getByText('Overshoot toggle').first()).toBeVisible();
      expect(await auditA11y(page, dialog)).toEqual([]);
    });

    for (const slug of [
      'about',
      'accessibility',
      'cli',
      'contact',
      'developers',
      'privacy',
      '404',
      'patterns/overshoot-toggle',
      'dictionary/visual-hierarchy',
      'hig/apple-hig-liquid-glass',
      ...INDUSTRY_IDS.map((id) => `industries/${id}`),
    ]) {
      test(`/${slug} page has no WCAG A or AA failures`, async ({ page }) => {
        await page.route('**/api/v1/**', (route) => route.fulfill({ json: { status: 'ok' } }));
        await page.goto(`/${slug}.html`);
        // The preview loads after the page. Without this, the audit can finish before there is anything to check.
        if (slug.startsWith('industries/')) await expect(page.locator('[data-industry]').getByRole('heading').first()).toBeVisible();
        expect(await auditA11y(page)).toEqual([]);
      });
    }
  });
}

// A preview has the same colors in both themes, so one theme is enough here.
for (const { look, industryIds } of LOOKS) {
  test(`every ${look} template has no WCAG A or AA failures`, async ({ page }) => {
    test.setTimeout(90_000);
    for (const id of industryIds) {
      await page.goto(`/industries/${id}?look=${look}`);
      const stage = page.locator('[data-industry]');
      await expect(stage.getByRole('heading').first()).toBeVisible();
      expect(await auditA11y(page, stage), id).toEqual([]);
    }
  });
}
