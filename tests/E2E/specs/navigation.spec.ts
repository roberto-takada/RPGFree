// SPDX-FileCopyrightText: 2026 Contribuidores do RPGFree
// SPDX-License-Identifier: GPL-3.0-or-later

import { expect, test } from '../support/test.ts';
import { texts } from '../support/texts.ts';

const en = texts['en-US'];

test('opens the home page from the single executable', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(en.title);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(en.heading);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en-US');
  await page.evaluate(() => document.fonts.ready);
});

for (const path of ['/campaigns', '/a/deep/link?x=1#y', '/mundos/%C3%A1gua%20%F0%9F%90%89']) {
  test(`deep link ${path} loads the application`, async ({ page }) => {
    const response = await page.goto(path);

    expect(response?.status()).toBe(200);
    // There are no other pages yet: unknown client routes end on the home page.
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(en.heading);
    await expect(page).toHaveURL((url) => url.pathname === '/');
  });
}

// The deep link fallback must not swallow server routes or missing files.
for (const path of ['/api', '/api/worlds', '/openapi/v1.json', '/missing.js']) {
  test(`${path} answers 404 instead of the application`, async ({ request }) => {
    const response = await request.get(path);

    expect(response.status()).toBe(404);
    expect(await response.text()).not.toContain('<app-root');
  });
}
