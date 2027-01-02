import { expect, test } from '@playwright/test';
import { INDUSTRY_IDS } from './catalogIds';

test('Explore opens on the templates, and the filter and search narrow them', async ({ page }) => {
  await page.goto('/explore');
  await expect(page.getByRole('tab', { name: /^Templates/ })).toHaveAttribute('aria-selected', 'true');
  const cards = page.locator('article[id^="industry-"]');
  await expect(cards).toHaveCount(INDUSTRY_IDS.length);
  await page.getByRole('button', { name: /^Food & drink/ }).click();
  await expect(cards).toHaveCount(4);
  await page.getByRole('button', { name: /^All/ }).click();
  await page.getByRole('searchbox', { name: 'Filter templates' }).or(page.getByLabel('Filter templates')).first().fill('salon');
  await expect(cards.first()).toHaveAttribute('id', 'industry-hair-salon');
  await page.getByRole('tab', { name: /^Websites/ }).click();
  await expect(page).toHaveURL('/explore?sub=websites');
});

test('a preview works: shades change the time and the price', async ({ page }) => {
  await page.goto('/industries/hair-salon');
  const preview = page.locator('[data-industry]');
  await expect(preview.getByText('One visit, about 4 hours, from $255')).toBeVisible();
  await preview.getByRole('radiogroup', { name: 'What you want' }).getByRole('radio', { name: 'Ice' }).click();
  await expect(preview.getByText(/^Two visits, about 4\.5 hours, from \$/)).toBeVisible();
});

test('a template fills the checkout with its look and its words', async ({ page }) => {
  await page.goto('/explore');
  await page.locator('#industry-restaurant-bistro').getByRole('button', { name: 'Start with this' }).click();
  const checkout = page.getByRole('dialog', { name: 'Brand checkout' });
  await expect(checkout.getByLabel('Project name')).toHaveValue('Oriel');
  await expect(checkout.getByRole('button', { name: 'Remove template Neighborhood bistro' })).toBeVisible();
  const file = checkout.getByLabel('DESIGN.md contents');
  for (const text of ['## The business', '## Page structure', '## Voice and copy', '## What this business needs', '--bg: #14302B', 'Dark only', 'Plaice, brown butter, capers. 27']) {
    await expect(file).toContainText(text);
  }

  // Typed words stay when the template changes. The name of a sample business does not.
  await checkout.getByLabel(/What are you building/).fill('My own place by the sea.');
  await checkout.getByText('Switch to another bundle').click();
  await checkout.getByRole('button', { name: 'Bakery and cafe' }).click();
  await expect(checkout.getByLabel('Project name')).toHaveValue('First Tray');
  await expect(checkout.getByLabel(/What are you building/)).toHaveValue('My own place by the sea.');
  await expect(file).toContainText('--bg: #F9DDE2');
});

test('search finds a template by the kind of business', async ({ page }) => {
  await page.goto('/patterns');
  await expect(page.locator('.pattern-card').first()).toBeVisible();
  await page.keyboard.press('ControlOrMeta+k');
  const search = page.getByRole('dialog');
  await search.getByRole('textbox').or(search.getByRole('combobox')).first().fill('plumber');
  await expect(search.getByText('Plumber and home services').first()).toBeVisible();
});
