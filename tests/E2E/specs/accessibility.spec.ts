// SPDX-FileCopyrightText: 2026 Contribuidores do RPGFree
// SPDX-License-Identifier: GPL-3.0-or-later

import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { expect, test } from '../support/test.ts';
import { locales, texts } from '../support/texts.ts';

const WCAG_A_AA = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

async function expectNoViolations(page: Page): Promise<void> {
  const results = await new AxeBuilder({ page }).withTags(WCAG_A_AA).analyze();

  const violations = results.violations.map((violation) => ({
    rule: violation.id,
    targets: violation.nodes.map((node) => node.target.join(' ')),
  }));
  expect(violations).toEqual([]);
  // Guards against a scan that silently checked nothing.
  expect(results.passes.map((pass) => pass.id)).toContain('color-contrast');
}

/** Average brightness of the page background, to prove the theme under test is really applied. */
async function backgroundBrightness(page: Page): Promise<number> {
  const color = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const channels = color.match(/\d+(\.\d+)?/g)!.slice(0, 3);
  return channels.reduce((sum, channel) => sum + Number(channel), 0) / 3;
}

for (const colorScheme of ['light', 'dark'] as const) {
  for (const locale of locales) {
    test.describe(`${colorScheme} theme, ${locale}`, () => {
      test.use({ colorScheme, locale });

      test('the home page has no WCAG A or AA violations', async ({ page }) => {
        await page.goto('/');
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(texts[locale].heading);
        const brightness = await backgroundBrightness(page);
        if (colorScheme === 'dark') expect(brightness).toBeLessThan(128);
        else expect(brightness).toBeGreaterThan(128);

        await expectNoViolations(page);

        // The skip link only has colors of its own while focused.
        await page.keyboard.press('Tab');
        await expect(page.getByRole('link', { name: texts[locale].skip })).toBeFocused();
        await expectNoViolations(page);
      });
    });
  }
}

// WCAG 1.4.10 (reflow): 320 CSS pixels wide without horizontal scrolling.
for (const locale of locales) {
  test.describe(`320px wide, ${locale}`, () => {
    test.use({ viewport: { width: 320, height: 640 }, locale });

    test('needs no horizontal scrolling', async ({ page }) => {
      await page.goto('/');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(texts[locale].heading);
      await page.evaluate(() => document.fonts.ready);

      // Also catches content that is clipped instead of scrolled.
      for (const element of [
        page.getByRole('banner'),
        page.getByRole('combobox'),
        page.getByRole('heading', { level: 1 }),
        page.getByRole('main').getByRole('paragraph'),
      ]) {
        await expect(element).toBeInViewport({ ratio: 1 });
      }
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBe(0);
    });
  });
}
