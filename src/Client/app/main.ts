// SPDX-License-Identifier: GPL-3.0-or-later
import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';
import { loadTranslations } from '@angular/localize';
import { resolveLocale } from '../core/i18n/locale';
import { readStoredLocale } from './i18n/locale-storage';

async function main(): Promise<void> {
  const locale = resolveLocale(readStoredLocale(), navigator.languages);
  if (locale === 'pt-BR') {
    const messages = await import('./i18n/messages.pt-BR.json');
    loadTranslations(messages.default.translations);
    registerLocaleData(localePt, locale);
  }
  document.documentElement.lang = locale;

  // Imported only now, so that no $localize call runs before the translations are loaded.
  const { bootstrap } = await import('./bootstrap');
  await bootstrap(locale);
}

main().catch((error: unknown) => console.error(error));
