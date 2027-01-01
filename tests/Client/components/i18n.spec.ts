// SPDX-License-Identifier: GPL-3.0-or-later
import messages from '../../../src/Client/app/i18n/messages.pt-BR.json';
import { appConfig } from '../../../src/Client/app/app.config';
import { Home } from '../../../src/Client/app/home/home';
import {
  clearTranslations,
  loadTranslations,
  RouterTestingHarness,
  TestBed,
} from '../../../src/Client/testing';

describe('PT-BR translations (RNF-15)', () => {
  beforeAll(() => loadTranslations(messages.translations));
  afterAll(() => clearTranslations());

  it('renders the home screen in Portuguese', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Bem-vindo ao RPGFree');
  });

  it('translates the route title', async () => {
    TestBed.configureTestingModule({ providers: appConfig.providers });
    await RouterTestingHarness.create('/');

    expect(document.title).toBe('Início - RPGFree');
  });
});
