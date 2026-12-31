// SPDX-License-Identifier: GPL-3.0-or-later
import { Locale } from '../../core/i18n/locale';

const KEY = 'rpgfree.locale';

/** Storage can be unavailable (privacy modes); the browser language then applies. */
export function readStoredLocale(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function storeLocale(locale: Locale): void {
  try {
    localStorage.setItem(KEY, locale);
  } catch {
    // The choice just does not persist.
  }
}
