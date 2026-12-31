import { Component, computed, effect, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { Ui } from './ui';
import { Game } from './game';
import { Icon, Avatar, Banner } from './shared';
import { TPipe, tr } from './i18n';
import { Session, Sync } from './session';
import { SessionExpiry } from './kit';

interface Item { path: string; icon: string; key: string; show: boolean }
const BARE = ['/entrar', '/recuperar', '/primeiro-acesso', '/wizard', '/landing', '/falha-inicializacao'];
const TITLES: [string, string][] = [['/inicio', 'title.home'], ['/entrar', 'title.login'], ['/recuperar', 'rec.title'], ['/primeiro-acesso', 'first.title'], ['/wizard', 'title.wizard'], ['/falha-inicializacao', 'fail.title'],
  ['/mundos/editor', 'title.editor'], ['/campanhas/editar', 'title.editor'], ['/mundos', 'worlds.title'], ['/campanhas/permissoes', 'perm.title'], ['/campanhas/consulta', 'view.title'], ['/campanhas', 'camp.title'],
  ['/mesa', 'table.title'], ['/ficha', 'title.sheet'], ['/chat', 'title.chat'], ['/conta/aparencia', 'title.prefs'], ['/conta', 'acc.title'], ['/licencas', 'lic.title'], ['/ajuda', 'nav.help'], ['/admin', 'admin.title']];

@Component({
  selector: 'app-shell',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, Icon, Avatar, TPipe, Banner, SessionExpiry],
  host: { '(keydown.escape)': 'closeMore()' },
  template: `
    <app-session-expiry />
    @if (kind() === 'bare') {
      <div class="h-full overflow-auto"><router-outlet /></div>
    } @else if (kind() === 'session') {
      <div class="flex h-full flex-col">
        <header class="flex flex-wrap items-center gap-2 border-b border-line bg-surface px-3 py-2" role="banner" [attr.aria-label]="'session.bar' | t">
          <button class="btn" (click)="leave()"><app-icon name="logout" [size]="18" />{{ 'session.leave' | t }}</button>
          <div class="min-w-0 flex-1"><p class="label-caps">Sessão 12 · A Aurora de Valdoria</p>
            @if (ui.lay() !== 'phone') { <p class="truncate font-display text-lg font-semibold">A Taverna do Porto</p> }</div>
          <span class="chip" [class]="ui.offline() ? '!bg-warnbg !text-warn' : '!bg-surface2 !text-ok'">
            <app-icon [name]="ui.offline() ? 'warn' : 'check'" [size]="14" />{{ ui.offline() ? 'Reconectando' : 'Ao vivo' }}</span>
          <div class="flex -space-x-1">@for (p of game.people; track p.id) { <app-avatar [name]="p.nick" [c]="p.c" [size]="28" /> }</div>
          <span class="chip">{{ roleKey() | t }}</span>
        </header>
        @if (ui.offline()) { <div class="p-3 pb-0"><app-banner kind="warn">{{ offlineKey() | t: { n: ui.windowMin() } }}</app-banner></div> }
        <main id="main" class="min-h-0 flex-1 overflow-auto" tabindex="0"><router-outlet /></main>
      </div>
    } @else {
      <div class="flex h-full" [class]="topNav() || ui.lay() === 'phone' ? 'flex-col' : 'flex-row'">
        <a href="#main" (click)="skip($event)" class="sr-only-x focus:!static focus:!h-auto focus:!w-auto focus:bg-accent focus:text-onaccent focus:p-2">{{ 'nav.skip' | t }}</a>
        @if (ui.lay() === 'phone') {
          <header class="flex items-center justify-between border-b border-line bg-surface px-4 py-2">
            <span class="flex items-center gap-1.5 font-display text-lg font-semibold text-accent">@if (ui.concept() === '03') { <app-icon name="compass" [size]="20" /> }RPGFree</span>
            <app-avatar [name]="game.me().nick" [c]="game.me().c" />
          </header>
        } @else if (topNav()) {
          <nav class="flex h-[60px] shrink-0 items-center gap-1 border-b border-line bg-surface px-4" [attr.aria-label]="'nav.main' | t">
            <span class="mr-4 flex items-center gap-1.5 font-display text-lg font-semibold text-accent">@if (ui.concept() === '03') { <app-icon name="compass" [size]="20" /> }RPGFree</span>
            @for (i of items(); track i.path) {
              <a [routerLink]="i.path" ariaCurrentWhenActive="page" routerLinkActive="!border-accent !text-accent" class="flex h-[60px] items-center gap-2 border-b-[3px] border-transparent px-3 text-sm font-semibold text-mute hover:text-ink">
                <app-icon [name]="i.icon" [size]="18" />{{ i.key | t }}</a>
            }
            <span class="ml-auto flex items-center gap-2 text-sm"><span class="chip">{{ roleKey() | t }}</span><app-avatar [name]="game.me().nick" [c]="game.me().c" /></span>
          </nav>
        } @else {
          <nav class="flex w-[84px] shrink-0 flex-col items-center gap-1 border-r border-line bg-surface py-3" [attr.aria-label]="'nav.main' | t">
            <span class="mb-3 grid place-items-center gap-0.5 font-display text-sm font-semibold text-accent">@if (ui.concept() === '03') { <app-icon name="compass" [size]="24" /> }RPG<br/>Free</span>
            @for (i of items(); track i.path) {
              <a [routerLink]="i.path" ariaCurrentWhenActive="page" routerLinkActive="!bg-accentsoft !text-accent" class="flex min-h-[56px] w-[72px] flex-col items-center justify-center gap-1 rounded-ctl text-[11px] font-semibold text-mute hover:bg-surface2">
                <app-icon [name]="i.icon" [size]="22" />{{ i.key | t }}</a>
            }
            <span class="mt-auto"><app-avatar [name]="game.me().nick" [c]="game.me().c" /></span>
          </nav>
        }
        <div class="flex min-h-0 min-w-0 flex-1 flex-col">
          @if (ui.offline()) { <div class="p-3 pb-0"><app-banner kind="warn">{{ offlineKey() | t: { n: ui.windowMin() } }}</app-banner></div> }
          @else if (sync.review() && !onEditor()) { <div class="p-3 pb-0"><app-banner kind="warn">{{ 'sync.announce.review' | t }} <a class="underline" routerLink="/inicio" (click)="toDraft($event)">{{ 'review.title' | t }}</a></app-banner></div> }
          <main id="main" class="min-h-0 flex-1 overflow-auto p-4 md:p-6" tabindex="0">
            <div class="mx-auto" [class]="ui.lay() === 'desktop' ? 'max-w-[1500px]' : ''"><router-outlet /></div>
          </main>
          @if (ui.lay() === 'phone') {
            <nav class="relative grid border-t border-line bg-surface" [style.grid-template-columns]="'repeat(' + (phoneItems().length + (items().length > 4 ? 1 : 0)) + ',1fr)'" [attr.aria-label]="'nav.main' | t">
              @for (i of phoneItems(); track i.path) {
                <a [routerLink]="i.path" ariaCurrentWhenActive="page" routerLinkActive="!text-accent" class="flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-mute">
                  <app-icon [name]="i.icon" [size]="22" />{{ i.key | t }}</a>
              }
              @if (items().length > 4) {
                <button id="more-btn" class="flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-mute" (click)="toggleMore()" [attr.aria-expanded]="more()" aria-controls="more-menu">
                  <app-icon name="menu" [size]="22" />{{ 'nav.menu' | t }}</button>
              }
              @if (more()) {
                <div id="more-menu" class="card absolute bottom-[60px] right-2 z-10 grid gap-1 p-2 shadow-xl">
                  @for (i of rest(); track i.path) { <a [routerLink]="i.path" (click)="more.set(false)" class="flex min-h-[44px] items-center gap-2 rounded-ctl px-3 text-sm font-semibold hover:bg-surface2"><app-icon [name]="i.icon" />{{ i.key | t }}</a> }
                </div>
              }
            </nav>
          }
        </div>
      </div>
    }`,
})
export class Shell {
  ui = inject(Ui); game = inject(Game); private router = inject(Router);
  more = signal(false);
  sync = inject(Sync); private session = inject(Session);
  private path = computed(() => this.url().split('?')[0]);
  onEditor = computed(() => this.path().startsWith('/mundos/editor') || this.path().startsWith('/campanhas/editar'));
  offlineKey = computed(() => (this.onEditor() ? 'offline.editor' : 'offline.form'));
  /** Leva ao editor do documento que tem alterações a revisar. */
  toDraft(e: Event) {
    e.preventDefault();
    const id = this.sync.firstDoc();
    if (id) void this.router.navigate([this.ui.role() === 'mestre' ? '/mundos/editor' : '/campanhas/editar', id]);
  }
  toggleMore() { this.more.set(!this.more()); if (this.more()) setTimeout(() => document.querySelector<HTMLElement>('#more-menu a')?.focus()); }
  closeMore() { if (this.more()) { this.more.set(false); document.getElementById('more-btn')?.focus(); } }
  private url = signal(this.router.url);
  constructor() {
    let previous = '';
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe((e) => {
      this.url.set((e as NavigationEnd).urlAfterRedirects); this.more.set(false);
      // Troca de tela: o foco vai para o título (WCAG 2.4.3). Na primeira carga, não.
      if (previous && previous !== this.path()) setTimeout(() => { const h = document.querySelector<HTMLElement>('app-shell h1'); h?.setAttribute('tabindex', '-1'); h?.focus(); });
      previous = this.path();
    });
    effect(() => { const t = TITLES.find(([p]) => this.path().startsWith(p))?.[1] ?? 'title.other'; document.title = `${tr(t, this.ui.lang())} · RPGFree`; });
  }
  kind = computed(() => { const u = this.url().split('?')[0]; return BARE.includes(u) || u === '/' ? 'bare' : u === '/mesa' ? 'session' : 'app'; });
  topNav = computed(() => this.ui.nav() === 'top');
  roleKey = computed(() => (this.ui.isAdmin() && this.ui.role() === 'espectador' ? 'role.admin' : 'role.' + ({ mestre: 'master', jogador: 'player', espectador: 'spectator' })[this.ui.role()]));
  // Itens por papel (RN-128): quem não pode usar o item não sabe que ele existe.
  items = computed<Item[]>(() => {
    const r = this.ui.role();
    return ([
      { path: '/inicio', icon: 'home', key: 'nav.home', show: true },
      { path: '/mundos', icon: 'book', key: 'nav.worlds', show: r === 'mestre' },
      { path: '/campanhas', icon: 'flag', key: 'nav.campaigns', show: true },
      { path: '/mesa', icon: 'dice', key: 'nav.table', show: this.ui.sessionOpen() },
      { path: '/admin', icon: 'shield', key: 'nav.admin', show: this.ui.isAdmin() },
      { path: '/ajuda', icon: 'help', key: 'nav.help', show: true },
      { path: '/conta', icon: 'user', key: 'nav.account', show: true },
    ] as Item[]).filter((i) => i.show);
  });
  phoneItems = computed(() => (this.items().length > 4 ? this.items().slice(0, 3) : this.items()));
  rest = computed(() => (this.items().length > 4 ? this.items().slice(3) : []));
  skip(e: Event) { e.preventDefault(); document.getElementById('main')?.focus(); }
  leave() { this.router.navigateByUrl(this.ui.role() === 'mestre' ? '/campanhas/painel' : '/campanhas'); }
}
