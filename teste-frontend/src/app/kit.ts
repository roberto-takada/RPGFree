import { ChangeDetectionStrategy, Component, ElementRef, computed, effect, inject, input, model, output, signal, viewChild } from '@angular/core';
import { Ui, ThemePref } from './ui';
import { Sync, Session, SyncState } from './session';
import { Banner, Icon } from './shared';
import { TPipe } from './i18n';

/** Diálogo nativo: foco preso, Esc e retorno do foco vêm do navegador. */
@Component({
  selector: 'app-dialog',
  template: `<dialog #d class="dlg" [attr.role]="alert() ? 'alertdialog' : null" aria-labelledby="dlg-title" (cancel)="$event.preventDefault(); closed.emit()">
    @if (open()) { <h2 id="dlg-title" class="mb-3 text-xl font-semibold">{{ heading() }}</h2><ng-content /> }</dialog>`,
})
export class Dialog {
  open = input(false); heading = input(''); alert = input(false); closed = output<void>();
  private d = viewChild.required<ElementRef<HTMLDialogElement>>('d');
  constructor() {
    effect(() => {
      const el = this.d().nativeElement;
      if (this.open() && !el.open) { el.showModal(); setTimeout(() => el.querySelector<HTMLElement>('[data-safe]')?.focus()); }
      else if (!this.open() && el.open) el.close();
    });
  }
}

const COMMON = ['12345678', '123456789', 'password', 'senha123', 'qwertyui', '11111111'];
export function passwordError(p: string, user: string): string {
  if (p.length < 8) return 'pw.short';
  if (p.length > 128) return 'pw.long';
  if (COMMON.includes(p.toLowerCase())) return 'pw.common';
  if (user && p.toLowerCase() === user.toLowerCase()) return 'pw.user';
  return '';
}

/** Nova senha e repetição, com a regra à vista antes de digitar (RN-83). */
@Component({
  selector: 'app-new-password', imports: [TPipe],
  template: `
    <div class="grid gap-3">
      <p id="pw-rule" class="text-sm text-mute">{{ 'pw.rule' | t }}</p>
      <label class="grid gap-1"><span class="text-sm font-semibold">{{ 'pw.new' | t }}</span>
        <input class="input" name="new" autocomplete="new-password" [type]="show() ? 'text' : 'password'" [value]="value()" (input)="value.set($any($event.target).value)"
          [attr.aria-invalid]="showErrors() && !!error()" [attr.aria-describedby]="showErrors() && error() ? 'pw-rule pw-err' : 'pw-rule'" /></label>
      @if (showErrors() && error()) { <p id="pw-err" class="text-sm font-semibold text-danger">⚠ {{ error() | t }}</p> }
      <label class="grid gap-1"><span class="text-sm font-semibold">{{ 'pw.repeat' | t }}</span>
        <input class="input" name="repeat" autocomplete="new-password" [type]="show() ? 'text' : 'password'" [value]="repeat()" (input)="repeat.set($any($event.target).value)"
          [attr.aria-invalid]="showErrors() && mismatch()" [attr.aria-describedby]="showErrors() && mismatch() ? 'pw-err2' : null" /></label>
      @if (showErrors() && mismatch()) { <p id="pw-err2" class="text-sm font-semibold text-danger">⚠ {{ 'pw.mismatch' | t }}</p> }
      <label class="flex min-h-[44px] items-center gap-2"><input type="checkbox" class="h-5 w-5" [checked]="show()" (change)="show.set($any($event.target).checked)" />{{ 'pw.show' | t }}</label>
    </div>`,
})
export class NewPassword {
  value = model(''); repeat = model(''); user = input(''); showErrors = input(false); show = signal(false);
  error = computed(() => passwordError(this.value(), this.user()));
  mismatch = computed(() => this.value() !== this.repeat());
  valid() { return !this.error() && !this.mismatch(); }
}

/** Código de recuperação: 26 caracteres base 32 (128 bits, ADR-008 6.1), exibido uma vez (RN-48). */
@Component({
  selector: 'app-recovery-code', imports: [Banner, Icon, TPipe],
  template: `
    <div class="grid gap-3">
      <div class="rounded-ctl border border-ctl bg-surface2 p-4"><p class="label-caps">{{ 'code.title' | t }}</p>
        <p class="my-2 font-mono text-lg font-medium tracking-wider">@for (g of groups; track $index) { <span class="mr-3 inline-block">{{ g }}</span> }</p>
        <button type="button" class="btn" (click)="copy()"><app-icon name="file" [size]="16" />{{ 'btn.copy' | t }}</button>
        <span class="ml-2 text-sm" role="status">@if (copied() === 'ok') { <span class="text-ok">✓ {{ 'copy.ok' | t }}</span> } @else if (copied() === 'fail') { <span class="text-danger">⚠ {{ 'copy.fail' | t }}</span> }</span></div>
      <app-banner kind="warn">{{ 'code.warn' | t }}</app-banner>
      <label class="flex min-h-[44px] items-center gap-3"><input type="checkbox" class="h-5 w-5" [checked]="confirmed()" (change)="confirmed.set($any($event.target).checked)" />{{ 'code.saved' | t }}</label>
    </div>`,
})
export class RecoveryCode {
  confirmed = model(false); copied = signal<'' | 'ok' | 'fail'>('');
  groups = (() => { const a = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'; const c = Array.from(crypto.getRandomValues(new Uint8Array(26)), (b) => a[b % 32]).join(''); return c.match(/.{1,4}/g)!; })();
  async copy() { try { await navigator.clipboard.writeText(this.groups.join('-')); this.copied.set('ok'); } catch { this.copied.set('fail'); } }
}

const LOOK: Record<SyncState, [string, string]> = {
  synced: ['check', 'text-ok'], saving: ['sync', 'text-mute'], local: ['warn', 'text-warn bg-warnbg'], offline: ['warn', 'text-warn bg-warnbg'],
  error: ['x', 'text-danger bg-surface2'], review: ['warn', 'text-warn bg-warnbg'],
};
/** Sempre visível; anúncios saem do serviço só quando o estado muda de verdade (WCAG 4.1.3). */
@Component({
  selector: 'app-sync-status', imports: [Icon, TPipe], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<p class="flex items-center gap-2 rounded-ctl px-2 py-1 text-sm font-semibold" [class]="look()[1]" data-testid="sync-status" [attr.data-state]="sync.state()">
    <app-icon [name]="look()[0]" [size]="16" />{{ 'sync.' + sync.state() | t }}</p>
    @if (sync.state() === 'error') { <button type="button" class="btn mt-1" (click)="sync.flush('sync.announce.synced')">{{ 'btn.retry' | t }}</button> }`,
})
export class SyncStatus { sync = inject(Sync); look = computed(() => LOOK[this.sync.state()]); }

/** Revisão acima da janela e edições rejeitadas (UC-36, RN-75, RN-76). */
@Component({
  selector: 'app-review-changes', imports: [TPipe, Banner], 
  template: `
    @if (sync.review()) {
      <section class="card mb-4 grid gap-3 p-4" aria-labelledby="rev-t"><h2 id="rev-t" class="font-semibold">{{ 'review.title' | t }}</h2>
        <p class="text-sm text-mute">{{ 'review.text' | t }}</p>
        @for (v of values(); track $index) { <blockquote class="whitespace-pre-wrap break-words rounded-ctl border border-line bg-surface2 p-3 text-sm">{{ v }}</blockquote> }
        <div class="flex flex-wrap gap-2"><button type="button" class="btn btn-primary" [disabled]="ui.offline()" (click)="sync.keep()">{{ 'review.keep' | t }}</button>
          <button type="button" class="btn" (click)="discard()">{{ 'review.discard' | t }}</button><button type="button" class="btn" (click)="copy(values().join('\\n\\n'))">{{ 'review.copy' | t }}</button>
          <span role="status" class="self-center text-sm text-ok">@if (copied()) { ✓ {{ 'copy.ok' | t }} }</span></div></section>
    }
    @if (sync.rejected(); as r) {
      <div class="mb-4 grid gap-2"><app-banner kind="danger">{{ 'sync.rejected' | t }}</app-banner>
        <blockquote class="whitespace-pre-wrap break-words rounded-ctl border border-line bg-surface2 p-3 text-sm">{{ r }}</blockquote>
        <div class="flex flex-wrap gap-2"><button type="button" class="btn" (click)="copy(r)">{{ 'review.copy' | t }}</button><button type="button" class="btn" (click)="sync.dismissRejected()">{{ 'btn.close' | t }}</button></div></div>
    }`,
})
export class ReviewChanges {
  sync = inject(Sync); ui = inject(Ui); copied = signal(false);
  values = this.sync.values;
  discard() { if (confirm(document.documentElement.lang === 'en' ? 'Discard your local changes? This cannot be undone.' : 'Descartar as alterações deste aparelho? Não dá para desfazer.')) this.sync.discard(); }
  async copy(t: string) { try { await navigator.clipboard.writeText(t); this.copied.set(true); } catch { this.copied.set(false); } }
}

@Component({
  selector: 'app-session-expiry', imports: [Dialog, TPipe],
  template: `<app-dialog [open]="s.remaining() !== null" [alert]="true" [heading]="'exp.title' | t" (closed)="s.extend()">
    <p>{{ 'exp.text' | t }}</p><p class="my-3 font-mono text-2xl font-semibold">{{ clock() }}</p>
    <div class="flex flex-wrap gap-2"><button type="button" data-safe class="btn btn-primary" (click)="s.extend()">{{ 'exp.stay' | t }}</button>
      <button type="button" class="btn" (click)="s.logout()">{{ 'logout' | t }}</button></div></app-dialog>`,
})
export class SessionExpiry {
  s = inject(Session);
  clock = computed(() => { const r = this.s.remaining() ?? 0; return `${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}`; });
}

@Component({
  selector: 'app-theme-switcher', imports: [TPipe],
  template: `<fieldset><legend class="text-sm font-semibold">{{ 'prefs.theme' | t }}</legend><div class="flex flex-wrap gap-x-4">
    @for (o of options; track o) { <label class="flex min-h-[44px] items-center gap-2"><input type="radio" name="theme-mvp" class="h-5 w-5" [checked]="ui.themePref() === o" (change)="ui.themePref.set(o)" />{{ 'theme.' + o | t }}</label> }</div></fieldset>`,
})
export class ThemeSwitcher { ui = inject(Ui); options: ThemePref[] = ['system', 'light', 'dark']; }

@Component({
  selector: 'app-lang-switcher', imports: [TPipe],
  template: `<fieldset><legend class="text-sm font-semibold">{{ 'lang' | t }}</legend><div class="flex flex-wrap gap-2">
    <button type="button" lang="pt-BR" class="btn" [class.btn-primary]="ui.lang() === 'pt'" [attr.aria-pressed]="ui.lang() === 'pt'" (click)="ui.lang.set('pt')">@if (ui.lang() === 'pt') { ✓ }Português</button>
    <button type="button" lang="en" class="btn" [class.btn-primary]="ui.lang() === 'en'" [attr.aria-pressed]="ui.lang() === 'en'" (click)="ui.lang.set('en')">@if (ui.lang() === 'en') { ✓ }English</button></div></fieldset>`,
})
export class LangSwitcher { ui = inject(Ui); }

/** Carregando, falha e vazio de uma região de dados. */
@Component({
  selector: 'app-data-state', imports: [Icon, TPipe],
  template: `
    @switch (ui.dataState()) {
      @case ('loading') { <div class="card grid place-items-center gap-2 p-8" role="status" aria-busy="true"><app-icon name="sync" [size]="28" class="text-mute" /><p>{{ 'data.loading' | t }}</p></div> }
      @case ('error') { <div class="card grid gap-2 p-6" role="alert"><h2 class="text-lg font-semibold text-danger">⚠ {{ 'data.error' | t }}</h2><p class="text-mute">{{ 'data.error.text' | t }}</p>
        <button type="button" class="btn w-fit" (click)="ui.dataState.set('normal')">{{ 'btn.retry' | t }}</button></div> }
      @case ('empty') { <div class="card grid place-items-center gap-2 p-8 text-center"><h2 class="text-lg font-semibold">{{ 'empty.title' | t }}</h2><p class="max-w-[50ch] text-mute">{{ emptyKey() | t }}</p>
        @if (action()) { <button type="button" class="btn btn-primary" (click)="ui.dataState.set('normal')">{{ action() | t }}</button> }</div> }
      @default { <ng-content /> }
    }`,
})
export class DataState { ui = inject(Ui); emptyKey = input('empty.generic'); action = input(''); }
