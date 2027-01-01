// SPDX-License-Identifier: GPL-3.0-or-later
import { clearTranslations } from '../../../src/Client/testing';

describe('application startup', () => {
  afterAll(() => {
    clearTranslations();
    localStorage.clear();
    document.body.replaceChildren();
  });

  it('applies the stored language before rendering the application (RNF-15)', async () => {
    localStorage.setItem('rpgfree.locale', 'pt-BR');
    document.body.innerHTML = '<app-root></app-root>';

    await import('../../../src/Client/app/main');

    // main() is not exported or awaited, so wait for its effects.
    await vi.waitFor(() => expect(document.body.textContent).toContain('Bem-vindo ao RPGFree'));
    expect(document.documentElement.lang).toBe('pt-BR');
  });
});
