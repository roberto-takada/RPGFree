import { Component, input, computed, inject, ChangeDetectionStrategy } from '@angular/core';
import { Ui } from './ui';
import { TPipe } from './i18n';

const ICONS: Record<string, string> = {
  home: 'M3 11l9-8 9 8M5 10v10h14V10',
  book: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M9 7h6',
  flag: 'M5 21V4M5 4h12l-2 4 2 4H5',
  dice: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 8h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
  help: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7M12 17h.01',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
  eyeoff: 'M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.2A9.8 9.8 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.6 3.9M6.5 6.6A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a9.7 9.7 0 0 0 4-.9',
  eye: 'M2.5 12C3.5 9 7 5 12 5s8.5 4 9.5 7c-1 3-4.5 7-9.5 7s-8.5-4-9.5-7zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  lock: 'M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3',
  check: 'M5 12l5 5L20 7',
  warn: 'M12 3l10 18H2zM12 10v5M12 18h.01',
  info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v6M12 7.5h.01',
  x: 'M6 6l12 12M18 6L6 18',
  send: 'M4 12l16-8-6 17-3-7z',
  plus: 'M12 5v14M5 12h14',
  map: 'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14',
  users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 3.5a4 4 0 0 1 0 7M22 21a7 7 0 0 0-4-6.3',
  sync: 'M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5',
  logout: 'M9 4H5v16h4M16 8l4 4-4 4M20 12H9',
  menu: 'M4 6h16M4 12h16M4 18h16',
  palette: 'M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2-.6-1.2.2-2.5 1.5-2.5H17a4 4 0 0 0 4-4c0-5-4-9.5-9-9.5zM7.5 11h.01M10 7.5h.01M14.5 7.5h.01',
  file: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h6M9 17h6',
  tree: 'M12 3v6M12 9H6v4M12 9h6v4M6 13v4M18 13v4',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  formula: 'M5 4h14M5 20h14M8 4l7 8-7 8',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5',
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
  chev: 'M9 6l6 6-6 6',
  bell: 'M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8zM10 21h4',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  chat: 'M4 5h16v11H9l-5 4z',
  compass: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15.5 8.5l-2 5-5 2 2-5z',
};
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path [attr.d]="d()" /></svg>`,
  host: { class: 'inline-flex shrink-0', '[style.line-height]': '0' },
})
export class Icon { name = input.required<string>(); size = input(20); d = computed(() => ICONS[this.name()] ?? ''); }

@Component({
  selector: 'app-banner', imports: [Icon], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div [attr.role]="kind() === 'danger' ? 'alert' : 'status'" class="flex items-start gap-3 rounded-ctl border px-4 py-3"
    [class]="cls()">
    <app-icon [name]="icon()" class="mt-0.5" /><div class="text-sm text-ink"><ng-content /></div></div>`,
})
export class Banner {
  kind = input<'warn' | 'danger' | 'info' | 'ok'>('info');
  icon = computed(() => ({ warn: 'warn', danger: 'warn', info: 'info', ok: 'check' })[this.kind()]);
  cls = computed(() => ({
    warn: 'bg-warnbg border-warn text-warn', danger: 'bg-surface2 border-danger text-danger',
    info: 'bg-infobg border-info text-info', ok: 'bg-surface2 border-ok text-ok' })[this.kind()]);
}

/** Texto do mestre: mesmo ícone, rótulo e posição nos dois conceitos (RN-130). */
@Component({
  selector: 'app-master-field', imports: [Icon, TPipe], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<section class="texto-mestre rounded-card p-4" [attr.aria-label]="label() | t">
    <h3 class="texto-mestre-titulo mb-2 flex items-center gap-2 text-sm font-semibold text-master"><app-icon name="eyeoff" [size]="18" />{{ label() | t }}</h3>
    <div class="text-ink"><ng-content /></div></section>`,
})
export class MasterField { label = input('master.label'); }

@Component({
  selector: 'app-avatar', changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="inline-flex items-center justify-center font-semibold text-xs"
    [style.background]="'rgb(var(--p' + c() + '))'" [style.color]="'rgb(var(--on-p' + c() + '))'" [style.width.px]="size()" [style.height.px]="size()"
     [class]="ui.concept() === '02' ? 'rounded-[4px]' : ui.concept() === '03' ? 'rounded-[50%_50%_50%_3px]' : 'rounded-full'" [attr.title]="name()">{{ name().charAt(0) }}</span>`,
})
export class Avatar { name = input.required<string>(); c = input(1); size = input(28); ui = inject(Ui); }

@Component({
  selector: 'app-page-header', imports: [], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<header class="mb-5 flex flex-wrap items-end justify-between gap-3">
    <div><p class="label-caps">{{ kicker() }}</p><h1 class="text-2xl font-semibold md:text-3xl">{{ title() }}</h1>
    @if (sub()) { <p class="mt-1 max-w-[75ch] text-mute">{{ sub() }}</p> }</div>
    <div class="flex flex-wrap items-center gap-2"><ng-content /></div></header>`,
})
export class PageHeader { title = input.required<string>(); kicker = input(''); sub = input(''); }
