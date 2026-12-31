import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Ui } from './ui';
import { Game } from './game';
import { Banner, Icon, MasterField, PageHeader, Avatar } from './shared';
import { TPipe, tr } from './i18n';
import { Sync, Session } from './session';
import { DataState, Dialog, LangSwitcher, NewPassword, RecoveryCode, ThemeSwitcher } from './kit';
import { contrast } from './color';

@Component({
  selector: 'page-inicio', imports: [RouterLink, Icon, Banner, PageHeader, TPipe, Avatar],
  template: `
    <app-page-header [title]="'home.title' | t" [kicker]="'home.hello' | t: { n: game.me().nick }" [sub]="'home.sub' | t" />
    @if (ui.helpOn()) { <div class="mb-4"><app-banner kind="info">{{ 'home.tip' | t }}</app-banner></div> }
    <div class="grid gap-4" [class]="ui.lay() === 'phone' ? '' : 'grid-cols-3'">
      <section class="card p-5" [class]="ui.lay() === 'phone' ? '' : 'col-span-2'">
        <h2 class="text-xl font-semibold">{{ 'home.steps' | t }}</h2>
        <ol class="mt-3 grid gap-3">
          @for (s of steps(); track s.k) {
            <li class="flex flex-wrap items-center gap-3 rounded-ctl border border-line p-3">
              <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-chip" [class]="s.done ? 'bg-ok text-page' : 'border border-ctl text-mute'"><app-icon [name]="s.done ? 'check' : 'chev'" [size]="16" /></span>
              <div class="min-w-[10rem] flex-1"><p class="font-semibold">{{ s.k | t }} <span class="text-sm font-normal text-mute">· {{ (s.done ? 'step.done' : 'step.todo') | t }}</span></p><p class="text-sm text-mute">{{ s.k + '.d' | t }}</p></div>
              <a [routerLink]="s.to" [queryParams]="s.q" class="btn" [attr.aria-label]="('btn.open' | t) + ': ' + (s.k | t)">{{ 'btn.open' | t }}</a></li> }</ol></section>
      <section class="card p-5"><h2 class="text-xl font-semibold">{{ 'home.next' | t }}</h2>
        @if (ui.sessionOpen() && ui.dataState() !== 'empty') {
          <p class="mt-2 font-display text-3xl font-semibold">{{ 'home.next.when' | t }}</p><p class="text-mute">A Aurora de Valdoria</p>
          <div class="mt-3 flex -space-x-1">@for (p of game.people; track p.id) { <app-avatar [name]="p.nick" [c]="p.c" /> }</div>
          <a routerLink="/mesa" class="btn btn-primary mt-4">{{ 'home.next.enter' | t }}</a>
        } @else { <p class="mt-2 text-mute">{{ 'home.nosession' | t }}</p> }</section>
    </div>`,
})
export class Inicio {
  ui = inject(Ui); game = inject(Game);
  steps = computed(() => {
    const has = this.ui.dataState() !== 'empty';
    const session = has && this.ui.sessionOpen();
    const step = (k: string, to: string, done = false, q: Record<string, string> = {}) => ({ k: 'step.' + k, to, done, q });
    if (this.ui.role() === 'mestre') {
      const released = has && Object.values(this.game.perm()).some((m) => Object.values(m).some((x) => x.ver));
      const first = [step('world', '/mundos', has)];
      return this.ui.isAdmin() && !has
        ? [...first, step('invite', '/admin', false, { aba: 'contas' }), step('backup', '/ajuda')]
        : [...first, step('publish', '/campanhas', has), step('perm', '/campanhas/permissoes', released), step('session', '/campanhas/painel', session)];
    }
    if (this.ui.role() === 'espectador') return [step('watch', '/mesa'), step('chat', '/chat')];
    return [step('code', '/conta', !this.ui.mustChange()), step('read', '/campanhas/consulta'), step('sheet', '/ficha')];
  });
}

@Component({
  selector: 'page-conta', imports: [RouterLink, PageHeader, Banner, Avatar, Icon, TPipe, Dialog, NewPassword, RecoveryCode, ThemeSwitcher, LangSwitcher],
  template: `
    <app-page-header [title]="'acc.title' | t"><button class="btn" (click)="askLogout()"><app-icon name="logout" [size]="18" />{{ 'logout' | t }}</button></app-page-header>
    <div class="grid gap-4" [class]="ui.lay() === 'phone' ? '' : 'grid-cols-2'">
      <section class="card grid content-start gap-3 p-5"><h2 class="text-xl font-semibold">{{ 'acc.profile' | t }}</h2>
        <div class="flex items-center gap-3"><app-avatar [name]="game.me().nick" [c]="game.me().c" [size]="44" /><div><p class="font-semibold">{{ nick() }}</p><p class="text-sm text-mute">{{ 'acc.user' | t: { n: game.me().id } }}</p></div></div>
        <form class="grid gap-3" novalidate (submit)="saveNick($event)">
          <label class="grid gap-1"><span class="text-sm font-semibold">{{ 'acc.nick' | t }}</span><input class="input" [value]="nick()" (input)="nick.set($any($event.target).value); nickMsg.set('')" [attr.aria-invalid]="!nick().trim()" aria-describedby="nick-hint" /><span id="nick-hint" class="text-xs text-mute">{{ 'acc.nick.hint' | t }}</span></label>
          <button class="btn btn-primary w-fit" type="submit" [disabled]="ui.offline()">{{ 'acc.nick.save' | t }}</button>
          <p role="status" class="text-sm">@if (nickMsg()) { <span [class]="nickMsg() === 'acc.nick.saved' ? 'text-ok' : 'text-danger'">{{ nickMsg() | t }}</span> }</p></form></section>
      <section class="card grid content-start gap-3 p-5"><h2 class="text-xl font-semibold">{{ 'acc.look' | t }}</h2>
        <app-theme-switcher /><app-lang-switcher />
        <a routerLink="/conta/aparencia" class="btn w-fit"><app-icon name="palette" [size]="18" />{{ 'acc.more' | t }}</a></section>
      <section class="card grid content-start gap-3 p-5"><h2 class="text-xl font-semibold">{{ 'acc.sessions' | t }}</h2>
        <ul class="grid gap-2 text-sm">
          <li class="flex items-center justify-between gap-2 rounded-ctl border border-line p-3"><span>{{ 'acc.this' | t }}<br /><span class="text-mute">{{ 'acc.now' | t }}</span></span><span class="chip">{{ 'acc.current' | t }}</span></li>
          @for (s of sessions(); track s[0]) { <li class="flex items-center justify-between gap-2 rounded-ctl border border-line p-3"><span>{{ s[0] | t }}<br /><span class="text-mute">{{ s[1] | t }}</span></span><button class="btn" [disabled]="ui.offline()" [attr.aria-label]="'acc.end.label' | t: { n: (s[0] | t) }" (click)="target.set(s[0]); modal.set('end')">{{ 'acc.end' | t }}</button></li> }</ul>
        <button class="btn w-fit" [disabled]="ui.offline() || !sessions().length" (click)="target.set(''); modal.set('end')">{{ 'acc.end.all' | t }}</button>
        <p role="status" class="text-sm text-ok">@if (message()) { ✓ {{ message() | t }} }</p></section>
      <section class="card grid content-start gap-3 p-5"><h2 class="text-xl font-semibold">{{ 'acc.security' | t }}</h2>
        <button class="btn w-fit" [disabled]="ui.offline()" (click)="open('password')">{{ 'acc.password' | t }}</button>
        <button class="btn w-fit" [disabled]="ui.offline()" (click)="open('code')">{{ 'acc.newcode' | t }}</button></section>
      <section class="card grid content-start gap-3 p-5"><h2 class="text-xl font-semibold text-danger">{{ 'acc.delete' | t }}</h2>
        <app-banner kind="warn">{{ 'acc.delete.warn' | t }} @if (ui.role() === 'mestre') { {{ 'acc.delete.gm' | t }} }</app-banner>
        @if (ui.role() === 'mestre') { <label class="grid gap-1"><span class="text-sm font-semibold">{{ 'acc.transfer' | t }}</span><select class="input"><option>{{ 'acc.choose' | t }}</option><option>Duda</option></select></label> }
        <label class="grid gap-1"><span class="text-sm font-semibold">{{ 'acc.delete.type' | t }}</span><input class="input" /></label>
        <button class="btn btn-danger w-fit" disabled>{{ 'acc.delete.btn' | t }}</button></section>
    </div>

    <app-dialog [open]="!!modal()" [heading]="heading() | t" (closed)="close()">
      @switch (modal()) {
        @case ('end') { <p>{{ 'acc.end.confirm' | t }}</p><div class="mt-3 flex gap-2"><button data-safe class="btn" (click)="close()">{{ 'btn.cancel' | t }}</button><button class="btn btn-danger" (click)="endSessions()">{{ 'acc.end' | t }}</button></div> }
        @case ('password') { <form class="grid gap-3" novalidate (submit)="changePassword($event)">
          <label class="grid gap-1"><span class="text-sm font-semibold">{{ 'pw.current' | t }}</span><input data-safe class="input" type="password" autocomplete="current-password" [value]="current()" (input)="current.set($any($event.target).value)" [attr.aria-invalid]="tried() && !current()" /></label>
          @if (tried() && !current()) { <p class="text-sm font-semibold text-danger">⚠ {{ 'acc.current.required' | t }}</p> }
          <app-new-password #np [user]="game.me().id" [showErrors]="tried()" />
          <div class="flex gap-2"><button class="btn btn-primary" type="submit" (click)="valid.set(np.valid())">{{ 'acc.password' | t }}</button><button class="btn" type="button" (click)="close()">{{ 'btn.cancel' | t }}</button></div></form> }
        @case ('code') { <form class="grid gap-3" novalidate (submit)="confirmPassword($event)"><p>{{ 'acc.newcode.pw' | t }}</p>
          <label class="grid gap-1"><span class="text-sm font-semibold">{{ 'pw.current' | t }}</span><input data-safe class="input" type="password" autocomplete="current-password" [value]="current()" (input)="current.set($any($event.target).value)" [attr.aria-invalid]="tried() && !current()" /></label>
          @if (tried() && !current()) { <p class="text-sm font-semibold text-danger">⚠ {{ 'acc.current.required' | t }}</p> }
          <div class="flex gap-2"><button class="btn btn-primary" type="submit">{{ 'btn.continue' | t }}</button><button class="btn" type="button" (click)="close()">{{ 'btn.cancel' | t }}</button></div></form> }
        @case ('newcode') { <app-recovery-code [(confirmed)]="saved" />
          @if (tried() && !saved()) { <p class="mt-2 text-sm font-semibold text-danger" role="alert">⚠ {{ 'code.required' | t }}</p> }
          <button class="btn btn-primary mt-3" (click)="finishCode()">{{ 'btn.finish' | t }}</button> }
        @case ('logout') { @if (sync.pending()) { <app-banner kind="warn">{{ 'out.pending' | t }} {{ (ui.shared() ? 'out.pending.shared' : 'out.pending.keep') | t }}</app-banner> } @if (ui.shared()) { <p class="mt-2">{{ 'out.shared' | t }}</p> }
          <div class="mt-3 flex flex-wrap gap-2"><button data-safe class="btn" (click)="close()">{{ 'out.stay' | t }}</button><button class="btn btn-danger" (click)="session.logout()">{{ 'logout' | t }}</button></div> }
      }
    </app-dialog>`,
})
export class Conta {
  ui = inject(Ui); game = inject(Game); session = inject(Session); sync = inject(Sync);
  nick = linkedSignal(() => this.game.me().nick); nickMsg = signal('');
  sessions = signal([['acc.tablet', 'acc.2d'], ['acc.phone', 'acc.1w']]); target = signal(''); message = signal('');
  modal = signal<'' | 'end' | 'password' | 'code' | 'newcode' | 'logout'>('');
  current = signal(''); tried = signal(false); valid = signal(false); saved = signal(false);
  heading = computed(() => ({ '': '', end: 'acc.end', password: 'acc.password', code: 'acc.newcode', newcode: 'acc.newcode', logout: 'out.title' })[this.modal()]);
  open(m: 'password' | 'code') { this.current.set(''); this.tried.set(false); this.saved.set(false); this.message.set(''); this.modal.set(m); }
  close() { if (this.modal() === 'newcode' && !this.saved() && !confirm(tr('code.leave', this.ui.lang()))) return; this.modal.set(''); }
  saveNick(e: Event) { e.preventDefault(); this.nickMsg.set(this.nick().trim() ? 'acc.nick.saved' : 'acc.nick.required'); }
  endSessions() { const t = this.target(); this.sessions.update((l) => (t ? l.filter((s) => s[0] !== t) : [])); this.message.set('acc.ended'); this.modal.set(''); }
  changePassword(e: Event) { e.preventDefault(); if (!this.current() || !this.valid()) { this.tried.set(true); return; } this.sessions.set([]); this.message.set('acc.password.done'); this.modal.set(''); }
  confirmPassword(e: Event) { e.preventDefault(); if (!this.current()) { this.tried.set(true); return; } this.tried.set(false); this.modal.set('newcode'); }
  finishCode() { if (!this.saved()) { this.tried.set(true); return; } this.sessions.set([]); this.message.set('acc.newcode.done'); this.modal.set(''); }
  askLogout() { if (this.sync.pending() || this.ui.shared()) this.modal.set('logout'); else this.session.logout(); }
}

@Component({
  selector: 'page-licencas', imports: [PageHeader, TPipe],
  template: `
    <app-page-header [title]="'lic.title' | t" kicker="Geral" sub="O RPGFree é software livre (GNU GPL v3 ou posterior). Veja o que ele usa." />
    @for (g of groups; track g.t) {
      <section tabindex="0" class="card mb-4 overflow-x-auto p-5"><h2 class="mb-3 text-xl font-semibold">{{ g.t }}</h2>
        <table class="w-full text-left text-sm"><caption class="sr-only-x">{{ g.t }}</caption>
          <thead><tr class="label-caps"><th class="py-2 pr-4" scope="col">Nome</th><th class="py-2 pr-4" scope="col">Licença</th><th class="py-2" scope="col">Uso</th></tr></thead>
          <tbody>@for (r of g.r; track r[0]) { <tr class="border-t border-line"><th class="py-2 pr-4 font-semibold" scope="row">{{ r[0] }}</th><td class="py-2 pr-4">{{ r[1] }}</td><td class="py-2 text-mute">{{ r[2] }}</td></tr> }</tbody></table></section> }`,
})
export class Licencas {
  groups = [
    { t: 'Fontes (hospedadas no aplicativo)', r: [['Fraunces', 'SIL OFL 1.1', 'Conceito 01, títulos'], ['Inter', 'SIL OFL 1.1', 'Conceito 01, interface'], ['Space Grotesk', 'SIL OFL 1.1', 'Conceito 02, títulos'], ['IBM Plex Sans', 'SIL OFL 1.1', 'Conceito 02, interface'], ['Josefin Sans', 'SIL OFL 1.1', 'Conceito 03, títulos e rótulos'], ['Public Sans', 'SIL OFL 1.1', 'Conceito 03, interface'], ['IBM Plex Mono', 'SIL OFL 1.1', 'Códigos, vínculos e rótulos']] },
    { t: 'Dependências do cliente', r: [['Angular', 'MIT', 'Framework (ADR-009)'], ['Angular CDK', 'MIT', 'Acessibilidade (anúncios, foco)'], ['Tailwind CSS', 'MIT', 'Estilização (ADR-011)'], ['RxJS', 'Apache-2.0', 'Eventos']] },
    { t: 'Conteúdo e plugins ativos', r: [['Plugin genérico (exemplo)', 'GPL-3.0-or-later', 'Fichas e rolagens da campanha'], ['SRD 5.1 (referência)', 'CC BY 4.0', 'Atribuição: “Wizards of the Coast, SRD 5.1” (exemplo de texto exigido)']] },
  ];
}

@Component({
  selector: 'page-ajuda', imports: [PageHeader, Banner],
  template: `<app-page-header title="Ajuda" kicker="Ajuda" /><div class="grid gap-3 max-w-3xl">
    <app-banner kind="info">A ajuda contextual aparece como dicas nas telas e pode ser ligada ou desligada na tela Início.</app-banner>
    @for (q of faq; track q[0]) { <details class="card p-4"><summary class="cursor-pointer font-semibold">{{ q[0] }}</summary><p class="mt-2 text-mute">{{ q[1] }}</p></details> }</div>`,
})
export class Ajuda { faq = [['O que o Mestre vê que eu não vejo?', 'O Texto do mestre de cada entidade e qualquer conteúdo que ele ainda não liberou. Isso é protegido no servidor.'], ['Perdi a senha. E agora?', 'Use o código de recuperação. Se perdeu os dois, peça ao Administrador para redefinir o acesso.'], ['Como jogar com amigos de fora de casa?', 'Veja o guia “Acesso e rede” na Administração: abertura de portas ou um servidor VPS, com os avisos de segurança.']]; }

@Component({
  selector: 'page-estados', imports: [PageHeader, Banner, Icon, TPipe, MasterField],
  template: `
    <app-page-header [title]="'states.title' | t" kicker="Design" sub="Estados globais: aviso, perigo, sucesso, informação, vazio, erro e sem WebGL. Nunca só cor: sempre ícone e texto." />
    <div class="grid gap-3 max-w-3xl">
      <app-banner kind="warn">Reconectando… suas alterações ficam neste aparelho (até 10 min).</app-banner>
      <app-banner kind="danger">Servidor acessível pela internet <strong>sem HTTPS</strong>. Senhas podem ser interceptadas.</app-banner>
      <app-banner kind="ok">Backup da instância concluído às 03:12.</app-banner>
      <app-banner kind="info">Você vê só o que o Mestre liberou.</app-banner>
      <app-banner kind="warn">Seu navegador não tem WebGL. O mapa não pode ser desenhado, mas a lista de tokens em texto continua disponível.</app-banner>
      <section class="card grid place-items-center gap-2 p-10 text-center"><app-icon name="book" [size]="36" class="text-mute" /><h2 class="text-xl font-semibold">{{ 'empty.title' | t }}</h2><p class="max-w-[50ch] text-mute">Nenhuma mudança do mundo pendente. Quando você alterar o mundo, as mudanças aparecem aqui para você trazer à campanha, uma entidade por vez.</p></section>
      <section class="card grid gap-2 p-6"><h2 class="text-xl font-semibold text-danger">Não foi possível carregar</h2><p class="text-mute">O servidor não respondeu. Seus dados não foram perdidos.</p><button class="btn w-fit"><app-icon name="sync" [size]="16" />Tentar de novo</button></section>
      <section class="card p-4"><p class="mb-2 font-semibold">Revisão após queda de conexão (acima de 10 min)</p>
        <p class="text-sm text-mute">Suas alterações locais não foram mescladas automaticamente. Revise antes de decidir.</p>
        <div class="my-3 rounded-ctl border border-line bg-surface2 p-3 text-sm">“…a Espada Aurora fica no salão do trono, ao lado do estandarte.”</div>
        <div class="flex flex-wrap gap-2"><button class="btn btn-primary">Manter as minhas</button><button class="btn">Descartar</button><button class="btn">Copiar texto</button></div></section>
      <app-master-field>Marca padrão do Texto do mestre, em qualquer tela.</app-master-field>
    </div>`,
})
export class Estados {}

@Component({
  selector: 'page-design', imports: [PageHeader, MasterField, Avatar, Icon],
  template: `
    <app-page-header title="Galeria de design" kicker="Design" sub="Tokens do conceito e tema atuais, com as razões de contraste calculadas ao vivo (WCAG 2.2: 4,5:1 texto, 3:1 componentes)." />
    <section tabindex="0" class="card mb-4 overflow-x-auto p-5"><h2 class="mb-3 text-xl font-semibold">Pares verificados · {{ ui.concept() }} / {{ ui.theme() }}</h2>
      <table class="w-full text-sm"><caption class="sr-only-x">Contrastes</caption><thead><tr class="label-caps text-left"><th class="py-1">Par</th><th>Razão</th><th>Mínimo</th><th>Resultado</th></tr></thead>
        <tbody>@for (r of rows(); track r.n) { <tr class="border-t border-line"><td class="py-1.5">{{ r.n }}</td><td class="font-mono">{{ r.v.toFixed(2) }}:1</td><td>{{ r.m }}:1</td>
          <td><span class="inline-flex items-center gap-1 font-semibold" [class]="r.v >= r.m ? 'text-ok' : 'text-danger'"><app-icon [name]="r.v >= r.m ? 'check' : 'x'" [size]="16" />{{ r.v >= r.m ? 'Passa' : 'Falha' }}</span></td></tr> }</tbody></table></section>
    <section class="card mb-4 p-5"><h2 class="mb-3 text-xl font-semibold">Tokens</h2>
      <div class="grid gap-2" [class]="ui.lay() === 'phone' ? 'grid-cols-2' : 'grid-cols-4 xl:grid-cols-6'">
        @for (t of tokens(); track t[0]) { <div class="rounded-ctl border border-line p-2 text-xs"><div class="mb-1 h-8 rounded-chip border border-line" [style.background]="t[1]"></div><p class="font-mono">--{{ t[0] }}</p><p class="text-mute">{{ t[1] }}</p></div> }</div></section>
    <section class="card grid gap-4 p-5"><h2 class="text-xl font-semibold">Componentes</h2>
      <div class="flex flex-wrap gap-2"><button class="btn btn-primary">Principal</button><button class="btn">Secundário</button><button class="btn btn-danger">Perigo</button><span class="chip">Chip</span></div>
      <label class="grid max-w-sm gap-1"><span class="text-sm font-semibold">Campo (preenchimento + borda de controle)</span><input class="input" placeholder="Texto de apoio" /></label>
      <p>Vínculos: <span class="vinculo">personagem:seren</span> e <span class="vinculo">local:valdoria</span>. Item não liberado ao jogador aparece como texto simples.</p>
      <div class="flex items-center gap-2"><span class="text-ok inline-flex gap-1"><app-icon name="check" [size]="18" />Salvo e sincronizado</span> <span class="text-mute">·</span> <div class="flex -space-x-1">@for (i of [1,2,3,4,5,6]; track i) { <app-avatar [name]="'P' + i" [c]="i" /> }</div></div>
      <app-master-field>Texto do mestre: campo inteiro, abaixo do Conteúdo.</app-master-field>
      <p class="text-sm text-mute">Foco: use a tecla Tab. O anel tem 2 px e afastamento de 2 px.</p></section>`,
})
export class Design {
  ui = inject(Ui);
  tokens = computed(() => Object.entries(this.ui.palette()));
  rows = computed(() => {
    const p = this.ui.palette(); const c = (a: string, b: string) => contrast(p[a], p[b]);
    const R: { n: string; v: number; m: number }[] = [];
    for (const [a, b, m] of [['tx', 'bg', 4.5], ['tx', 'sf', 4.5], ['mu', 'sf', 4.5], ['mu', 'fld', 4.5], ['ac', 'bg', 4.5], ['ac', 'acsoft', 4.5], ['onac', 'ac', 4.5], ['ln', 'sf', 4.5], ['gm', 'sf', 4.5], ['gm', 'gmbg', 4.5], ['ok', 'sf', 4.5], ['ok', 'sf2', 4.5], ['ok', 'fld', 4.5], ['wn', 'wnbg', 4.5], ['dg', 'sf', 4.5], ['dg', 'sf2', 4.5], ['ln', 'sf2', 4.5], ['gm', 'sf2', 4.5], ['inf', 'infbg', 4.5], ['bdctl', 'sf', 3], ['bdctl', 'fld', 3], ['focus', 'bg', 3]] as [string, string, number][]) {
      R.push({ n: `${a} sobre ${b}`, v: c(a, b), m });
    }
    return R;
  });
}
