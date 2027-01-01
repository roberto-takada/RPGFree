// SPDX-FileCopyrightText: 2026 Contribuidores do RPGFree
// SPDX-License-Identifier: GPL-3.0-or-later

import { expect, test } from '../support/test.ts';
import { locales, texts } from '../support/texts.ts';

for (const locale of locales) {
  test.describe(locale, () => {
    test.use({ locale });

    test('the first Tab reaches a visible skip link that moves focus to the content', async ({
      page,
    }) => {
      await page.goto('/');
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      // A marker that disappears if following the link loads another document.
      await page.evaluate(() => Object.assign(window, { sameDocument: true }));
      const skip = page.getByRole('link', { name: texts[locale].skip });

      await page.keyboard.press('Tab');

      await expect(skip).toBeFocused();
      // Hidden from sight it is a 1px box; focused it has to be readable and on screen.
      await expect(skip).toBeInViewport({ ratio: 1 });
      const box = await skip.boundingBox();
      expect(box?.width).toBeGreaterThan(24);
      expect(box?.height).toBeGreaterThan(24);

      await page.keyboard.press('Enter');

      await expect(page.getByRole('main')).toBeFocused();
      await expect(page).toHaveURL('/');
      expect(await page.evaluate(() => 'sameDocument' in window)).toBe(true);
    });
  });
}
