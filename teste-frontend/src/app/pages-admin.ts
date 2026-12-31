import { Component, computed, inject, input, linkedSignal, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Ui } from './ui';
import { Banner, Icon, PageHeader } from './shared';
import { DataState, Dialog } from './kit';
import { TPipe } from './i18n';

type Tab = 'param' | 'rede' | 'contas' | 'seg';
interface Account { user: string; nick: string; state: 'active' | 'pending' | 'disabled'; last: string; sessions: string[] }
type Modal = { kind: 'new' | 'edit' | 'reset' | 'temp' | 'sessions' | 'disable'; user: string } | null;

@Component({
  selector: 'page-admin', imports: [PageHeader, Banner, Icon, TPipe, Dialog, DataState],
  template: `
    <app-page-header [title]="'admin.title' | t" [kicker]="'adm.role' | t" />
    <div role="tablist" [attr.aria-label]="'admin.title' | t" class="mb-4 flex flex-wrap gap-1 border-b border-line">
      @for (k of tabs; track k) { <button role="tab" [id]="'tab-' + k" aria-controls="admin-panel" [tabindex]="tab() === k ? 0 : -1" class="min-h-[44px] border-b-[3px] px-4 font-semibold" [class]="tab() === k ? 'border-accent text-accent' : 'border-transparent text-mute'" [attr.aria-selected]="tab() === k" (click)="open(k)" (keydown)="arrows($event)">{{ 'adm.tab.' + k | t }}</button> }</div>
    <div role="tabpanel" id="admin-panel" [attr.aria-labelledby]="'tab-' + tab()">
    @switch (tab()) {
      @case ('param') {
        <form class="card grid max-w-3xl gap-4 p-5" novalidate (submit)="save($event)"><h2 class="text-lg font-semibold">{{ 'adm.params' | t }}</h2>
          <label class="grid gap-1"><span class="font-semibold">{{ 'adm.window' | t: { n: win() } }}</span><input type="range" min="5" max="10" [value]="win()" (input)="win.set(+$any($event.target).value); done.set(false)" class="h-11" /><span class="text-sm text-mute">{{ 'adm.window.hint' | t }}</span></label>
          <label class="grid gap-1"><span class="font-semibold">{{ 'adm.timeout' | t }}</span><input class="input w-32" type="number" min="5" max="480" [value]="timeout()" (input)="timeout.set($any($event.target).value); done.set(false)" [attr.aria-invalid]="!inRange(timeout(), 5, 480)" aria-describedby="h-timeout" />
            <span id="h-timeout" class="text-sm" [class]="inRange(timeout(), 5, 480) ? 'text-mute' : 'font-semibold text-danger'">{{ (inRange(timeout(), 5, 480) ? 'adm.timeout.hint' : 'adm.range') | t: { a: 5, b: 480 } }}</span></label>
          <label class="grid gap-1"><span class="font-semibold">{{ 'adm.retention' | t }}</span><input class="input w-32" type="number" min="7" max="365" [value]="keep()" (input)="keep.set($any($event.target).value); done.set(false)" [attr.aria-invalid]="!inRange(keep(), 7, 365)" aria-describedby="h-keep" />
            <span id="h-keep" class="text-sm" [class]="inRange(keep(), 7, 365) ? 'text-mute' : 'font-semibold text-danger'">{{ (inRange(keep(), 7, 365) ? 'adm.retention.hint' : 'adm.range') | t: { a: 7, b: 365 } }}</span></label>
          <button class="btn btn-primary w-fit" type="submit" [disabled]="ui.offline()">{{ 'adm.save' | t }}</button>
          <p role="status" class="text-sm text-ok">@if (done()) { ✓ {{ 'adm.saved' | t }} }</p></form> }
      @case ('rede') {
        <div class="grid max-w-3xl gap-4">
          <app-banner kind="danger">{{ 'adm.nohttps' | t }}</app-banner>
          <section class="card grid gap-3 p-5"><h2 class="text-lg font-semibold">{{ 'adm.access' | t }}</h2>
            <p class="text-mute">{{ 'adm.mode' | t }} · <span class="break-all font-mono">http://192.168.0.12:5000</span></p>
            <button type="button" class="btn w-fit" (click)="copy('http://192.168.0.12:5000')">{{ 'wiz.copy.address' | t }}</button><p role="status" class="text-sm text-ok">@if (copied()) { ✓ {{ 'copy.ok' | t }} }</p>
            <label class="flex min-h-[44px] items-center gap-3"><input type="checkbox" class="h-5 w-5" [disabled]="ui.offline()" />{{ 'adm.expose' | t }}</label></section>
          <section class="card grid gap-3 p-5"><h2 class="text-lg font-semibold">{{ 'adm.guide' | t }}</h2>
            <details class="rounded-ctl border border-line p-3"><summary class="cursor-pointer font-semibold">{{ 'adm.guide.a' | t }}</summary><p class="mt-2 text-sm text-mute">{{ 'adm.guide.a.d' | t }}</p></details>
            <details class="rounded-ctl border border-line p-3"><summary class="cursor-pointer font-semibold">{{ 'adm.guide.b' | t }}</summary><p class="mt-2 text-sm text-mute">{{ 'adm.guide.b.d' | t }}</p></details></section></div> }
      @case ('contas') {
        <app-data-state emptyKey="empty.accounts" action="adm.new">
          <section tabindex="0" [attr.aria-label]="'adm.accounts' | t" class="card overflow-x-auto p-5"><div class="mb-3 flex items-center justify-between gap-3"><h2 class="text-lg font-semibold">{{ 'adm.accounts' | t }}</h2><button class="btn btn-primary" [disabled]="ui.offline()" (click)="show('new', '')"><app-icon name="plus" [size]="18" />{{ 'adm.new' | t }}</button></div>
            <table class="w-full min-w-[640px] text-sm"><caption class="sr-only-x">{{ 'adm.accounts' | t }}</caption><thead><tr class="label-caps text-left"><th scope="col" class="py-2">{{ 'adm.col.user' | t }}</th><th scope="col">{{ 'adm.col.state' | t }}</th><th scope="col">{{ 'adm.col.last' | t }}</th><th scope="col">{{ 'adm.col.actions' | t }}</th></tr></thead>
              <tbody>@for (u of users(); track u.user) { <tr class="border-t border-line"><th class="py-2 text-left font-semibold" scope="row">{{ u.user }}<br /><span class="font-normal text-mute">{{ u.nick }}</span></th><td>@if (u.state === 'pending') { <span class="chip !bg-warnbg !text-warn">{{ 'adm.pending' | t }}</span> } @else { {{ 'adm.' + u.state | t }} }</td><td class="text-mute">{{ u.last || ('adm.never' | t) }}</td>
                <td class="py-2"><div class="flex flex-wrap gap-1">@for (a of actions; track a) { <button class="btn" [disabled]="ui.offline()" [attr.aria-label]="(label(a, u) | t) + ': ' + u.user" (click)="show(a, u.user)">{{ label(a, u) | t }}</button> }</div></td></tr> }</tbody></table></section></app-data-state> }
      @case ('seg') {
        <app-data-state emptyKey="empty.logs">
          <section class="card grid gap-3 p-5"><h2 class="text-lg font-semibold">{{ 'adm.logs' | t: { n: ui.logRetention() } }}</h2>
            <div class="flex flex-wrap gap-3"><label class="grid gap-1"><span class="text-sm font-semibold">{{ 'adm.filter.user' | t }}</span><input class="input" [value]="fUser()" (input)="fUser.set($any($event.target).value); page.set(0)" /></label>
              <label class="grid gap-1"><span class="text-sm font-semibold">{{ 'adm.filter.result' | t }}</span><select class="input" (change)="fRes.set($any($event.target).value); page.set(0)"><option value="">{{ 'adm.all' | t }}</option><option value="ok">{{ 'adm.ok' | t }}</option><option value="fail">{{ 'adm.fail' | t }}</option></select></label></div>
            <div tabindex="0" [attr.aria-label]="'adm.logs' | t: { n: ui.logRetention() }" class="overflow-x-auto"><table class="w-full min-w-[520px] text-sm"><caption class="sr-only-x">{{ 'adm.logs' | t: { n: ui.logRetention() } }}</caption><thead><tr class="label-caps text-left"><th scope="col" class="py-2">{{ 'adm.when' | t }}</th><th scope="col">{{ 'adm.col.user' | t }}</th><th scope="col">IP</th><th scope="col">{{ 'adm.filter.result' | t }}</th></tr></thead>
              <tbody>@for (l of rows(); track l[0]) { <tr class="border-t border-line"><td class="py-2">{{ l[0] }}</td><td>{{ l[1] }}</td><td class="font-mono">{{ l[2] }}</td><td><span class="inline-flex items-center gap-1" [class]="l[3] === 'ok' ? 'text-ok' : 'text-danger'"><app-icon [name]="l[3] === 'ok' ? 'check' : 'x'" [size]="14" />{{ 'adm.' + l[3] | t }}</span></td></tr> }
              @empty { <tr><td colspan="4" class="p-6 text-center text-mute">{{ 'empty.logs' | t }}</td></tr> }</tbody></table></div>
            <div class="flex items-center gap-3"><button class="btn" [disabled]="page() === 0" (click)="page.set(page() - 1)">{{ 'adm.prev' | t }}</button><span role="status">{{ 'adm.page' | t: { a: page() + 1, b: pages() } }}</span><button class="btn" [disabled]="page() + 1 >= pages()" (click)="page.set(page() + 1)">{{ 'adm.next' | t }}</button></div></section></app-data-state> }
    }</div>

    <app-dialog [open]="!!modal()" [heading]="heading() | t: { n: modal()?.user ?? '' }" (closed)="modal.set(null)">
      @switch (modal()?.kind) {
        @case ('new') { <form class="grid gap-3" novalidate (submit)="create($event)">
          <label class="grid gap-1"><span class="text-sm font-semibold">{{ 'adm.col.user' | t }}</span><input data-safe class="input" autocomplete="off" [value]="name()" (input)="name.set($any($event.target).value)" [attr.aria-invalid]="bad()" [attr.aria-describedby]="bad() ? 'new-err' : null" /></label>
          @if (bad()) { <p id="new-err" class="text-sm font-semibold text-danger">⚠ {{ 'adm.user.taken' | t }}</p> }
          <div class="flex gap-2"><button class="btn btn-primary" type="submit">{{ 'adm.create' | t }}</button><button class="btn" type="button" (click)="modal.set(null)">{{ 'btn.cancel' | t }}</button></div></form> }
        @case ('edit') { <form class="grid gap-3" (submit)="rename($event)">
          <label class="grid gap-1"><span class="text-sm font-semibold">{{ 'acc.nick' | t }}</span><input data-safe class="input" [value]="name()" (input)="name.set($any($event.target).value)" /></label>
          <div class="flex gap-2"><button class="btn btn-primary" type="submit" [disabled]="!name()">{{ 'btn.save' | t }}</button><button class="btn" type="button" (click)="modal.set(null)">{{ 'btn.cancel' | t }}</button></div></form> }
        @case ('reset') { <p>{{ 'adm.reset.confirm' | t: { n: modal()!.user } }}</p><div class="mt-3 flex gap-2"><button data-safe class="btn" (click)="modal.set(null)">{{ 'btn.cancel' | t }}</button><button class="btn btn-danger" (click)="reset()">{{ 'adm.reset' | t }}</button></div> }
        @case ('disable') { <p>{{ 'adm.disable.confirm' | t: { n: modal()!.user } }}</p><div class="mt-3 flex gap-2"><button data-safe class="btn" (click)="modal.set(null)">{{ 'btn.cancel' | t }}</button><button class="btn btn-danger" (click)="toggle(modal()!.user)">{{ 'adm.disable' | t }}</button></div> }
        @case ('temp') { <p class="my-2 break-all font-mono text-xl">{{ temp() }}</p><app-banner kind="warn">{{ 'adm.temp.warn' | t }}</app-banner><button data-safe class="btn mt-3" (click)="modal.set(null)">{{ 'btn.close' | t }}</button> }
        @case ('sessions') { <ul class="grid gap-2">@for (s of current()?.sessions ?? []; track s) { <li class="flex items-center justify-between gap-2 rounded-ctl border border-line p-3"><span>{{ s | t }}</span><button class="btn" [attr.aria-label]="'acc.end.label' | t: { n: (s | t) }" (click)="end(s)">{{ 'acc.end' | t }}</button></li> } @empty { <li class="text-mute">{{ 'adm.nosessions' | t }}</li> }</ul>
          <button data-safe class="btn mt-3" (click)="modal.set(null)">{{ 'btn.close' | t }}</button> }
      }
    </app-dialog>`,
})
export class Admin {
  ui = inject(Ui); private router = inject(Router);
  tabs: Tab[] = ['param', 'rede', 'contas', 'seg'];
  aba = input<string>();
  tab = computed<Tab>(() => (this.tabs.includes(this.aba() as Tab) ? (this.aba() as Tab) : 'param'));
  open(k: Tab) { void this.router.navigate([], { queryParams: { aba: k } }); }
  arrows(e: KeyboardEvent) {
    const i = this.tabs.indexOf(this.tab()); const n = this.tabs.length;
    const to = ({ ArrowRight: (i + 1) % n, ArrowLeft: (i + n - 1) % n, Home: 0, End: n - 1 } as Record<string, number>)[e.key];
    if (to === undefined) return;
    e.preventDefault(); this.open(this.tabs[to]); document.getElementById('tab-' + this.tabs[to])?.focus();
  }
  // Parâmetros
  win = linkedSignal(() => this.ui.windowMin()); timeout = linkedSignal(() => String(this.ui.adminTimeout())); keep = linkedSignal(() => String(this.ui.logRetention())); done = signal(false);
  inRange(v: string, a: number, b: number) { const n = Number(v); return Number.isInteger(n) && n >= a && n <= b; }
  save(e: Event) {
    e.preventDefault();
    if (!this.inRange(this.timeout(), 5, 480) || !this.inRange(this.keep(), 7, 365)) return;
    this.ui.windowMin.set(this.win()); this.ui.adminTimeout.set(+this.timeout()); this.ui.logRetention.set(+this.keep()); this.done.set(true);
  }
  copied = signal(false);
  async copy(t: string) { try { await navigator.clipboard.writeText(t); this.copied.set(true); } catch { this.copied.set(false); } }
  // Contas
  users = signal<Account[]>([
    { user: 'marina', nick: 'Marina', state: 'active', last: '27/12/2026 19:02', sessions: ['acc.this', 'acc.tablet'] },
    { user: 'caio', nick: 'Caio', state: 'active', last: '26/12/2026 21:15', sessions: ['acc.phone'] },
    { user: 'duda', nick: 'Duda', state: 'pending', last: '', sessions: [] },
    { user: 'helena', nick: 'Helena', state: 'active', last: '24/12/2026 18:00', sessions: ['acc.tablet'] },
    { user: 'lucia', nick: 'Dona Lúcia', state: 'active', last: '20/12/2026 20:30', sessions: [] },
  ]);
  actions: ('edit' | 'reset' | 'sessions' | 'disable')[] = ['edit', 'reset', 'sessions', 'disable'];
  label(a: string, u: Account) { return 'adm.' + (a === 'disable' && u.state === 'disabled' ? 'enable' : a); }
  modal = signal<Modal>(null); name = signal(''); bad = signal(false); temp = signal('');
  current = computed(() => this.users().find((u) => u.user === this.modal()?.user));
  heading = computed(() => ({ new: 'adm.new', edit: 'adm.edit', reset: 'adm.reset', temp: 'adm.temp', sessions: 'adm.sessions', disable: 'adm.disable' })[this.modal()?.kind ?? 'new']);
  show(kind: NonNullable<Modal>['kind'], user: string) {
    if (kind === 'disable' && this.users().find((u) => u.user === user)?.state === 'disabled') { this.toggle(user); return; }
    this.bad.set(false); this.name.set(kind === 'edit' ? (this.users().find((u) => u.user === user)?.nick ?? '') : '');
    this.modal.set({ kind, user });
  }
  private patch(user: string, p: Partial<Account>) { this.users.update((l) => l.map((u) => (u.user === user ? { ...u, ...p } : u))); }
  private password(user: string) { this.temp.set('Provisoria-' + crypto.getRandomValues(new Uint32Array(1))[0].toString(36)); this.modal.set({ kind: 'temp', user }); }
  create(e: Event) {
    e.preventDefault(); const user = this.name().trim();
    if (!user || this.users().some((u) => u.user === user)) { this.bad.set(true); return; }
    this.users.update((l) => [...l, { user, nick: user, state: 'pending', last: '', sessions: [] }]); this.password(user);
  }
  rename(e: Event) { e.preventDefault(); if (this.name()) this.patch(this.modal()!.user, { nick: this.name() }); this.modal.set(null); }
  reset() { const user = this.modal()!.user; this.patch(user, { state: 'pending', sessions: [] }); this.password(user); }
  toggle(user: string) { const off = this.users().find((u) => u.user === user)?.state === 'disabled'; this.patch(user, off ? { state: 'active' } : { state: 'disabled', sessions: [] }); this.modal.set(null); }
  end(s: string) { this.patch(this.modal()!.user, { sessions: this.current()!.sessions.filter((x) => x !== s) }); }
  // Registros
  logs: string[][] = Array.from({ length: 12 }, (_, i) => [`${String(27 - Math.floor(i / 3)).padStart(2, '0')}/12/2026 ${19 - (i % 3)}:${String(50 - i * 3).padStart(2, '0')}`, ['marina', 'caio', 'helena', 'desconhecido'][i % 4], i % 4 === 3 ? '203.0.113.9' : `192.168.0.${20 + (i % 4)}`, i % 4 === 3 || i === 5 ? 'fail' : 'ok']);
  fUser = signal(''); fRes = signal(''); page = signal(0);
  private filtered = computed(() => this.logs.filter((l) => l[1].includes(this.fUser().toLowerCase()) && (!this.fRes() || l[3] === this.fRes())));
  pages = computed(() => Math.max(1, Math.ceil(this.filtered().length / 5)));
  rows = computed(() => this.filtered().slice(this.page() * 5, this.page() * 5 + 5));
}
