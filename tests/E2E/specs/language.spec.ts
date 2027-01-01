// SPDX-FileCopyrightText: 2026 Contribuidores do RPGFree
// SPDX-License-Identifier: GPL-3.0-or-later

import type { Page } from '@playwright/test';
import { expect, test } from '../support/test.ts';
import { Locale, texts } from '../support/texts.ts';

async function expectLanguage(page: Page, locale: Locale): Promise<void> {
  const text = texts[locale];
  await expect(page.locator('html')).toHaveAttribute('lang', locale);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(text.heading);
  await expect(page).toHaveTitle(text.title);
  await expect(page.getByRole('combobox', { name: text.language })).toHaveValue(locale);
  await expect(page.getByRole('link', { name: text.skip })).toHaveCount(1);
}

test('switches between English and Portuguese and keeps the choice after reload', async ({
  page,
}) => {
  await page.goto('/');
  await expectLanguage(page, 'en-US');

  await page.getByRole('combobox', { name: texts['en-US'].language }).selectOption('pt-BR');
  await expectLanguage(page, 'pt-BR');
  await page.reload();
  await expectLanguage(page, 'pt-BR');

  // Back again: the stored choice must win over the browser language.
  await page.getByRole('combobox', { name: texts['pt-BR'].language }).selectOption('en-US');
  await expectLanguage(page, 'en-US');
  await page.reload();
  await expectLanguage(page, 'en-US');
});

test.describe('with a Portuguese browser', () => {
  test.use({ locale: 'pt-BR' });

  test('starts in Portuguese', async ({ page }) => {
    await page.goto('/');

    await expectLanguage(page, 'pt-BR');
  });

  test('ignores a stored value that is not a supported language', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('rpgfree.locale', 'xx-<script>'));

    await page.goto('/');

    await expectLanguage(page, 'pt-BR');
  });
});

test('still works when the browser blocks storage', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get: () => {
        throw new DOMException('blocked', 'SecurityError');
      },
    });
  });

  await page.goto('/');

  await expectLanguage(page, 'en-US');
});
