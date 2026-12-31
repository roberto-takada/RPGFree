// SPDX-License-Identifier: GPL-3.0-or-later
import { resolveLocale } from '../../../src/Client/core/i18n/locale';

describe('resolveLocale', () => {
  it('prefers the stored choice', () => {
    expect(resolveLocale('pt-BR', ['en-US'])).toBe('pt-BR');
  });

  it('uses the first supported browser language', () => {
    expect(resolveLocale(null, ['fr-FR', 'pt-PT', 'en'])).toBe('pt-BR');
  });

  it('falls back to English', () => {
    expect(resolveLocale('xx', ['fr'])).toBe('en-US');
  });
});
