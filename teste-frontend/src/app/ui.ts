import { Injectable, computed, effect, signal } from '@angular/core';
import { chan, contrast, deltaE, mix, onColor, tuneForContrast } from './color';
import TOK from './tokens.json';

export type Concept = '01' | '02' | '03';
export type ThemePref = 'light' | 'dark' | 'system';
export type NavPref = 'auto' | 'side' | 'top';
export type Role = 'mestre' | 'jogador' | 'espectador';
export type Device = 'auto' | 'phone' | 'tablet' | 'desktop';
export type Lay = 'phone' | 'tablet' | 'desktop';
export interface Accent { dark: string; light: string; name: string; adjusted: boolean }

function load<T>(k: string, d: T): T {
  try { const v = localStorage.getItem('rpgfree.' + k); return v ? (JSON.parse(v) as T) : d; } catch { return d; }
}
@Injectable({ providedIn: 'root' })
export class Ui {
  concept = signal<Concept>(load('concept', '01'));
  themePref = signal<ThemePref>(load('theme', 'system'));
  navPref = signal<NavPref>(load('nav', 'auto'));
  lang = signal<'pt' | 'en'>(load('lang', 'pt'));
  role = signal<Role>(load('role', 'mestre'));
  isAdmin = signal<boolean>(load('admin', false));
  device = signal<Device>(load('device', 'auto'));
  accent = signal<Accent | null>(load('accent', null));
  reduced = signal<boolean>(load('reduced', false));
  helpOn = signal<boolean>(load('help', true));
  offline = signal(typeof navigator !== 'undefined' && !navigator.onLine);
  configured = signal<boolean>(load('configured', true));
  mustChange = signal<boolean>(load('mustChange', false));
  shared = signal<boolean>(load('shared', false));
  windowMin = signal<number>(load('windowMin', 10));
  adminTimeout = signal<number>(load('adminTimeout', 30));
  logRetention = signal<number>(load('logRetention', 90));
  dataState = signal<'normal' | 'loading' | 'error' | 'empty'>('normal');
  sessionOpen = signal(true);
  saveFail = signal(false);
  portBusy = signal(false);
  devOpen = signal(true);
  frameW = signal(1194);
  loggedIn = signal<boolean>(load('logged', true));

  private sysDark = signal(typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches);
  theme = computed<'light' | 'dark'>(() => (this.themePref() === 'system' ? (this.sysDark() ? 'dark' : 'light') : (this.themePref() as 'light' | 'dark')));
  nav = computed<'side' | 'top'>(() => (this.navPref() === 'auto' ? (this.concept() === '02' ? 'top' : 'side') : (this.navPref() as 'side' | 'top')));
  lay = computed<Lay>(() => (this.frameW() < 768 ? 'phone' : this.frameW() < 1200 ? 'tablet' : 'desktop'));
  palette = computed(() => (TOK as Record<string, Record<string, string>>)[this.concept() + '-' + this.theme()]);

  constructor() {
    if (typeof matchMedia !== 'undefined') matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => this.sysDark.set(e.matches));
    effect(() => {
      const r = document.documentElement;
      r.dataset['concept'] = this.concept(); r.dataset['theme'] = this.theme(); r.dataset['nav'] = this.nav();
      r.dataset['reducedMotion'] = String(this.reduced()); r.lang = this.lang() === 'pt' ? 'pt-BR' : 'en';
      const a = this.accent(); const p = this.palette();
      for (const k of ['--ac', '--on-ac', '--ac-soft']) r.style.removeProperty(k);
      if (a) {
        const hex = this.theme() === 'dark' ? a.dark : a.light;
        r.dataset['userColors'] = 'true';
        r.style.setProperty('--ac', chan(hex));
        r.style.setProperty('--on-ac', chan(onColor(hex)));
        r.style.setProperty('--ac-soft', chan(mix(this.pal(p, 'sf'), hex, this.theme() === 'dark' ? 0.22 : 0.16)));
      } else delete r.dataset['userColors'];
    });
    if (typeof addEventListener !== 'undefined') { addEventListener('offline', () => this.offline.set(true)); addEventListener('online', () => this.offline.set(false)); }
    for (const [k, s] of Object.entries({ concept: this.concept, theme: this.themePref, nav: this.navPref, lang: this.lang, role: this.role, admin: this.isAdmin, device: this.device, accent: this.accent, reduced: this.reduced, help: this.helpOn, logged: this.loggedIn, configured: this.configured, mustChange: this.mustChange, shared: this.shared, windowMin: this.windowMin, adminTimeout: this.adminTimeout, logRetention: this.logRetention }))
      effect(() => localStorage.setItem('rpgfree.' + k, JSON.stringify((s as () => unknown)())));
  }
  private pal(p: Record<string, string>, k: string) { return p[k]; }

  /** Gera as duas variações (escuro e claro) de uma cor de destaque que passam em 4,5:1 contra bg e sf. */
  deriveAccent(hex: string, name: string): Accent {
    const d = TOK as Record<string, Record<string, string>>;
    const c = this.concept();
    const dk = tuneForContrast(hex, [d[c + '-dark']['bg'], d[c + '-dark']['sf'], d[c + '-dark']['sf2']], 4.5, 'light');
    const lt = tuneForContrast(hex, [d[c + '-light']['bg'], d[c + '-light']['sf'], d[c + '-light']['sf2']], 4.5, 'dark');
    return { dark: dk.hex, light: lt.hex, name, adjusted: dk.changed || lt.changed };
  }
  /** Papéis reservados que ficaram parecidos com a cor escolhida (ΔE baixo). */
  reservedConflicts(hex: string): string[] {
    const p = this.palette(); const out: string[] = [];
    for (const [k, label] of [['gm', 'Mestre'], ['dg', 'perigo'], ['ok', 'sucesso'], ['wn', 'atenção'], ['ln', 'vínculo']])
      if (deltaE(hex, p[k]) < 30) out.push(label);
    return out;
  }
  contrastOf(a: string, b: string) { return contrast(a, b); }
}
