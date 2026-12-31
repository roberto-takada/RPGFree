import { Component, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Ui } from './ui';
import { Game, Entity } from './game';
import { Avatar, Banner, Icon, MasterField, PageHeader } from './shared';
import { TPipe } from './i18n';

@Component({
  selector: 'page-mundos', imports: [RouterLink, PageHeader, Icon, TPipe],
  template: `
    <app-page-header [title]="'worlds.title' | t" kicker="Parte A · Criador de mundos" sub="Seus mundos são só seus até você publicar uma campanha.">
      <button class="btn btn-primary"><app-icon name="plus" [size]="18" />Novo mundo</button></app-page-header>
    <div class="grid gap-4" [class]="ui.lay() === 'phone' ? '' : ui.lay() === 'tablet' ? 'grid-cols-2' : 'grid-cols-3'">
      @for (w of worlds; track w.n) {
        <article class="card p-5"><div class="mb-3 flex h-24 items-end rounded-ctl bg-accentsoft p-3"><span class="font-display text-2xl font-semibold text-accent">{{ w.n }}</span></div>
          <p class="text-mute">{{ w.d }}</p>
          <div class="mt-3 flex flex-wrap gap-2 text-sm"><span class="chip">{{ w.e }} entidades</span><span class="chip">{{ w.c }} campanhas</span></div>
          <div class="mt-4 flex gap-2"><a routerLink="/mundos/entidades" class="btn btn-primary">{{ 'btn.open' | t }}</a><a routerLink="/campanhas/painel" class="btn">Publicar</a></div></article> }
      <button class="card grid min-h-[200px] place-items-center border-dashed p-5 text-mute hover:bg-surface2"><span class="grid place-items-center gap-2"><app-icon name="plus" [size]="28" />Criar mundo</span></button>
    </div>`,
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

@Component({
  selector: 'page-editor', imports: [RouterLink, Icon, Avatar, MasterField, Banner, TPipe],
  template: `
    @if (ent(); as e) {
      <div class="mb-3 flex flex-wrap items-center gap-2 text-sm text-mute"><a routerLink="/mundos/entidades" class="underline">Valdoria</a><app-icon name="chev" [size]="14" />{{ e.tipo }}</div>
      <header class="mb-4 flex flex-wrap items-center gap-3">
        <div class="min-w-0 flex-1"><label class="label-caps" for="nome">Nome completo</label>
          <input id="nome" class="input mt-1 font-display !text-2xl font-semibold" [value]="e.nome" (input)="touch()" /></div>
        <div><span class="label-caps">Salvamento</span><p class="mt-2 flex items-center gap-2 text-sm" role="status" aria-live="polite">
          <app-icon [name]="saving() ? 'sync' : 'check'" [size]="16" [class]="saving() ? 'text-mute' : 'text-ok'" />{{ (saving() ? 'status.saving' : 'status.saved') | t }}</p></div>
        <div class="flex items-center gap-2"><div class="flex -space-x-1" aria-label="Quem está editando">@for (p of editors; track p.id) { <app-avatar [name]="p.nick" [c]="p.c" /> }</div><span class="text-sm text-mute">editando agora</span></div>
      </header>
      <div class="grid gap-4" [class]="ui.lay() === 'desktop' ? 'grid-cols-[1fr_320px]' : ''">
        <div class="grid gap-4">
          <div class="grid gap-3" [class]="ui.lay() === 'phone' ? '' : 'grid-cols-3'">
            <label class="grid gap-1"><span class="text-sm font-semibold">Nome curto</span><input class="input font-mono" [value]="e.curto" /></label>
            <label class="grid gap-1"><span class="text-sm font-semibold">Tipo</span><select class="input" [value]="e.tipo"><option>personagem</option><option>local</option><option>item</option><option>criatura</option></select></label>
            <div class="grid gap-1"><span class="text-sm font-semibold">Tags</span><div class="flex min-h-[44px] flex-wrap items-center gap-2">@for (t of e.tags; track t) { <span class="chip">{{ t }}</span> }<button class="chip !bg-surface2 !text-mute" aria-label="Adicionar tag">+</button></div></div></div>
          <section class="card p-5" [attr.aria-label]="'content.label' | t">
            <div class="mb-2 flex flex-wrap items-center justify-between gap-2"><h2 class="text-lg font-semibold">{{ 'content.label' | t }}</h2>
              <span class="chip !bg-surface2 !text-mute"><app-icon name="eye" [size]="14" />{{ 'content.visible' | t }}</span></div>
            <div class="relative min-h-[140px] rounded-ctl border border-ctl bg-field p-4 leading-relaxed" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Editor de Conteúdo" (input)="touch()">
              @for (s of e.conteudo; track $index) {
                @if (s.t === 'text') { <span>{{ s.v }}</span> } @else { <span class="vinculo" contenteditable="false" [title]="s.ref">{{ s.v }}@if (!released(s.ref)) { <app-icon name="lock" [size]="12" class="ml-0.5 align-[-1px]" /> }</span> } }
              <span class="pointer-events-none ml-1 inline-flex items-center gap-1 rounded-chip px-1.5 text-xs font-semibold" style="background: rgb(var(--p3)); color: rgb(var(--on-p3))" aria-hidden="true">Duda</span>
            </div>
            <p class="mt-2 text-xs text-mute">Digite “@” ou use <span class="font-mono">tipo:nomecurto</span> para vincular. O cadeado marca vínculos para itens que os jogadores ainda não veem (só você enxerga essa marca).</p>
          </section>
          <app-master-field>
            <div class="min-h-[96px] rounded-ctl border border-ctl bg-field p-3 text-ink" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Editor do Texto do mestre" (input)="touch()">{{ e.mestre }}</div>
            <p class="mt-2 text-xs text-mute">Só Mestres veem este campo. Ele não é liberável e nunca aparece em busca, vínculos ou histórico dos jogadores.</p>
          </app-master-field>
        </div>
        @if (ui.lay() !== 'phone') {
          <aside class="grid h-fit gap-4"><section class="card p-4"><h2 class="mb-2 font-semibold">Vínculos nesta entidade</h2>
            <ul class="grid gap-1 text-sm">@for (s of links(); track s.ref) { <li><span class="vinculo">{{ s.ref }}</span></li> }</ul></section>
            <section class="card p-4"><h2 class="mb-2 flex items-center gap-2 font-semibold"><app-icon name="clock" [size]="18" />Histórico</h2>
              <ul class="grid gap-2 text-sm"><li><b>Marina</b> · agora<br /><span class="text-mute">Editou o Conteúdo</span></li><li><b>Duda</b> · há 12 min<br /><span class="text-mute">Adicionou uma tag</span></li><li><b>Marina</b> · ontem<br /><span class="text-mute">Criou a entidade</span></li></ul></section></aside>
        }
      </div>
    } @else { <app-banner kind="warn">Entidade não encontrada.</app-banner> }`,
})
export class Editor {
  ui = inject(Ui); game = inject(Game);
  id = input<string>('valdoria');
  ent = computed(() => this.game.entity(this.id()));
  saving = signal(false); private tm?: ReturnType<typeof setTimeout>;
  editors = [this.game.people[0], this.game.people[2]];
  links = computed(() => (this.ent()?.conteudo ?? []).filter((s) => s.t === 'link'));
  released(ref?: string) { const t = ref ? this.game.entityByRef(ref) : undefined; return !!t && this.game.players.every((p) => this.game.canSee(t.id, p.id)); }
  touch() { this.saving.set(true); clearTimeout(this.tm); this.tm = setTimeout(() => this.saving.set(false), 900); }
}
