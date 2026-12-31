// SPDX-License-Identifier: GPL-3.0-or-later
// Specs live in tests/Client/, outside this workspace, where Node resolution cannot see
// node_modules. They import the Angular testing APIs through this module.
export { TestBed } from '@angular/core/testing';
export { RouterTestingHarness } from '@angular/router/testing';
export { clearTranslations, loadTranslations } from '@angular/localize';
