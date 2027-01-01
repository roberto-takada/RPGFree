// SPDX-License-Identifier: GPL-3.0-or-later
import { RouterTestingHarness, TestBed } from '../../../src/Client/testing';
import { App, RELOAD_APP } from '../../../src/Client/app/app';
import { appConfig } from '../../../src/Client/app/app.config';
import { readStoredLocale } from '../../../src/Client/app/i18n/locale-storage';

describe('App shell', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: appConfig.providers }));

  it('has a single main landmark and a labelled language selector', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;

    expect(host.querySelectorAll('main')).toHaveLength(1);
    expect(host.querySelector('select')?.closest('label')?.textContent).toContain('Language');
  });

  it('moves focus to the content with the skip link', async () => {
    const fixture = TestBed.createComponent(App);
    document.body.append(fixture.nativeElement);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;

    host.querySelector<HTMLAnchorElement>('a[href="#main"]')?.click();

    expect(document.activeElement).toBe(host.querySelector('main'));
    host.remove();
  });

  it('shows the home screen with one heading', async () => {
    const harness = await RouterTestingHarness.create('/');
    const headings = harness.routeNativeElement?.querySelectorAll('h1');

    expect(headings).toHaveLength(1);
    expect(headings?.[0]?.textContent).toContain('Welcome to RPGFree');
    expect(document.title).toBe('Home - RPGFree');
  });
});

describe('language switch (RNF-15)', () => {
  const reload = vi.fn();

  beforeEach(() => {
    reload.mockClear();
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [...appConfig.providers, { provide: RELOAD_APP, useValue: reload }],
    });
  });
  afterEach(() => vi.restoreAllMocks());

  async function choose(value: string): Promise<void> {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const select = (fixture.nativeElement as HTMLElement).querySelector('select');
    if (!select) throw new Error('language selector not found');
    // An unknown value needs its own option, otherwise the DOM turns it into ''.
    if (![...select.options].some((option) => option.value === value)) {
      select.add(new Option(value, value));
    }
    select.value = value;
    select.dispatchEvent(new Event('change'));
  }

  it('stores a supported language and reloads', async () => {
    await choose('pt-BR');

    expect(readStoredLocale()).toBe('pt-BR');
    expect(reload).toHaveBeenCalledOnce();
  });

  it.each(['en-US', 'fr-FR'])('neither stores nor reloads for %s', async (value) => {
    await choose(value);

    expect(readStoredLocale()).toBeNull();
    expect(reload).not.toHaveBeenCalled();
  });

  it('still reloads when storage is unavailable', async () => {
    const fail = () => {
      throw new DOMException('denied', 'SecurityError');
    };
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(fail);
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(fail);

    await choose('pt-BR');

    expect(reload).toHaveBeenCalledOnce();
    expect(readStoredLocale()).toBeNull();
  });
});
