// SPDX-License-Identifier: GPL-3.0-or-later
import messages from '../../../src/Client/app/i18n/messages.pt-BR.json';
import { Home } from '../../../src/Client/app/home/home';
import { clearTranslations, loadTranslations, TestBed } from '../../../src/Client/testing';

describe('PT-BR translations (RNF-15)', () => {
  beforeAll(() => loadTranslations(messages.translations));
  afterAll(() => clearTranslations());

  it('renders the home screen in Portuguese', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Bem-vindo ao RPGFree');
  });
});
