// SPDX-License-Identifier: GPL-3.0-or-later
import { Routes } from '@angular/router';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', component: Home, title: () => $localize`:@@home.pageTitle:Home - RPGFree` },
  { path: '**', redirectTo: '' },
];
