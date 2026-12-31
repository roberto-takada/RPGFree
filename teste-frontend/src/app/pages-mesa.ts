import { Component, computed, inject, signal, ElementRef, viewChild, effect } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgTemplateOutlet } from '@angular/common';
import { Ui } from './ui';
import { Game, Token } from './game';
import { Avatar, Banner, Icon, MasterField, PageHeader } from './shared';
import { TPipe } from './i18n';

@Component({
  selector: 'app-chat-panel', imports: [Avatar, Icon, TPipe],
  template: `
    <section class="flex h-full min-h-[300px] flex-col" aria-label="Chat">
      <div role="tablist" class="flex gap-1 border-b border-line p-2">
        @for (c of canais(); track c) { <button role="tab" class="btn !min-h-[40px] flex-1" [class.btn-primary]="canal() === c" [attr.aria-selected]="canal() === c" (click)="canal.set(c)">{{ (c === 'jogadores' ? 'chat.players' : 'chat.spectators') | t }}</button> }</div>
      <ol #list tabindex="0" class="min-h-0 flex-1 overflow-auto p-3" aria-live="polite" aria-relevant="additions">
        @for (m of msgs(); track m.id) {
          <li class="mb-3 flex gap-2"><app-avatar [name]="m.autor" [c]="m.c" [size]="28" />
            <div class="min-w-0"><p class="text-xs text-mute"><b class="text-ink">{{ m.autor }}</b></p>
              @if (m.roll; as r) {
                <p class="mt-0.5 inline-flex items-center gap-2 rounded-ctl border border-line bg-surface2 px-2 py-1 text-sm">
                  <app-icon name="dice" [size]="16" />{{ r.formula }} → <b class="font-mono text-lg text-accent">{{ r.total }}</b>
                  @if (r.secret) { <span class="chip !bg-masterbg !text-master"><app-icon name="eyeoff" [size]="12" />{{ 'master.only' | t }}</span> }</p>
              } @else { <p class="break-words">{{ m.texto }}</p> } </div></li> }
        @empty { <li class="text-center text-mute">Nenhuma mensagem ainda.</li> }
      </ol>
      @if (canWrite()) {
        <form class="flex gap-2 border-t border-line p-2" (submit)="send($event)">
          <label class="min-w-0 flex-1"><span class="sr-only-x">{{ 'chat.placeholder' | t }}</span><input class="input" [placeholder]="'chat.placeholder' | t" [value]="text()" (input)="text.set($any($event.target).value)" /></label>
          <button class="btn btn-primary" type="submit" [disabled]="ui.offline()" [attr.aria-label]="'chat.send' | t"><app-icon name="send" [size]="18" /></button></form>
      } @else { <p class="border-t border-line p-3 text-sm text-mute">Você lê este canal, mas só escreve no dos espectadores.</p> }
    </section>`,
})
export class ChatPanel {
  ui = inject(Ui); game = inject(Game);
  canais = computed<('jogadores' | 'espectadores')[]>(() => (this.ui.role() === 'jogador' ? ['jogadores'] : ['jogadores', 'espectadores']));
  canal = signal<'jogadores' | 'espectadores'>('jogadores'); text = signal('');
  msgs = computed(() => this.game.chat().filter((m) => m.canal === this.canal() && !(m.roll?.secret && this.ui.role() !== 'mestre')));
  canWrite = computed(() => this.ui.role() !== 'espectador' || this.canal() === 'espectadores');
  constructor() { effect(() => { if (this.ui.role() === 'espectador') this.canal.set('espectadores'); else if (!this.canais().includes(this.canal())) this.canal.set('jogadores'); }); }
  send(e: Event) { e.preventDefault(); if (this.ui.offline()) return; this.game.send(this.canal(), this.text()); this.text.set(''); }
}

@Component({
  selector: 'app-dice', imports: [Icon, TPipe],
  template: `
    <section class="p-3" [attr.aria-label]="'dice.title' | t"><h2 class="mb-2 font-semibold">{{ 'dice.title' | t }}</h2>
      <div class="flex flex-wrap gap-2">@for (d of dice; track d) { <button class="btn !min-w-[52px]" [disabled]="ui.offline()" (click)="roll(d)">{{ d }}</button> }</div>
      @if (ui.role() === 'mestre') { <label class="mt-3 flex items-center gap-2 text-sm"><input type="checkbox" class="h-5 w-5" [checked]="secret()" (change)="secret.set($any($event.target).checked)" /><app-icon name="eyeoff" [size]="16" class="text-master" />{{ 'dice.secret' | t }}</label> }
      @if (last() !== null) { <p class="mt-3 text-sm text-mute" role="status">Resultado: <b class="font-mono text-2xl text-accent">{{ last() }}</b></p> }</section>`,
})
export class Dice {
  ui = inject(Ui); game = inject(Game); dice = ['d4', 'd6', 'd8', 'd10', 'd12', 'd20']; secret = signal(false); last = signal<number | null>(null);
  roll(d: string) { const r = this.game.roll('1' + d, this.secret() && this.ui.role() === 'mestre'); if (r !== undefined) this.last.set(r); }
}

@Component({
  selector: 'page-mesa', imports: [NgTemplateOutlet, Icon, ChatPanel, Dice, Banner, Avatar],
  template: `
    <div class="h-full" [class]="ui.lay() === 'desktop' ? 'grid grid-cols-[260px_1fr_360px]' : ui.lay() === 'tablet' ? 'grid grid-cols-[1fr_340px]' : 'flex flex-col'">
      @if (ui.lay() === 'desktop') { <aside class="overflow-auto border-r border-line bg-surface p-3"><ng-container *ngTemplateOutlet="tokenList" /></aside> }
      @if (ui.lay() !== 'phone') {
        <section class="min-h-0 overflow-auto p-3" aria-label="Mapa de combate">
          <div class="mb-2 flex flex-wrap items-center justify-between gap-2"><h2 class="font-display text-lg font-semibold">Porto de Valdoria</h2>
            <p class="text-xs text-mute">Selecione uma peça e clique numa casa, ou use as setas do teclado.</p></div>
          @if (!webgl) { <app-banner kind="warn">Sem WebGL: o mapa não pôde ser desenhado. A lista de peças em texto continua disponível.</app-banner> }
          <svg viewBox="0 0 800 560" class="w-full rounded-card border border-line bg-field" role="application" aria-label="Mapa em grade de 20 por 14 casas. Use a lista de peças para a versão em texto.">
            <g stroke="currentColor" class="text-line" stroke-width="1">@for (i of cols; track i) { <line [attr.x1]="i * 40" y1="0" [attr.x2]="i * 40" y2="560" /> }@for (j of rows; track j) { <line x1="0" [attr.y1]="j * 40" x2="800" [attr.y2]="j * 40" /> }</g>
            <g class="cursor-pointer">@for (j of rows; track j) { @for (i of cols; track i) { <rect [attr.x]="i * 40" [attr.y]="j * 40" width="40" height="40" fill="transparent" (click)="drop(i, j)" /> } }</g>
            <ellipse cx="560" cy="440" rx="120" ry="60" class="fill-info/30" />
            @if (ui.concept() === '03') {
              <g fill="none" stroke="currentColor" class="text-mute" stroke-width="1" opacity=".5" aria-hidden="true"><ellipse cx="560" cy="440" rx="150" ry="82" stroke-dasharray="2 4" /><ellipse cx="560" cy="440" rx="180" ry="104" stroke-dasharray="2 4" /></g>
              <g transform="translate(748 52)" class="text-ink" aria-hidden="true"><circle r="30" fill="none" stroke="currentColor" stroke-width="1" /><path d="M0-34V34M-34 0H34" stroke="currentColor" stroke-width="1" /><path d="M0-30L7 0 0 30-7 0z" fill="currentColor" opacity=".8" /><text y="-38" text-anchor="middle" class="fill-ink text-[11px] font-bold">N</text></g> }<text x="500" y="445" class="fill-mute text-[13px]">Lago</text>
            @for (t of visibleTokens(); track t.id) {
              <g tabindex="0" role="button" [attr.aria-label]="label(t)" [attr.aria-pressed]="sel() === t.id" class="cursor-pointer outline-none" (click)="sel.set(t.id)" (keydown)="key($event, t)">
                @if (ui.concept() === '03') { <rect [attr.x]="t.x * 40 + 8" [attr.y]="t.y * 40 + 8" width="24" height="24" [attr.transform]="'rotate(45 ' + (t.x * 40 + 20) + ' ' + (t.y * 40 + 20) + ')'" [style.fill]="'rgb(var(--p' + t.c + '))'" [attr.stroke-dasharray]="t.hidden ? '4 3' : null" [attr.stroke]="sel() === t.id ? 'rgb(var(--focus))' : 'rgb(var(--tx))'" [attr.stroke-width]="sel() === t.id ? 3 : 1.5" /> }
                @else if (ui.concept() === '02') { <rect [attr.x]="t.x * 40 + 4" [attr.y]="t.y * 40 + 4" width="32" height="32" rx="4" [style.fill]="'rgb(var(--p' + t.c + '))'" [attr.stroke-dasharray]="t.hidden ? '4 3' : null" [attr.stroke]="sel() === t.id ? 'rgb(var(--focus))' : 'rgb(var(--bg))'" stroke-width="3" /> }
                @else { <circle [attr.cx]="t.x * 40 + 20" [attr.cy]="t.y * 40 + 20" r="17" [style.fill]="'rgb(var(--p' + t.c + '))'" [attr.stroke-dasharray]="t.hidden ? '4 3' : null" [attr.stroke]="sel() === t.id ? 'rgb(var(--focus))' : 'rgb(var(--bg))'" stroke-width="3" /> }
                <text [attr.x]="t.x * 40 + 20" [attr.y]="t.y * 40 + 25" text-anchor="middle" [style.fill]="'rgb(var(--on-p' + t.c + '))'" class="text-[14px] font-bold">{{ t.nome.charAt(0) }}</text>
                @if (t.hidden) { <text [attr.x]="t.x * 40 + 20" [attr.y]="t.y * 40 - 2" text-anchor="middle" class="fill-master text-[11px] font-bold">oculto</text> }
              </g> }
          </svg>
          <p class="sr-only-x" role="status" aria-live="polite">{{ said() }}</p>
        </section>
        <aside class="grid min-h-0 grid-rows-[auto_1fr] overflow-hidden border-l border-line bg-surface">
          <div class="overflow-auto border-b border-line"><app-dice />
            @if (ui.lay() === 'tablet') { <details class="border-t border-line p-3"><summary class="cursor-pointer font-semibold">Peças no mapa (lista em texto)</summary><div class="mt-2"><ng-container *ngTemplateOutlet="tokenList" /></div></details> }</div>
          <app-chat-panel /></aside>
      } @else {
        <div role="tablist" class="flex gap-1 border-b border-line bg-surface p-2">@for (t of tabs; track t[0]) { <button role="tab" class="btn !min-h-[44px] flex-1 !px-2 text-sm" [class.btn-primary]="tab() === t[0]" [attr.aria-selected]="tab() === t[0]" (click)="tab.set(t[0])">{{ t[1] }}</button> }</div>
        <div class="min-h-0 flex-1 overflow-auto">
          @switch (tab()) { @case ('chat') { <app-chat-panel /> } @case ('dados') { <app-dice /> } @case ('pecas') { <div class="p-3"><ng-container *ngTemplateOutlet="tokenList" /><p class="mt-3 text-xs text-mute">No celular a mesa é de consulta: o mapa completo fica para tablet e computador.</p></div> } }
        </div>
      }
    </div>
    <ng-template #tokenList>
      <h2 class="mb-2 font-semibold">Peças no mapa</h2>
      <ul class="grid gap-1">@for (t of visibleTokens(); track t.id) {
        <li class="flex items-center gap-2 rounded-ctl border border-line p-2"><app-avatar [name]="t.nome" [c]="t.c" [size]="26" /><span class="min-w-0 flex-1 text-sm"><b>{{ t.nome }}</b><br /><span class="text-xs text-mute">coluna {{ t.x + 1 }}, linha {{ t.y + 1 }}</span></span>
          @if (t.hidden) { <span class="chip !bg-masterbg !text-master" title="Oculta dos jogadores"><app-icon name="eyeoff" [size]="12" />oculta</span> }
          @if (ui.role() === 'mestre') { <button class="btn !min-h-[36px] !min-w-[36px] !p-1" (click)="game.toggleHidden(t.id)" [attr.aria-label]="(t.hidden ? 'Mostrar ' : 'Ocultar ') + t.nome"><app-icon [name]="t.hidden ? 'eye' : 'eyeoff'" [size]="16" /></button> }</li> }</ul>
    </ng-template>`,
})
export class Mesa {
  ui = inject(Ui); game = inject(Game);
  cols = Array.from({ length: 21 }, (_, i) => i); rows = Array.from({ length: 15 }, (_, i) => i);
  webgl = true; sel = signal<string>('t2'); said = signal(''); tab = signal<'chat' | 'dados' | 'pecas'>('chat');
  tabs: ['chat' | 'dados' | 'pecas', string][] = [['chat', 'Chat'], ['dados', 'Dados'], ['pecas', 'Peças']];
  visibleTokens = computed(() => this.game.tokens().filter((t) => !t.hidden || this.ui.role() === 'mestre'));
  label(t: Token) { return `${t.nome}, coluna ${t.x + 1}, linha ${t.y + 1}${t.hidden ? ', oculta dos jogadores' : ''}`; }
  drop(x: number, y: number) { if (x > 19 || y > 13 || this.ui.offline()) return; this.game.moveToken(this.sel(), x, y); const t = this.game.tokens().find((k) => k.id === this.sel()); if (t) this.said.set(`${t.nome} movida para coluna ${x + 1}, linha ${y + 1}`); }
  key(e: KeyboardEvent, t: Token) {
    const d: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.sel.set(t.id); return; }
    const v = d[e.key]; if (!v || this.ui.offline()) return; e.preventDefault(); this.sel.set(t.id);
    const x = Math.max(0, Math.min(19, t.x + v[0])), y = Math.max(0, Math.min(13, t.y + v[1])); this.game.moveToken(t.id, x, y);
    this.said.set(`${t.nome} movida para coluna ${x + 1}, linha ${y + 1}`);
  }
}

@Component({
  selector: 'page-ficha', imports: [PageHeader, Icon, MasterField, TPipe],
  template: `
    <app-page-header [title]="'Thorin Escudo-de-Pedra'" kicker="{{ 'sheet.title' | t }} · Anão guerreiro, nível 5" sub="Rolar um atributo envia o resultado ao chat da mesa.">
      @if (last()) { <span class="chip !text-base" role="status"><app-icon name="dice" [size]="16" />{{ last() }}</span> }</app-page-header>
    <div class="grid gap-4" [class]="ui.lay() === 'phone' ? '' : ui.lay() === 'tablet' ? 'grid-cols-2' : 'grid-cols-3'">
      <section class="card p-5" [class]="ui.lay() === 'desktop' ? 'col-span-2' : ''"><h2 class="mb-3 text-lg font-semibold">Atributos</h2>
        <div class="grid grid-cols-2 gap-3" [class]="ui.lay() === 'phone' ? '' : 'sm:grid-cols-3'">
          @for (a of attrs; track a[0]) { <div class="rounded-ctl border border-line p-3"><p class="label-caps">{{ a[0] }}</p>
            <p class="font-display text-3xl font-semibold">{{ a[1] }}</p><p class="text-sm text-mute">mod. {{ mod(a[1]) >= 0 ? '+' : '' }}{{ mod(a[1]) }}</p>
            <button class="btn mt-2 w-full" [disabled]="ui.offline()" (click)="roll(a)"><app-icon name="dice" [size]="16" />Rolar</button></div> }</div></section>
      <section class="card grid content-start gap-3 p-5"><h2 class="text-lg font-semibold">Combate</h2>
        <div class="flex items-center justify-between rounded-ctl border border-line p-3"><span>Classe de armadura <span title="Campo calculado" class="text-mute"><app-icon name="formula" [size]="14" class="align-[-2px]" /></span></span><b class="font-display text-2xl">{{ 10 + mod(14) + 4 }}</b></div>
        <div class="flex items-center justify-between rounded-ctl border border-line p-3"><span>Pontos de vida</span><b class="font-display text-2xl">42 / 49</b></div>
        <div class="flex items-center justify-between rounded-ctl border border-line p-3"><span>Iniciativa <app-icon name="formula" [size]="14" class="align-[-2px] text-mute" /></span><button class="btn" [disabled]="ui.offline()" (click)="roll(['Iniciativa', 14])"><app-icon name="dice" [size]="16" />1d20{{ mod(14) >= 0 ? '+' : '' }}{{ mod(14) }}</button></div></section>
      @if (ui.role() === 'mestre') {
        <section class="md:col-span-full"><app-master-field label="master.only"><p><b>Anotações do Mestre sobre Thorin:</b> o martelo da família é, na verdade, a chave da Fortaleza de Cinzas. Thorin ainda não sabe.</p></app-master-field></section> }
    </div>`,
})
export class Ficha {
  ui = inject(Ui); game = inject(Game); last = signal('');
  attrs: [string, number][] = [['Força', 17], ['Destreza', 12], ['Constituição', 14], ['Inteligência', 9], ['Sabedoria', 11], ['Carisma', 8]];
  mod(v: number) { return Math.floor((v - 10) / 2); }
  roll(a: [string, number]) { const m = this.mod(a[1]); const f = `1d20${m >= 0 ? '+' : ''}${m}`; const r = this.game.roll(f); this.last.set(`${a[0]}: ${r}`); }
}

@Component({
  selector: 'page-chatpage', imports: [PageHeader, ChatPanel, Dice],
  template: `<app-page-header title="Chat da sessão" kicker="Mesa" /><div class="card flex h-[60vh] min-h-[360px] flex-col overflow-hidden"><div class="min-h-0 flex-1"><app-chat-panel /></div><div class="border-t border-line"><app-dice /></div></div>`,
})
export class ChatPage {}
