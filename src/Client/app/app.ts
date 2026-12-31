// SPDX-License-Identifier: GPL-3.0-or-later
import { Component, ElementRef, inject, LOCALE_ID, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { isLocale, Locale } from '../core/i18n/locale';
import { storeLocale } from './i18n/locale-storage';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
})
export class App {
  protected readonly locale = inject(LOCALE_ID);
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
  protected applyLocale(locale: Locale): void {
    storeLocale(locale);
    location.reload();
  }
}
