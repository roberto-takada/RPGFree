// SPDX-License-Identifier: GPL-3.0-or-later
import { Component, ElementRef, inject, InjectionToken, LOCALE_ID, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { isLocale, Locale } from '../core/i18n/locale';
import { storeLocale } from './i18n/locale-storage';

/** `location.reload` cannot be replaced in tests, so it is injected. */
export const RELOAD_APP = new InjectionToken<() => void>('RELOAD_APP', {
  factory: () => () => location.reload(),
});

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
})
export class App {
  protected readonly locale = inject(LOCALE_ID);
  private readonly reload = inject(RELOAD_APP);
  private readonly main = viewChild.required<ElementRef<HTMLElement>>('main');

  protected skipToContent(event: Event): void {
    // With <base href="/">, following "#main" would navigate to the root URL.
    event.preventDefault();
    this.main().nativeElement.focus();
  }

  protected changeLocale(value: string): void {
    if (!isLocale(value) || value === this.locale) return;
    this.applyLocale(value);
  }

  /** Translations are applied at startup, so switching reloads the application. */
  private applyLocale(locale: Locale): void {
    storeLocale(locale);
    this.reload();
  }
}
