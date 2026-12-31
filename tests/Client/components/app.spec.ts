// SPDX-License-Identifier: GPL-3.0-or-later
import { RouterTestingHarness, TestBed } from '../../../src/Client/testing';
import { App } from '../../../src/Client/app/app';
import { appConfig } from '../../../src/Client/app/app.config';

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
  });
});
