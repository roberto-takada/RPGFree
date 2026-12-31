import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Ui } from './ui';
import { Session, Sync } from './session';
import { Game } from './game';
import { Icon } from './shared';

const SCREENS: [string, string][] = [
  ['/landing', 'Landing page externa'], ['/entrar', 'Login'], ['/recuperar', 'Recuperar acesso'], ['/primeiro-acesso', 'Primeiro acesso'], ['/wizard', 'Setup Wizard'],
  ['/falha-inicializacao', 'Falha ao iniciar'], ['/campanhas/editar/seren', 'Editor do Jogador'],
  ['/inicio', 'Início'], ['/mundos', 'Lista de mundos'], ['/mundos/entidades', 'Navegador de entidades'], ['/mundos/editor/valdoria', 'Editor de entidade'],
  ['/campanhas', 'Campanhas'], ['/campanhas/painel', 'Painel da campanha (Mestre)'], ['/campanhas/consulta', 'Consulta da campanha'],
  ['/campanhas/permissoes', 'Permissões e ver como jogador'], ['/mesa', 'Mesa'], ['/ficha', 'Ficha'], ['/chat', 'Chat'],
  ['/conta', 'Minha conta'], ['/conta/aparencia', 'Preferências de aparência'], ['/licencas', 'Licenças e atribuições'],
  ['/admin', 'Administração'], ['/estados', 'Estados da interface'], ['/design', 'Galeria de design e contraste'],
];

@Component({
  selector: 'app-devbar',
  imports: [Icon, RouterLink],
  template: `
    <div class="border-b border-line bg-surface text-sm" role="region" aria-label="Painel de teste (não faz parte do produto)">
      <div class="flex items-center gap-2 px-3 py-1.5">
        <button class="btn !min-h-[36px] !py-1" (click)="ui.devOpen.set(!ui.devOpen())" [attr.aria-expanded]="ui.devOpen()">
          <app-icon name="palette" [size]="16" /> Painel de teste</button>
        <span class="text-mute hidden md:inline">Protótipo de UX/UI baseado na documentação. Não faz parte do produto.</span>
        <a routerLink="/design" class="ml-auto underline text-link">Galeria de design</a>
      </div>
      @if (ui.devOpen()) {
        <div class="grid grid-cols-2 gap-x-3 gap-y-2 border-t border-line px-3 py-2 md:grid-cols-4 xl:grid-cols-8">
          <label class="flex flex-col gap-1"><span class="label-caps">Conceito</span>
            <select class="input !min-h-[36px] !py-1" [value]="ui.concept()" (change)="ui.concept.set($any($event.target).value)">
              <option value="01">01 Grimório moderno</option><option value="02">02 Mesa digital</option><option value="03">03 Atlas (teste)</option></select></label>
          <label class="flex flex-col gap-1"><span class="label-caps">Tema</span>
            <select class="input !min-h-[36px] !py-1" [value]="ui.themePref()" (change)="ui.themePref.set($any($event.target).value)">
              <option value="system">Do navegador</option><option value="light">Claro</option><option value="dark">Escuro</option></select></label>
          <label class="flex flex-col gap-1"><span class="label-caps">Navegação</span>
            <select class="input !min-h-[36px] !py-1" [value]="ui.navPref()" (change)="ui.navPref.set($any($event.target).value)">
              <option value="auto">Padrão do conceito</option><option value="side">Barra lateral</option><option value="top">Barra superior</option></select></label>
          <label class="flex flex-col gap-1"><span class="label-caps">Papel na campanha</span>
            <select class="input !min-h-[36px] !py-1" [value]="ui.role()" (change)="ui.role.set($any($event.target).value)">
              <option value="mestre">Mestre (Marina)</option><option value="jogador">Jogador (Caio)</option><option value="espectador">Espectador (Dona Lúcia)</option></select></label>
          <label class="flex flex-col gap-1"><span class="label-caps">Dispositivo</span>
            <select class="input !min-h-[36px] !py-1" [value]="ui.device()" (change)="ui.device.set($any($event.target).value)">
              <option value="auto">Janela inteira</option><option value="phone">Celular 390×844</option><option value="tablet">Tablet 1194×834</option><option value="desktop">Computador 1920×1080</option></select></label>
          <label class="flex flex-col gap-1"><span class="label-caps">Idioma</span>
            <select class="input !min-h-[36px] !py-1" [value]="ui.lang()" (change)="ui.lang.set($any($event.target).value)">
              <option value="pt">Português</option><option value="en">English</option></select></label>
          <label class="flex flex-col gap-1"><span class="label-caps">Ir para a tela</span>
            <select class="input !min-h-[36px] !py-1" (change)="go($any($event.target).value)">
              <option value="">Escolher…</option>
              @for (s of screens; track s[0]) { <option [value]="s[0]">{{ s[1] }}</option> }</select></label>
          <div class="flex flex-wrap items-end gap-x-3 gap-y-1 text-sm">
            <label class="flex items-center gap-1.5"><input type="checkbox" [checked]="ui.isAdmin()" (change)="ui.isAdmin.set($any($event.target).checked)" />Administrador</label>
            <label class="flex items-center gap-1.5"><input type="checkbox" [checked]="ui.offline()" (change)="ui.offline.set($any($event.target).checked)" />Simular queda</label>
            <label class="flex items-center gap-1.5"><input type="checkbox" [checked]="ui.reduced()" (change)="ui.reduced.set($any($event.target).checked)" />Movimento reduzido</label>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line px-3 py-2">
          <label class="flex items-center gap-2"><span class="label-caps">Dados das listas</span><select class="input !min-h-[36px] !w-auto !py-1" [value]="ui.dataState()" (change)="ui.dataState.set($any($event.target).value)">
            <option value="normal">Normal</option><option value="loading">Carregando</option><option value="error">Erro</option><option value="empty">Vazio</option></select></label>
          <label class="flex items-center gap-1.5"><input type="checkbox" [checked]="ui.sessionOpen()" (change)="ui.sessionOpen.set($any($event.target).checked)" />Sessão de jogo aberta</label>
          <label class="flex items-center gap-1.5"><input type="checkbox" [checked]="ui.saveFail()" (change)="ui.saveFail.set($any($event.target).checked)" />Falha ao salvar</label>
          <label class="flex items-center gap-1.5"><input type="checkbox" [checked]="ui.portBusy()" (change)="ui.portBusy.set($any($event.target).checked)" />Porta ocupada</label>
          <button class="btn !min-h-[36px] !py-1" [disabled]="!ui.offline()" (click)="sync.skip()">Queda de +11 min</button>
          <button class="btn !min-h-[36px] !py-1" (click)="revoke()">Alternar edição do Caio em Seren</button>
          <button class="btn !min-h-[36px] !py-1" (click)="session.simulate()">Aviso de expiração</button>
          <button class="btn !min-h-[36px] !py-1" (click)="firstRun()">Primeira execução</button>
        </div>
      }
    </div>`,
})
export class DevBar {
  ui = inject(Ui); private router = inject(Router); screens = SCREENS;
  sync = inject(Sync); session = inject(Session); private game = inject(Game);
  revoke() { this.game.setPerm('seren', 'caio', 'alt', !this.game.perm()['seren']['caio'].alt); }
  firstRun() { this.sync.clearLocal(); this.ui.configured.set(false); this.ui.loggedIn.set(false); void this.router.navigateByUrl('/wizard'); }
  go(p: string) {
    if (!p) return;
    if (p === '/wizard') { this.firstRun(); return; }
    if (p === '/primeiro-acesso') this.ui.mustChange.set(true); else this.ui.mustChange.set(false);
    if (p === '/campanhas/editar/seren') this.ui.role.set('jogador');
    this.ui.configured.set(true); this.session.start(); void this.router.navigateByUrl(p);
  }
}
