import { INDUSTRY_IDS } from './catalogIds';
import { expect, test } from './fixtures';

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
  await page.goto('/industries/hair-salon?look=illustrated');
  const preview = page.locator('[data-industry]');
  await expect(preview.getByText('One visit, about 4 hours, from $255')).toBeVisible();
  await preview.getByRole('radiogroup', { name: 'What you want' }).getByRole('radio', { name: 'Ice' }).click();
  await expect(preview.getByText(/^Two visits, about 4\.5 hours, from \$/)).toBeVisible();
});

test('the main button of a preview replies, and a new choice brings the label back', async ({ page }) => {
  await page.goto('/industries/restaurant-bistro?look=illustrated');
  const preview = page.locator('[data-industry]');
  await preview.getByRole('button', { name: 'Book 19:30 for two' }).click();
  await expect(preview.getByRole('button', { name: 'Booked for 19:30' })).toBeVisible();
  await expect(preview.getByRole('status')).toHaveText('Booked for 19:30');
  await preview.getByRole('button', { name: '21:15' }).click();
  await expect(preview.getByRole('button', { name: 'Book 21:15 for two' })).toBeVisible();
});

test('a look changes the preview, the prompt, and the link, and the words stay', async ({ page }) => {
  await page.goto('/industries/hair-salon');
  const preview = page.locator('[data-industry]');
  const prompt = page.locator('[data-industry-prompt] code');
  const looks = page.getByRole('radiogroup', { name: 'Look of Modern hair salon' });
  await expect(looks.getByRole('radio', { name: 'Editorial' })).toBeChecked();
  await expect(prompt).toContainText('Libre Caslon Condensed');

  await looks.getByRole('radio', { name: 'Futuristic' }).click();
  await expect(page).toHaveURL('/industries/hair-salon?look=futuristic');
  await expect(prompt).toContainText('Geologica');
  await expect(prompt).toContainText('patch test');
  await expect(page.locator('[data-design-link]')).toHaveAttribute('href', /&mode=dark&look=futuristic$/);

  await preview.getByRole('radio', { name: 'Ice' }).click();
  await expect(preview.getByText('$360')).toBeVisible();
  await preview.getByRole('button', { name: 'Book a color visit' }).click();
  await expect(preview.getByText(/with Imani/)).toBeVisible();

  await page.reload();
  await expect(looks.getByRole('radio', { name: 'Futuristic' })).toBeChecked();
});

test('one menu changes the look of every template', async ({ page }) => {
  await page.goto('/explore');
  await page.getByLabel('Look of all templates').selectOption('minimal');
  await expect(page.getByRole('radio', { name: 'Minimal' })).toHaveCount(INDUSTRY_IDS.length);
  for (const radio of await page.getByRole('radio', { name: 'Minimal' }).all()) await expect(radio).toBeChecked();
});

test('a template fills the checkout with its look and its words', async ({ page }) => {
  await page.goto('/explore');
  const card = page.locator('#industry-restaurant-bistro');
  await card.getByRole('radio', { name: 'Illustrated' }).click();
  await card.getByRole('button', { name: 'Start with this' }).click();
  const checkout = page.getByRole('dialog', { name: 'Brand checkout' });
  await expect(checkout.getByLabel('Project name')).toHaveValue('Oriel');
  await expect(checkout.getByRole('button', { name: 'Remove template Neighborhood bistro' })).toBeVisible();
  const file = checkout.getByLabel('DESIGN.md contents');
  for (const text of ['## The business', '## Page structure', '## Voice and copy', '## What this business needs', '--bg: #14302B', 'Dark only', 'Plaice, brown butter, capers. 27']) {
    await expect(file).toContainText(text);
  }

  await checkout.getByLabel('Look of the template').selectOption('editorial');
  await expect(file).toContainText('Libre Caslon Condensed');
  await expect(file).toContainText('Light only');
  await expect(file).toContainText('Plaice, brown butter, capers. 27');

  // Typed words stay when the template changes. The name of a sample business does not.
  await checkout.getByLabel(/What are you building/).fill('My own place by the sea.');
  await checkout.getByText('Switch to another bundle').click();
  await checkout.getByRole('button', { name: 'Bakery and cafe' }).click();
  await expect(checkout.getByLabel('Project name')).toHaveValue('First Tray');
  await expect(checkout.getByLabel(/What are you building/)).toHaveValue('My own place by the sea.');
  await expect(file).toContainText('--bg: #D7D3D0');
});

test('search finds a template by the kind of business', async ({ page }) => {
  await page.goto('/patterns');
  await expect(page.locator('.pattern-card').first()).toBeVisible();
  await page.keyboard.press('ControlOrMeta+k');
  const search = page.getByRole('dialog');
  await search.getByRole('textbox').or(search.getByRole('combobox')).first().fill('plumber');
  await expect(search.getByText('Plumber and home services').first()).toBeVisible();
});
