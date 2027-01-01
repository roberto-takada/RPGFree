// SPDX-FileCopyrightText: 2026 Contribuidores do RPGFree
// SPDX-License-Identifier: GPL-3.0-or-later

// Written out on purpose: reading the translation files would let a wrong text pass.
export const texts = {
  'en-US': {
    title: 'Home - RPGFree',
    heading: 'Welcome to RPGFree',
    skip: 'Skip to content',
    language: 'Language',
  },
  'pt-BR': {
    title: 'Início - RPGFree',
    heading: 'Bem-vindo ao RPGFree',
    skip: 'Pular para o conteúdo',
    language: 'Idioma',
  },
} as const;

export type Locale = keyof typeof texts;
export const locales = Object.keys(texts) as Locale[];
