import { Component, computed, inject, signal, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Ui } from './ui';
import { Game } from './game';
import { Avatar, Banner, Icon, MasterField, PageHeader } from './shared';
import { TPipe } from './i18n';
import { DataState } from './kit';

@Component({
  selector: 'page-campanhas', imports: [RouterLink, PageHeader, Icon, TPipe, Avatar, DataState],
  template: `
    <app-page-header [title]="'camp.title' | t" kicker="Parte B" sub="As campanhas de que você participa.">
      @if (ui.role() === 'mestre') { <a routerLink="/campanhas/publicar" class="btn btn-primary"><app-icon name="plus" [size]="18" />Publicar mundo</a> }</app-page-header>
    <app-data-state emptyKey="empty.campaigns">
    <div class="grid gap-4" [class]="ui.lay() === 'phone' ? '' : 'grid-cols-2'">
      <article class="card p-5"><div class="flex items-start justify-between gap-3"><div><h2 class="font-display text-xl font-semibold">A Aurora de Valdoria</h2><p class="text-mute">Mundo: Valdoria · 4 jogadores · 1 espectador</p></div><span class="chip">Sessão quinta, 20h</span></div>
        <div class="mt-3 flex -space-x-1">@for (p of game.people; track p.id) { <app-avatar [name]="p.nick" [c]="p.c" /> }</div>
        <div class="mt-4 flex flex-wrap gap-2">
          @if (ui.role() === 'mestre') { <a routerLink="/campanhas/painel" class="btn btn-primary">Painel da campanha</a><a routerLink="/campanhas/permissoes" class="btn">Permissões</a> }
          @else if (ui.role() === 'jogador') { <a routerLink="/campanhas/consulta" class="btn btn-primary">Consultar</a><a routerLink="/ficha" class="btn">Minha ficha</a> }
          @else { <a routerLink="/mesa" class="btn btn-primary">Assistir ao vivo</a> }</div></article>
      <article class="card p-5"><h2 class="font-display text-xl font-semibold">Ruínas de Cobre</h2><p class="text-mute">Mundo: Ilhas de Cobre · campanha curta</p><p class="mt-3 text-sm text-mute">Encerrada em 14/10.</p></article>
    </div></app-data-state>`,
})
export class Campanhas { ui = inject(Ui); game = inject(Game); }

@Component({
  selector: 'page-publicar', imports: [RouterLink, PageHeader, Banner],
  template: `<app-page-header title="Publicar campanha" kicker="Parte B" sub="A campanha nasce como uma cópia independente do mundo (snapshot). Mudar o mundo depois não muda a campanha." />
  <div class="card grid max-w-2xl gap-4 p-5"><label class="grid gap-1"><span class="text-sm font-semibold">Nome da campanha</span><input class="input" value="A Aurora de Valdoria" /></label>
    <label class="grid gap-1"><span class="text-sm font-semibold">Participantes</span><input class="input" placeholder="Buscar ou criar conta" /></label>
    <app-banner kind="info">Por padrão, <strong>nada é liberado</strong> aos jogadores. Você concede as permissões depois.</app-banner>
    <div class="flex gap-2"><a routerLink="/campanhas/painel" class="btn btn-primary">Publicar</a><a routerLink="/campanhas" class="btn">Cancelar</a></div></div>`,
})
export class Publicar {}

@Component({
  selector: 'page-painel', imports: [RouterLink, PageHeader, Icon, Avatar, Banner],
  template: `
    <app-page-header title="A Aurora de Valdoria" kicker="Painel da campanha · Mestre" sub="Resumo e atalhos. Atualiza sozinho quando alguém altera algo.">
      <a routerLink="/mesa" class="btn btn-primary"><app-icon name="dice" [size]="18" />Iniciar sessão</a></app-page-header>
    <div class="sr-only-x" aria-live="polite">{{ live() }}</div>
    @if (live()) { <div class="mb-4"><app-banner kind="info">{{ live() }}</app-banner></div> }
    <div class="grid gap-4" [class]="ui.lay() === 'phone' ? '' : ui.lay() === 'tablet' ? 'grid-cols-2' : 'grid-cols-3'">
      <section class="card p-5"><div class="mb-3 flex items-center justify-between"><h2 class="text-lg font-semibold">Participantes</h2><span class="chip">{{ game.people.length }}</span></div>
        <ul class="grid gap-2">@for (p of game.people; track p.id) { <li class="flex items-center gap-3"><app-avatar [name]="p.nick" [c]="p.c" /><span class="flex-1">{{ p.nick }}</span><span class="text-sm text-mute">{{ p.role }}</span></li> }</ul>
        <a routerLink="/campanhas/permissoes" class="btn mt-3 w-full">Gerir participantes</a></section>
      <section class="card p-5"><div class="mb-3 flex items-center justify-between"><h2 class="text-lg font-semibold">Permissões</h2><span class="chip">{{ liberadas() }} liberações</span></div>
        <p class="text-mute">Você controla, por jogador, quem vê e quem altera cada entidade. O Texto do mestre nunca é liberável.</p>
        <a routerLink="/campanhas/permissoes" class="btn mt-3 w-full">Conceder permissões</a></section>
      <section class="card p-5"><div class="mb-3 flex items-center justify-between"><h2 class="text-lg font-semibold">Mudanças do mundo</h2><span class="chip !bg-warnbg !text-warn"><app-icon name="warn" [size]="14" />3 pendentes</span></div>
        <ul class="grid gap-2 text-sm"><li>Lady Seren <span class="text-mute">· Conteúdo e Texto do mestre</span></li><li>Fortaleza de Cinzas <span class="text-mute">· Conteúdo</span></li><li>Espada Aurora <span class="text-mute">· Texto do mestre</span></li></ul>
        <button class="btn mt-3 w-full">Trazer para a campanha</button><p class="mt-2 text-xs text-mute">Entidade por entidade, com diferenças e confirmação. Nada volta ao mundo.</p></section>
      <section class="card p-5"><div class="mb-3 flex items-center justify-between"><h2 class="text-lg font-semibold">Alterado por jogadores</h2><span class="chip">{{ edits() }}</span></div>
        <ul class="grid gap-2 text-sm"><li><b>Caio</b> editou “Diário de Seren” <span class="text-mute">· há 8 min</span></li>@if (edits() > 1) { <li><b>Duda</b> editou “Anotações da taverna” <span class="text-mute">· agora</span></li> }</ul>
        <a routerLink="/mundos/editor/seren" class="btn mt-3 w-full">Ver histórico</a></section>
      <section class="card p-5"><h2 class="mb-3 text-lg font-semibold">Plugins ativos</h2><ul class="grid gap-2 text-sm"><li class="flex justify-between"><span>Plugin genérico</span><span class="chip !bg-surface2 !text-ok"><app-icon name="check" [size]="14" />Ativo</span></li><li class="flex justify-between"><span>SRD 5.1 (referência)</span><span class="chip !bg-surface2 !text-mute">Desativado</span></li></ul><button class="btn mt-3 w-full">Gerir plugins</button></section>
      <section class="card p-5"><h2 class="mb-3 text-lg font-semibold">Próxima sessão</h2><p class="font-display text-2xl font-semibold">Quinta, 20h</p><p class="text-mute">Sessão 12 · 4 confirmados · mapa “Porto de Valdoria” pronto</p><button class="btn mt-3 w-full">Agenda e preparação</button></section>
    </div>`,
})
export class Painel implements OnDestroy {
  ui = inject(Ui); game = inject(Game);
  edits = signal(1); live = signal(''); private t = setTimeout(() => { this.edits.set(2); this.live.set('Duda alterou “Anotações da taverna”.'); }, 6000);
  liberadas = computed(() => Object.values(this.game.perm()).flatMap((m) => Object.values(m)).filter((x) => x.ver).length);
  ngOnDestroy() { clearTimeout(this.t); }
}

@Component({
  selector: 'page-consulta', imports: [RouterLink, PageHeader, Banner, Icon, TPipe],
  template: `
    <app-page-header [title]="'view.title' | t" kicker="{{ ui.role() === 'espectador' ? 'Espectador' : 'Jogador' }} · visão parcial" />
    <div class="mb-4"><app-banner kind="info">{{ 'partial.info' | t }}</app-banner></div>
    @if (ui.role() === 'espectador') { <app-banner kind="warn">Espectadores só acompanham o que está <strong>ao vivo</strong> na sessão. <a routerLink="/mesa" class="underline">Ir para a mesa</a>.</app-banner> }
    @else {
    <div class="grid gap-4" [class]="ui.lay() === 'phone' ? '' : 'grid-cols-[280px_1fr]'">
      <section class="card overflow-hidden"><ul>@for (e of visible(); track e.id) {
        <li class="border-b border-line last:border-0"><button class="flex min-h-[52px] w-full items-center gap-3 px-4 text-left hover:bg-surface2" [class.bg-accentsoft]="sel() === e.id" (click)="sel.set(e.id)"><span class="chip">{{ e.tipo }}</span><span class="font-semibold">{{ e.nome }}</span></button></li> }
        @empty { <li class="p-6 text-mute">O Mestre ainda não liberou nada.</li> }</ul></section>
      <section class="card p-5">
        @if (cur(); as e) {
          <h2 class="font-display text-2xl font-semibold">{{ e.nome }}</h2>
          <p class="mt-3 leading-relaxed">@for (s of e.conteudo; track $index) {
            @if (s.t === 'text') { <span>{{ s.v }}</span> } @else if (open(s.ref)) { <button class="vinculo bg-transparent" (click)="goto(s.ref)">{{ s.v }}</button> } @else { <span>{{ s.v }}</span> } }</p>
          <p class="mt-4 text-xs text-mute">Links para o que você ainda não vê aparecem como texto simples, sem pistas.</p>
          @if (canEdit()) { <div class="mt-4 flex items-center gap-2"><app-icon name="eye" class="text-ok" /><span class="text-sm">Você pode alterar este conteúdo.</span><a [routerLink]="['/campanhas/editar', e.id]" class="btn">Editar</a></div> }
        } @else { <p class="text-mute">Escolha uma entrada ao lado.</p> }
      </section>
    </div>}`,
})
export class Consulta {
  ui = inject(Ui); game = inject(Game); sel = signal('valdoria');
  visible = computed(() => this.game.entities.map((e) => this.game.playerView(e.id, 'caio')).filter((e) => !!e));
  cur = computed(() => this.game.playerView(this.sel(), 'caio'));
  canEdit = computed(() => !!this.cur()?.canEdit);
  open(ref?: string) { const e = ref ? this.game.entityByRef(ref) : undefined; return !!e && this.game.canSee(e.id, 'caio'); }
  goto(ref?: string) { const e = ref ? this.game.entityByRef(ref) : undefined; if (e) this.sel.set(e.id); }
}

@Component({
  selector: 'page-permissoes', imports: [PageHeader, Icon, Banner, TPipe],
  template: `
    <app-page-header [title]="'perm.title' | t" kicker="Parte B · Mestre" sub="Defina o que cada jogador vê e altera. Confira como ele enxerga antes de liberar.">
      <label class="flex items-center gap-2 text-sm font-semibold"><span>{{ 'perm.asplayer' | t }}</span>
        <select class="input !w-auto" [value]="viewAs()" (change)="viewAs.set($any($event.target).value)"><option value="">Desligado</option>@for (p of game.players; track p.id) { <option [value]="p.id">{{ p.nick }}</option> }</select></label></app-page-header>
    <div class="grid gap-4" [class]="ui.lay() === 'desktop' && viewAs() ? 'grid-cols-[1fr_420px]' : ''">
      <section tabindex="0" class="card overflow-x-auto p-4"><table class="w-full min-w-[560px] text-sm">
        <caption class="sr-only-x">Permissões por entidade e jogador</caption>
        <thead><tr class="label-caps text-left"><th class="py-2 pr-3" scope="col">Entidade</th>@for (p of game.players; track p.id) { <th class="px-2" scope="col" colspan="2">{{ p.nick }}</th> }<th class="px-2" scope="col">{{ 'master.label' | t }}</th></tr>
          <tr class="text-xs text-mute"><th></th>@for (p of game.players; track p.id) { <th class="px-2 font-normal">{{ 'perm.see' | t }}</th><th class="px-2 font-normal">{{ 'perm.edit' | t }}</th> }<th></th></tr></thead>
        <tbody>@for (e of game.entities; track e.id) { <tr class="border-t border-line"><th class="py-2 pr-3 text-left font-semibold" scope="row">{{ e.nome }}<br /><span class="vinculo !border-0 !no-underline text-xs">{{ e.tipo }}:{{ e.curto }}</span></th>
          @for (p of game.players; track p.id) {
            <td class="px-2 text-center"><input type="checkbox" class="h-5 w-5" [checked]="game.perm()[e.id][p.id].ver" [disabled]="ui.offline()" (change)="game.setPerm(e.id, p.id, 'ver', $any($event.target).checked)" [attr.aria-label]="p.nick + ' pode ver ' + e.nome" /></td>
            <td class="px-2 text-center"><input type="checkbox" class="h-5 w-5" [checked]="game.perm()[e.id][p.id].alt" [disabled]="ui.offline()" (change)="game.setPerm(e.id, p.id, 'alt', $any($event.target).checked)" [attr.aria-label]="p.nick + ' pode alterar ' + e.nome" /></td> }
          <td class="px-2 text-center text-master" [title]="'perm.notrelease' | t"><app-icon name="eyeoff" [size]="18" /><span class="sr-only-x">{{ 'perm.notrelease' | t }}</span></td></tr> }</tbody></table>
        <p class="mt-3 text-xs text-mute">Revogar uma permissão tira o conteúdo da tela do jogador em tempo real e rejeita edições em andamento.</p></section>
      @if (viewAs(); as pid) {
        <section class="card p-5" aria-live="polite"><app-banner kind="info">Pré-visualização como {{ nick() }}. Nada é alterado.</app-banner>
          <h2 class="mt-4 text-lg font-semibold">O que {{ nick() }} vê</h2>
          <ul class="mt-2 grid gap-2">@for (e of seen(); track e.id) { <li class="rounded-ctl border border-line p-3"><b>{{ e.nome }}</b><p class="mt-1 text-sm text-mute">@for (s of e.conteudo; track $index) { @if (s.t === 'text') { <span>{{ s.v }}</span> } @else if (game.entityByRef(s.ref!) && game.canSee(game.entityByRef(s.ref!)!.id, pid)) { <span class="vinculo">{{ s.v }}</span> } @else { <span>{{ s.v }}</span> } }</p></li> }
            @empty { <li class="text-mute">Nada liberado ainda para este jogador.</li> }</ul>
          <p class="mt-3 text-xs text-mute">A busca e os vínculos usam o mesmo filtro. O Texto do mestre não existe nesta visão.</p></section> }
    </div>`,
})
export class Permissoes {
  ui = inject(Ui); game = inject(Game); viewAs = signal('');
  nick = computed(() => this.game.players.find((p) => p.id === this.viewAs())?.nick ?? '');
  seen = computed(() => this.game.entities.filter((e) => this.game.canSee(e.id, this.viewAs())));
}
