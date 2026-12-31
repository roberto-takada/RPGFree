// SPDX-License-Identifier: GPL-3.0-or-later
import { LOCALE_ID } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { Locale } from '../core/i18n/locale';
import { App } from './app';
import { appConfig } from './app.config';

export function bootstrap(locale: Locale) {
  return bootstrapApplication(App, {
    providers: [...appConfig.providers, { provide: LOCALE_ID, useValue: locale }],
  });
}
