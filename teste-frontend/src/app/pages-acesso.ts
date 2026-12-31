import { Component, ElementRef, computed, effect, inject, input, signal, viewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Ui, Role } from './ui';
import { Session } from './session';
import { Banner, Icon } from './shared';
import { LangSwitcher, NewPassword, RecoveryCode, passwordError } from './kit';
import { TPipe, tr } from './i18n';

@Component({
  selector: 'page-landing', imports: [RouterLink, Icon],
  template: `
    <div class="mx-auto flex min-h-full max-w-5xl flex-col px-5 py-8">
      <header class="flex items-center justify-between"><span class="font-display text-xl font-semibold text-accent">RPGFree</span>
        <a routerLink="/entrar" class="btn btn-primary">Entrar</a></header>
      <section class="my-auto grid items-center gap-8 py-10" [class]="ui.lay() === 'phone' ? '' : 'grid-cols-2'">
        <div><p class="label-caps">Servidor de Marina</p>
          <h1 class="mt-2 text-4xl font-semibold leading-tight md:text-5xl">As Crônicas de Valdoria</h1>
          <p class="mt-4 max-w-[60ch] text-lg text-mute">Um servidor privado de RPG de mesa para a nossa campanha de fantasia. Crie uma conta com o Mestre e entre para jogar.</p>
          <div class="mt-6 flex flex-wrap gap-3"><a routerLink="/entrar" class="btn btn-primary">Entrar na mesa</a><a routerLink="/recuperar" class="btn">Recuperar acesso</a></div></div>
        <div class="card p-5"><h2 class="text-xl font-semibold">Regras da casa</h2>
          <ul class="mt-3 grid gap-3 text-sm">
            <li class="flex gap-2"><app-icon name="check" class="text-ok" />Respeito acima de tudo: sem assédio, sem spoilers dos segredos do Mestre.</li>
            <li class="flex gap-2"><app-icon name="check" class="text-ok" />Sessões às quintas, 20h. Avise com antecedência se faltar.</li>
            <li class="flex gap-2"><app-icon name="check" class="text-ok" />Use um apelido, não o seu nome real.</li></ul>
          <p class="mt-4 text-xs text-mute">Esta página mostra só o nome, a apresentação e as regras escolhidos pelo Administrador. Não exibe mundos, campanhas nem contas (RN-129).</p></div>
      </section>
    </div>`,
})
export class Landing { ui = inject(Ui); }

const DELAYS = [0, 0, 0, 1, 2, 4, 8, 16, 32, 60];

@Component({
  selector: 'page-login', imports: [RouterLink, Banner, TPipe, Icon, LangSwitcher],
  template: `
    <div class="mx-auto grid min-h-full max-w-md content-center gap-5 px-5 py-8">
      <div class="text-center"><p class="font-display text-3xl font-semibold text-accent">RPGFree</p><p class="mt-1 text-mute">As Crônicas de Valdoria</p></div>
      <app-lang-switcher />
      <form class="card grid gap-4 p-5" novalidate (submit)="enter($event)">
        <h1 class="text-2xl font-semibold">{{ 'login.title' | t }}</h1>
        @if (session.expired()) { <app-banner kind="warn">{{ 'login.expired' | t }}</app-banner> }
        @if (ui.offline()) { <app-banner kind="danger">{{ 'login.unreachable' | t }}</app-banner> }
        <div #msg tabindex="-1" id="login-msg">@if (problem()) { <app-banner kind="danger">{{ problem() | t }}</app-banner> }</div>
        @if (wait() > 0) { <p class="text-sm font-semibold" aria-live="off">{{ (many() ? 'login.many' : 'login.wait') | t: { n: wait() } }}</p> }
        <label class="grid gap-1"><span class="text-sm font-semibold">{{ 'login.user' | t }}</span><input class="input" autocomplete="username" name="u" [value]="user()" (input)="user.set($any($event.target).value)" [attr.aria-invalid]="!!problem()" [attr.aria-describedby]="problem() ? 'login-msg' : null" /></label>
        <label class="grid gap-1"><span class="text-sm font-semibold">{{ 'login.pass' | t }}</span><input class="input" [type]="show() ? 'text' : 'password'" autocomplete="current-password" name="p" [value]="pass()" (input)="pass.set($any($event.target).value)" [attr.aria-invalid]="!!problem()" [attr.aria-describedby]="problem() ? 'login-msg' : null" /></label>
        <label class="flex min-h-[44px] items-center gap-2"><input type="checkbox" class="h-5 w-5" [checked]="show()" (change)="show.set($any($event.target).checked)" />{{ 'pw.show' | t }}</label>
        <label class="flex items-start gap-3"><input type="checkbox" class="mt-1 h-5 w-5" name="s" [checked]="ui.shared()" (change)="ui.shared.set($any($event.target).checked)" /><span><span class="font-semibold">{{ 'login.shared' | t }}</span><br /><span class="text-sm text-mute">{{ 'login.shared.hint' | t }}</span></span></label>
        <button class="btn btn-primary" type="submit" [attr.aria-disabled]="blocked()">{{ (sending() ? 'login.sending' : 'login.submit') | t }}</button>
        <a routerLink="/recuperar" class="text-center text-sm text-link underline">{{ 'login.forgot' | t }}</a>
      </form>
      <div class="card p-4 text-sm"><p class="label-caps mb-2">Atalhos de teste</p>
        <div class="flex flex-wrap gap-2">
          <button class="btn" (click)="enterAs('mestre')">Entrar como Mestre</button>
          <button class="btn" (click)="enterAs('jogador')">Entrar como Jogador</button>
          <button class="btn" (click)="enterAs('espectador')">Entrar como Espectador</button>
          <button class="btn" (click)="firstAccess()"><app-icon name="user" [size]="16" />Simular primeiro acesso</button></div></div>
    </div>`,
})
export class Login {
  ui = inject(Ui); session = inject(Session); private r = inject(Router);
  volta = input<string>();
  msg = viewChild.required<ElementRef<HTMLElement>>('msg');
  user = signal(''); pass = signal(''); show = signal(false); problem = signal(''); wait = signal(0); many = signal(false); sending = signal(false);
  blocked = computed(() => this.sending() || this.wait() > 0 || this.ui.offline());
  private fails: number[] = [];
  enter(e: Event) {
    e.preventDefault();
    if (this.blocked()) return;
    if (!this.user() || !this.pass()) { this.fail('login.required'); return; }
    this.sending.set(true);
    setTimeout(() => {
      this.sending.set(false);
      if (this.pass().length >= 8 && this.user() !== 'errado') { this.fails = []; this.go(); return; }
      const now = Date.now(); this.fails.push(now);
      this.many.set(this.fails.filter((t) => now - t < 60000).length > 10);
      this.fail('login.wrong');
      this.countdown(this.many() ? 60 : DELAYS[Math.min(this.fails.length, DELAYS.length - 1)]);
    }, 500);
  }
  private fail(k: string) { this.problem.set(k); setTimeout(() => this.msg().nativeElement.focus()); }
  private countdown(s: number) { this.wait.set(s); if (s > 0) setTimeout(() => this.countdown(s - 1), 1000); }
  private go() { this.session.start(); this.r.navigateByUrl(this.volta() || '/inicio'); }
  enterAs(role: Role) { this.ui.role.set(role); this.ui.configured.set(true); this.ui.mustChange.set(false); this.go(); }
  firstAccess() { this.ui.configured.set(true); this.ui.mustChange.set(true); this.session.start(); this.r.navigateByUrl('/primeiro-acesso'); }
}

@Component({
  selector: 'page-recuperar', imports: [RouterLink, Banner, TPipe, NewPassword, RecoveryCode],
  host: { '(window:beforeunload)': 'warn($event)' },
  template: `
    <div class="mx-auto grid min-h-full max-w-md content-center gap-5 px-5 py-8">
      @if (ui.offline()) { <app-banner kind="warn">{{ 'offline.form' | t }}</app-banner> }
      <div class="card grid gap-4 p-5">
        <h1 class="text-2xl font-semibold">{{ 'rec.title' | t }}</h1>
        @if (step() < 4) { <p class="label-caps">{{ 'rec.step' | t: { n: step() } }}</p> }
        @switch (step()) {
          @case (1) {
            <form class="grid gap-4" novalidate (submit)="check($event)">
              <p class="text-mute">{{ 'rec.intro' | t }}</p>
              @if (invalid()) { <app-banner kind="danger">{{ 'rec.invalid' | t }}</app-banner> }
              <label class="grid gap-1"><span class="text-sm font-semibold">{{ 'login.user' | t }}</span><input class="input" autocomplete="username" [value]="user()" (input)="user.set($any($event.target).value)" [attr.aria-invalid]="invalid()" /></label>
              <label class="grid gap-1"><span class="text-sm font-semibold">{{ 'rec.code' | t }}</span><input class="input font-mono" autocomplete="off" [value]="code()" (input)="code.set($any($event.target).value)" [attr.aria-invalid]="invalid()" /></label>
              <button class="btn btn-primary" type="submit" [disabled]="ui.offline()">{{ 'btn.continue' | t }}</button>
              <app-banner kind="info">{{ 'rec.lost' | t }}</app-banner></form> }
          @case (2) {
            <form class="grid gap-4" novalidate (submit)="setPassword($event)">
              <h2 class="text-lg font-semibold">{{ 'rec.s2' | t }}</h2>
              <app-new-password #np [user]="user()" [showErrors]="tried()" />
              <button class="btn btn-primary" type="submit" [disabled]="ui.offline()" (click)="valid.set(np.valid())">{{ 'btn.continue' | t }}</button></form> }
          @case (3) {
            <h2 class="text-lg font-semibold">{{ 'rec.s3' | t }}</h2>
            <app-recovery-code #rc [(confirmed)]="saved" />
            @if (tried() && !saved()) { <p class="text-sm font-semibold text-danger" role="alert">⚠ {{ 'code.required' | t }}</p> }
            <button class="btn btn-primary" type="button" (click)="finish()">{{ 'btn.finish' | t }}</button> }
          @default { <app-banner kind="ok">{{ 'rec.done' | t }}</app-banner> }
        }
        <a routerLink="/entrar" class="text-center text-sm text-link underline">{{ 'rec.back' | t }}</a>
      </div></div>`,
})
export class Recuperar {
  ui = inject(Ui);
  step = signal(1); user = signal(''); code = signal(''); invalid = signal(false); tried = signal(false); valid = signal(false); saved = signal(false);
  check(e: Event) { e.preventDefault(); const ok = !!this.user() && /^[A-Za-z2-7]{16,}$/.test(this.code().replace(/[\s-]/g, '')); this.invalid.set(!ok); if (ok) this.step.set(2); }
  setPassword(e: Event) { e.preventDefault(); this.tried.set(!this.valid()); if (this.valid()) this.step.set(3); }
  finish() { if (!this.saved()) { this.tried.set(true); return; } this.step.set(4); }
  canLeave() { return this.step() !== 3 || this.saved() || confirm(tr('code.leave', this.ui.lang())); }
  warn(e: Event) { if (this.step() === 3 && !this.saved()) e.preventDefault(); }
}

@Component({
  selector: 'page-primeiro', imports: [Banner, TPipe, NewPassword, RecoveryCode],
  host: { '(window:beforeunload)': 'warn($event)' },
  template: `
    <div class="mx-auto grid min-h-full max-w-lg content-center gap-5 px-5 py-8">
      @if (ui.offline()) { <app-banner kind="warn">{{ 'offline.form' | t }}</app-banner> }
      <div class="card grid gap-4 p-5">
        <h1 class="text-2xl font-semibold">{{ 'first.title' | t }}</h1>
        <p class="label-caps">{{ 'first.step' | t: { n: step() } }}</p>
        @if (step() === 1) {
          <form class="grid gap-4" novalidate (submit)="setPassword($event)">
            <p class="text-mute">{{ 'first.intro' | t }}</p>
            <app-new-password #np [showErrors]="tried()" />
            <button class="btn btn-primary" type="submit" [disabled]="ui.offline()" (click)="valid.set(np.valid())">{{ 'btn.continue' | t }}</button></form>
        } @else {
          <app-recovery-code [(confirmed)]="saved" />
          @if (tried() && !saved()) { <p class="text-sm font-semibold text-danger" role="alert">⚠ {{ 'code.required' | t }}</p> }
          <button class="btn btn-primary" type="button" (click)="finish()">{{ 'btn.finish' | t }}</button> }
        <button class="btn" type="button" (click)="session.logout()">{{ 'logout' | t }}</button>
      </div></div>`,
})
export class PrimeiroAcesso {
  ui = inject(Ui); session = inject(Session); private r = inject(Router);
  step = signal(1); tried = signal(false); valid = signal(false); saved = signal(false);
  setPassword(e: Event) { e.preventDefault(); this.tried.set(!this.valid()); if (this.valid()) this.step.set(2); }
  finish() { if (!this.saved()) { this.tried.set(true); return; } this.ui.mustChange.set(false); this.r.navigateByUrl('/inicio'); }
  canLeave() { return this.step() !== 2 || this.saved() || !this.ui.mustChange() || confirm(tr('code.leave', this.ui.lang())); }
  warn(e: Event) { if (this.step() === 2 && !this.saved()) e.preventDefault(); }
}

@Component({
  selector: 'page-wizard', imports: [Banner, Icon, TPipe, NewPassword, RecoveryCode, LangSwitcher],
  host: { '(window:beforeunload)': 'warn($event)' },
  template: `
    <div class="mx-auto max-w-2xl px-5 py-8">
      @if (ui.offline()) { <div class="mb-3"><app-banner kind="warn">{{ 'offline.form' | t }}</app-banner></div> }
      <p class="label-caps">{{ 'wiz.label' | t: { n: step() + 1 } }}</p>
      <ol class="my-3 flex gap-2" [attr.aria-label]="'wiz.progress' | t">@for (i of steps; track i) {
        <li class="h-2 flex-1 rounded-chip" [class]="i <= step() ? 'bg-accent' : 'bg-line'" [attr.aria-current]="i === step() ? 'step' : null"><span class="sr-only-x">{{ 'wiz.s' + i | t }}</span></li> }</ol>
      <form class="card grid gap-4 p-5" novalidate (submit)="next($event)">
        <h1 #title tabindex="-1" class="text-2xl font-semibold">{{ 'wiz.s' + step() | t }}</h1>
        @if (step() === 0) { <p class="text-mute">{{ 'wiz.lang' | t }}</p><app-lang-switcher /> }
        @if (step() === 1) {
          <p class="text-mute">{{ 'wiz.admin' | t }}</p>
          <label class="grid gap-1"><span class="text-sm font-semibold">{{ 'login.user' | t }}</span><input class="input" autocomplete="username" [value]="user()" (input)="user.set($any($event.target).value)" [attr.aria-invalid]="tried() && !user()" [attr.aria-describedby]="tried() && !user() ? 'w-user-err' : null" /></label>
          @if (tried() && !user()) { <p id="w-user-err" class="text-sm font-semibold text-danger">⚠ {{ 'wiz.user.required' | t }}</p> }
          <app-new-password [(value)]="pass" [(repeat)]="repeat" [user]="user()" [showErrors]="tried()" />
          <p class="text-sm text-mute">{{ 'wiz.back.note' | t }}</p> }
        @if (step() >= 2) { <div [class.hidden]="step() !== 2" class="grid gap-3"><app-recovery-code [(confirmed)]="saved" />
          @if (tried() && !saved()) { <p class="text-sm font-semibold text-danger" role="alert">⚠ {{ 'code.required' | t }}</p> }</div> }
        @if (step() === 3) {
          <fieldset class="grid gap-3"><legend class="mb-2 text-mute">{{ 'wiz.who' | t }}</legend>
            <label class="card flex cursor-pointer items-start gap-3 p-4"><input type="radio" name="m" class="mt-1 h-5 w-5" [checked]="mode() === 'local'" (change)="mode.set('local')" /><span><strong>{{ 'wiz.local' | t }}</strong><br /><span class="text-sm text-mute">{{ 'wiz.local.d' | t }}</span></span></label>
            <label class="card flex cursor-pointer items-start gap-3 p-4"><input type="radio" name="m" class="mt-1 h-5 w-5" [checked]="mode() === 'lan'" (change)="mode.set('lan')" /><span><strong>{{ 'wiz.lan' | t }}</strong><br /><span class="text-sm text-mute">{{ 'wiz.lan.d' | t }}</span></span></label></fieldset>
          @if (ui.portBusy()) { <app-banner kind="info">{{ 'wiz.port' | t }}</app-banner> }
          @if (mode() === 'lan') { <div class="flex flex-wrap items-center gap-3"><span class="break-all font-mono">{{ address() }}</span><button type="button" class="btn" (click)="copy()">{{ 'wiz.copy.address' | t }}</button>
            <span role="status" class="text-sm">@if (copied() === 'ok') { <span class="text-ok">✓ {{ 'copy.ok' | t }}</span> } @else if (copied() === 'fail') { <span class="text-danger">⚠ {{ 'copy.fail' | t }}</span> }</span></div> }
          <details class="rounded-ctl border border-line p-3"><summary class="min-h-[28px] cursor-pointer font-semibold">{{ 'wiz.internet' | t }}</summary><p class="mt-2 text-sm text-mute">{{ 'wiz.internet.d' | t }}</p></details> }
        @if (step() === 4) { <p class="text-mute">{{ 'wiz.done' | t }}</p>
          <ul class="grid gap-2">@for (k of ['step.world', 'step.invite', 'step.backup']; track k) { <li class="flex gap-2"><app-icon name="chev" class="text-accent" /><span><b>{{ k | t }}</b><br /><span class="text-sm text-mute">{{ k + '.d' | t }}</span></span></li> }</ul> }
        <div class="flex justify-between gap-3">
          <button type="button" class="btn" [disabled]="step() === 0" (click)="back()">{{ 'btn.back' | t }}</button>
          <button type="submit" class="btn btn-primary">{{ (step() < 4 ? 'btn.next' : 'wiz.open') | t }}</button>
        </div></form></div>`,
})
export class Wizard {
  ui = inject(Ui); private session = inject(Session); private r = inject(Router);
  steps = [0, 1, 2, 3, 4];
  title = viewChild.required<ElementRef<HTMLElement>>('title');
  step = signal(0); tried = signal(false); user = signal(''); pass = signal(''); repeat = signal(''); saved = signal(false); mode = signal<'local' | 'lan'>('local'); copied = signal<'' | 'ok' | 'fail'>('');
  address = computed(() => `http://192.168.0.12:${this.ui.portBusy() ? 5001 : 5000}`);
  private finished = false; private moved = false;
  constructor() { effect(() => { this.step(); if (this.moved) setTimeout(() => this.title().nativeElement.focus()); }); }
  private to(n: number) { this.moved = true; this.tried.set(false); this.step.set(n); }
  back() { this.to(this.step() - 1); }
  next(e: Event) {
    e.preventDefault();
    const s = this.step();
    if (s === 1 && (!this.user() || passwordError(this.pass(), this.user()) || this.pass() !== this.repeat())) { this.tried.set(true); return; }
    if (s === 2 && !this.saved()) { this.tried.set(true); return; }
    if (s < 4) { this.to(s + 1); return; }
    this.finished = true;
    this.ui.configured.set(true); this.ui.mustChange.set(false); this.ui.isAdmin.set(true); this.ui.role.set('mestre'); this.ui.dataState.set('empty');
    this.session.start();
    this.r.navigateByUrl('/inicio');
  }
  async copy() { try { await navigator.clipboard.writeText(this.address()); this.copied.set('ok'); } catch { this.copied.set('fail'); } }
  canLeave() { return this.finished || this.step() < 2 || confirm(tr('code.leave', this.ui.lang())); }
  warn(e: Event) { if (!this.finished && this.step() >= 2) e.preventDefault(); }
}

@Component({
  selector: 'page-falha', imports: [TPipe, Icon],
  template: `<div class="mx-auto grid min-h-full max-w-lg content-center px-5 py-8"><div class="card grid gap-3 p-5">
    <h1 class="flex items-center gap-2 text-2xl font-semibold text-danger"><app-icon name="warn" [size]="24" />{{ 'fail.title' | t }}</h1>
    <p>{{ 'fail.text' | t }}</p><p class="text-mute">{{ 'fail.next' | t }}</p></div></div>`,
})
export class FalhaInicializacao {}
