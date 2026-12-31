import { Component, ElementRef, computed, effect, inject, input, signal, untracked, viewChild, output } from '@angular/core';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { Sync } from './session';
import { DataState, ReviewChanges, SyncStatus } from './kit';
import { Router, RouterLink } from '@angular/router';
import { Ui } from './ui';
import { Game, Entity } from './game';
import { Avatar, Banner, Icon, MasterField, PageHeader } from './shared';
import { TPipe, tr } from './i18n';

@Component({
  selector: 'page-mundos', imports: [RouterLink, PageHeader, Icon, TPipe, DataState],
  template: `
    <app-page-header [title]="'worlds.title' | t" kicker="Parte A · Criador de mundos" sub="Seus mundos são só seus até você publicar uma campanha.">
      <button class="btn btn-primary"><app-icon name="plus" [size]="18" />Novo mundo</button></app-page-header>
    <app-data-state emptyKey="empty.worlds" action="step.world">
    <div class="grid gap-4" [class]="ui.lay() === 'phone' ? '' : ui.lay() === 'tablet' ? 'grid-cols-2' : 'grid-cols-3'">
      @for (w of worlds; track w.n) {
        <article class="card p-5"><div class="mb-3 flex h-24 items-end rounded-ctl bg-accentsoft p-3"><span class="font-display text-2xl font-semibold text-accent">{{ w.n }}</span></div>
          <p class="text-mute">{{ w.d }}</p>
          <div class="mt-3 flex flex-wrap gap-2 text-sm"><span class="chip">{{ w.e }} entidades</span><span class="chip">{{ w.c }} campanhas</span></div>
          <div class="mt-4 flex gap-2"><a routerLink="/mundos/entidades" class="btn btn-primary">{{ 'btn.open' | t }}</a><a routerLink="/campanhas/painel" class="btn">Publicar</a></div></article> }
      <button class="card grid min-h-[200px] place-items-center border-dashed p-5 text-mute hover:bg-surface2"><span class="grid place-items-center gap-2"><app-icon name="plus" [size]="28" />Criar mundo</span></button>
    </div></app-data-state>`,
})
export class Mundos { ui = inject(Ui); worlds = [{ n: 'Valdoria', d: 'Reino costeiro de intrigas e dragões adormecidos.', e: 48, c: 1 }, { n: 'Ilhas de Cobre', d: 'Arquipélago de piratas e magia rúnica.', e: 17, c: 0 }, { n: 'Cidade Submersa', d: 'Rascunho de uma campanha de horror.', e: 6, c: 0 }]; }

@Component({
  selector: 'page-entidades', imports: [RouterLink, PageHeader, Icon],
  template: `
    <app-page-header title="Valdoria" kicker="Mundo · Navegador de entidades" sub="Pastas, tags e busca. Os vínculos usam o nome curto: tipo:nomecurto.">
      <button class="btn btn-primary"><app-icon name="plus" [size]="18" />Nova entidade</button></app-page-header>
    <div class="grid gap-4" [class]="ui.lay() === 'phone' ? '' : 'grid-cols-[240px_1fr]'">
      <aside class="card h-fit p-4"><label class="relative block"><span class="sr-only-x">Buscar</span><app-icon name="search" class="absolute left-3 top-3.5 text-mute" /><input class="input !pl-10" placeholder="Buscar entidades" [value]="q()" (input)="q.set($any($event.target).value)" /></label>
        <p class="label-caps mb-1 mt-4">Tipos</p>
        <div class="flex flex-wrap gap-2">@for (t of tipos; track t) { <button class="chip" [class.!bg-accent]="f() === t" [class.!text-onaccent]="f() === t" [attr.aria-pressed]="f() === t" (click)="f.set(f() === t ? '' : t)">{{ t }}</button> }</div>
        <p class="label-caps mb-1 mt-4">Pastas</p><ul class="grid gap-1 text-sm"><li>📁 Nobreza</li><li>📁 Locais</li><li>📁 Bestiário</li></ul></aside>
      <section class="card overflow-hidden"><ul>
        @for (e of list(); track e.id) {
          <li class="border-b border-line last:border-0"><a [routerLink]="['/mundos/editor', e.id]" class="flex min-h-[56px] items-center gap-3 px-4 py-2 hover:bg-surface2">
            <span class="chip">{{ e.tipo }}</span><span class="min-w-0 flex-1"><span class="block font-semibold">{{ e.nome }}</span><span class="vinculo !no-underline !border-0 text-xs">{{ e.tipo }}:{{ e.curto }}</span></span>
            @if (ui.lay() !== 'phone') { <span class="text-sm text-mute">{{ e.tags.join(', ') }}</span> }<app-icon name="chev" class="text-mute" /></a></li> }
        @empty { <li class="p-8 text-center text-mute">Nenhuma entidade encontrada.</li> }</ul></section>
    </div>`,
})
export class Entidades {
  ui = inject(Ui); game = inject(Game); q = signal(''); f = signal(''); tipos = ['personagem', 'local', 'item', 'criatura'];
  list = computed(() => this.game.entities.filter((e) => (!this.f() || e.tipo === this.f()) && (e.nome + e.curto).toLowerCase().includes(this.q().toLowerCase())));
}

/** Campo de texto rico da PoC: barra de formatação, rascunho local e conteúdo que não é recriado enquanto se digita. */
@Component({
  selector: 'app-rich-text', imports: [TPipe],
  template: `
    @if (sync.draft(field(), docId()) !== undefined && !sync.review() && !typed()) {
      <div class="mb-2 flex flex-wrap items-center gap-2 rounded-ctl border border-warn bg-warnbg px-3 py-2 text-sm"><span class="text-ink">{{ 'draft.found' | t }}</span>
        <button type="button" class="btn" (click)="restore()">{{ 'draft.restore' | t }}</button><button type="button" class="btn" (click)="drop()">{{ 'draft.drop' | t }}</button></div> }
    <div role="toolbar" [attr.aria-label]="('ed.toolbar' | t) + ': ' + label()" class="mb-2 flex flex-wrap gap-1" (keydown)="arrows($event)">
      @for (c of commands; track c[0]; let i = $index) { <button type="button" class="btn !px-3" [tabindex]="focused() === i ? 0 : -1" [attr.aria-pressed]="active()[c[0]] ?? false" (focus)="focused.set(i)" (mousedown)="$event.preventDefault()" (click)="run(c[0])">{{ c[1] | t }}</button> }</div>
    <div #box class="min-h-[120px] break-words rounded-ctl border border-ctl bg-field p-4 leading-relaxed text-ink [&_h3]:text-lg [&_h3]:font-semibold [&_ul]:list-disc [&_ul]:pl-6" [class.campo-mestre]="field() === 'gm'"
      contenteditable="true" role="textbox" aria-multiline="true" [attr.aria-label]="label()" (input)="changed()" (keyup)="refresh()" (mouseup)="refresh()" (click)="click($event)" (keydown.enter)="enter($event)"></div>`,
})
export class RichText {
  sync = inject(Sync); private ui = inject(Ui);
  field = input.required<'content' | 'gm'>(); docId = input.required<string>(); label = input.required<string>();
  segments = input<{ t: 'text' | 'link'; v: string; ref?: string }[]>([]);
  locked = input<(ref?: string) => boolean>(() => false);
  follow = output<string>();
  box = viewChild.required<ElementRef<HTMLElement>>('box');
  typed = signal(false); focused = signal(0); active = signal<Record<string, boolean>>({});
  private reload = signal(0); private shown = '';
  commands = [['bold', 'ed.bold'], ['italic', 'ed.italic'], ['formatBlock', 'ed.heading'], ['insertUnorderedList', 'ed.list']];
  constructor() {
    // O conteúdo editável é montado à mão: o Angular não pode gerenciar nós que o usuário apaga ou reescreve.
    effect(() => {
      const key = `${this.field()}|${this.docId()}|${this.reload()}`; const el = this.box().nativeElement; this.ui.lang();
      untracked(() => {
        if (key !== this.shown) { this.shown = key; this.typed.set(false); this.render(el); }
        this.describe(el);
      });
    });
  }
  private render(el: HTMLElement) {
    const saved = this.sync.saved(this.field(), this.docId());
    if (saved !== undefined) { el.replaceChildren(document.createTextNode(saved)); el.style.whiteSpace = 'pre-wrap'; return; }
    el.style.whiteSpace = '';
    el.replaceChildren(...this.segments().map((s) => {
      if (s.t === 'text') return document.createTextNode(s.v);
      const a = document.createElement('span');
      a.className = 'vinculo'; a.textContent = s.v; a.tabIndex = 0; a.contentEditable = 'false';
      a.setAttribute('role', 'link'); a.dataset['ref'] = s.ref!;
      return a;
    }));
  }
  /** Nome acessível dos vínculos e marca de "não liberado", em texto e cadeado. */
  private describe(el: HTMLElement) {
    for (const a of el.querySelectorAll<HTMLElement>('[data-ref]')) {
      const locked = this.locked()(a.dataset['ref']); const open = tr('ed.open', this.ui.lang(), { n: a.textContent ?? '' });
      a.setAttribute('aria-label', locked ? `${open}, ${tr('ed.unreleased', this.ui.lang())}` : open);
      a.title = locked ? tr('ed.unreleased', this.ui.lang()) : a.dataset['ref']!;
      a.classList.toggle('vinculo-fechado', locked);
    }
  }
  private ref(e: Event) { return (e.target as HTMLElement).closest<HTMLElement>('[data-ref]')?.dataset['ref']; }
  /** Dentro do editor, o clique simples posiciona o cursor. Abre com Ctrl ou Cmd + clique, ou Enter no vínculo. */
  click(e: MouseEvent) { const ref = this.ref(e); if (ref && (e.ctrlKey || e.metaKey)) this.follow.emit(ref); }
  enter(e: Event) { const ref = this.ref(e); if (ref) { e.preventDefault(); this.follow.emit(ref); } }
  changed() { this.typed.set(true); this.sync.edit(this.field(), this.docId(), this.box().nativeElement.innerText.trim()); }
  restore() { const v = this.sync.draft(this.field(), this.docId()) ?? ''; const el = this.box().nativeElement; el.style.whiteSpace = 'pre-wrap'; el.replaceChildren(document.createTextNode(v)); this.typed.set(true); this.sync.edit(this.field(), this.docId(), v); }
  drop() { this.sync.discardOne(this.field(), this.docId()); this.reload.update((n) => n + 1); }
  run(cmd: string) { this.box().nativeElement.focus(); document.execCommand(cmd, false, cmd === 'formatBlock' ? 'h3' : undefined); this.refresh(); this.changed(); }
  refresh() { this.active.set(Object.fromEntries(this.commands.map(([c]) => [c, c === 'formatBlock' ? document.queryCommandValue(c) === 'h3' : document.queryCommandState(c)]))); }
  arrows(e: KeyboardEvent) {
    const n = this.commands.length; const i = this.focused();
    const to = ({ ArrowRight: (i + 1) % n, ArrowLeft: (i + n - 1) % n, Home: 0, End: n - 1 } as Record<string, number>)[e.key];
    if (to === undefined) return;
    e.preventDefault(); (e.currentTarget as HTMLElement).querySelectorAll('button')[to].focus();
  }
}

/** Presença por documento, com nomes em texto; entradas são anunciadas uma vez. */
@Component({
  selector: 'app-presence', imports: [Avatar, TPipe],
  template: `<div class="flex flex-wrap items-center gap-2 text-sm"><span class="text-mute">{{ 'ed.editing' | t }}</span>
    <ul class="flex flex-wrap gap-2">@for (p of editors(); track p.id) { <li class="flex items-center gap-1"><app-avatar aria-hidden="true" [name]="p.nick" [c]="p.c" [size]="24" />{{ p.nick }}</li> }</ul></div>`,
})
export class Presence {
  game = inject(Game); private ui = inject(Ui); private live = inject(LiveAnnouncer);
  joined = signal(false);
  editors = computed(() => [this.game.me(), ...(this.joined() ? [this.game.people[2]] : [])]);
  private t = setTimeout(() => { if (this.ui.offline()) return; this.joined.set(true); void this.live.announce(tr('ed.joined', this.ui.lang(), { n: 'Duda' })); }, 4000);
  ngOnDestroy() { clearTimeout(this.t); }
}

@Component({
  selector: 'page-editor', imports: [RouterLink, Icon, MasterField, Banner, TPipe, SyncStatus, ReviewChanges, RichText, Presence],
  template: `
    @if (ent(); as e) {
      <div class="mb-3 flex flex-wrap items-center gap-2 text-sm text-mute"><a routerLink="/mundos/entidades" class="underline">Valdoria</a><app-icon name="chev" [size]="14" />{{ e.tipo }}</div>
      <app-review-changes />
      <header class="mb-4 flex flex-wrap items-center gap-3">
        <div class="min-w-0 flex-1"><h1 class="sr-only-x">{{ e.nome }}</h1><label class="label-caps" for="nome">{{ 'ed.fullname' | t }}</label>
          <input id="nome" class="input mt-1 font-display !text-2xl font-semibold" [value]="sync.saved('name', e.id) ?? e.nome" (input)="sync.edit('name', e.id, $any($event.target).value)" /></div>
        <div><span class="label-caps">{{ 'ed.save' | t }}</span><app-sync-status class="mt-1 block" /></div>
        <app-presence class="w-full" />
      </header>
      <div class="grid gap-4" [class]="ui.lay() === 'desktop' ? 'grid-cols-[1fr_320px]' : ''">
        <div class="grid gap-4">
          <div class="grid gap-3" [class]="ui.lay() === 'phone' ? '' : 'grid-cols-3'">
            <label class="grid gap-1"><span class="text-sm font-semibold">{{ 'ed.short' | t }}</span><input class="input font-mono" [value]="e.curto" /></label>
            <label class="grid gap-1"><span class="text-sm font-semibold">{{ 'ed.type' | t }}</span><select class="input" [value]="e.tipo"><option>personagem</option><option>local</option><option>item</option><option>criatura</option></select></label>
            <div class="grid gap-1"><span class="text-sm font-semibold">{{ 'ed.tags' | t }}</span><div class="flex min-h-[44px] flex-wrap items-center gap-2">@for (t of e.tags; track t) { <span class="chip">{{ t }}</span> }<button class="chip min-h-[28px] !bg-surface2 !text-mute" [attr.aria-label]="'ed.addtag' | t">+</button></div></div></div>
          <section class="card p-5" aria-labelledby="content-title">
            <div class="mb-2 flex flex-wrap items-center justify-between gap-2"><h2 id="content-title" class="text-lg font-semibold">{{ 'content.label' | t }}</h2>
              <span class="chip !bg-surface2 !text-mute"><app-icon name="eye" [size]="14" />{{ 'content.visible' | t }}</span></div>
            <app-rich-text field="content" [docId]="e.id" [label]="'content.label' | t" [segments]="e.conteudo" [locked]="isLocked" (follow)="go($event)" />
            <p class="mt-2 text-xs text-mute">{{ 'ed.hint' | t }}</p>
          </section>
          <app-master-field>
            <app-rich-text field="gm" [docId]="e.id" [label]="'ed.gm.editor' | t" [segments]="gm()" />
            <p class="mt-2 text-xs text-mute">{{ 'ed.gm.hint' | t }}</p>
          </app-master-field>
        </div>
        @if (ui.lay() !== 'phone') {
          <aside class="grid h-fit gap-4"><section class="card p-4"><h2 class="mb-2 font-semibold">{{ 'ed.links' | t }}</h2>
            <ul class="grid gap-1 text-sm">@for (s of links(); track s.ref) { <li><span class="vinculo">{{ s.ref }}</span></li> }</ul></section>
            <section class="card p-4"><h2 class="mb-2 flex items-center gap-2 font-semibold"><app-icon name="clock" [size]="18" />{{ 'ed.history' | t }}</h2>
              <ul class="grid gap-2 text-sm"><li>{{ 'ed.h1' | t }}</li><li>{{ 'ed.h2' | t }}</li><li>{{ 'ed.h3' | t }}</li></ul></section></aside>
        }
      </div>
    } @else { <h1 class="sr-only-x">{{ 'title.editor' | t }}</h1><app-banner kind="warn">{{ 'unavailable' | t }}</app-banner> }`,
})
export class Editor {
  ui = inject(Ui); game = inject(Game); sync = inject(Sync); private router = inject(Router);
  id = input<string>('valdoria');
  ent = computed(() => this.game.entity(this.id()));
  gm = computed(() => [{ t: 'text' as const, v: this.ent()?.mestre ?? '' }]);
  links = computed(() => (this.ent()?.conteudo ?? []).filter((s) => s.t === 'link'));
  isLocked = (ref?: string) => { const t = ref ? this.game.entityByRef(ref) : undefined; return !t || !this.game.players.every((p) => this.game.canSee(t.id, p.id)); };
  go(ref: string) { const t = this.game.entityByRef(ref); if (t) void this.router.navigate(['/mundos/editor', t.id]); }
}

/** Editor visto pelo Jogador (UC-34): só recebe a projeção do servidor, sem Texto do mestre (RN-30). */
@Component({
  selector: 'page-editor-jogador', imports: [RouterLink, Icon, Banner, TPipe, SyncStatus, ReviewChanges, RichText, Presence],
  template: `
    <p class="mb-3"><a routerLink="/campanhas/consulta" class="text-sm text-link underline">{{ 'ed.back' | t }}</a></p>
    <app-review-changes />
    @if (view(); as e) {
      <header class="mb-4 flex flex-wrap items-center justify-between gap-3"><h1 class="min-w-0 break-words text-2xl font-semibold">{{ e.nome }}</h1>
        @if (e.canEdit) { <app-sync-status /> }</header>
      <section class="card p-5" aria-labelledby="content-title"><h2 id="content-title" class="mb-2 text-lg font-semibold">{{ 'content.label' | t }}</h2>
        @if (e.canEdit) {
          <p class="mb-3 flex items-center gap-2 text-sm"><app-icon name="eye" class="text-ok" />{{ 'ed.player' | t }}</p>
          <app-rich-text field="content" [docId]="e.id" [label]="'content.label' | t" [segments]="e.conteudo" (follow)="go($event)" />
          <app-presence class="mt-3 block" />
        } @else {
          <p class="mb-3 flex items-center gap-2 text-sm"><app-icon name="lock" />{{ 'ed.readonly' | t }}</p>
          <p class="whitespace-pre-wrap leading-relaxed">@if (sync.saved('content', e.id); as text) { {{ text }} } @else { @for (s of e.conteudo; track $index) { <span>{{ s.v }}</span> } }</p> }
      </section>
    } @else { <h1 class="sr-only-x">{{ 'title.editor' | t }}</h1><app-banner kind="warn">{{ 'unavailable' | t }}</app-banner> }`,
})
export class EditorJogador {
  game = inject(Game); sync = inject(Sync); private router = inject(Router);
  id = input.required<string>();
  view = computed(() => this.game.playerView(this.id(), this.game.viewer()));
  go(ref: string) { const t = this.game.entityByRef(ref); if (t && this.game.canSee(t.id, this.game.viewer())) void this.router.navigate(['/campanhas/editar', t.id]); }
}
