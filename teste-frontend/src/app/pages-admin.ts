import { Component, inject, signal } from '@angular/core';
import { Ui } from './ui';
import { Banner, Icon, PageHeader } from './shared';
import { TPipe } from './i18n';

@Component({
  selector: 'page-admin', imports: [PageHeader, Banner, Icon, TPipe],
  template: `
    <app-page-header [title]="'admin.title' | t" kicker="Administrador" />
    <div role="tablist" class="mb-4 flex flex-wrap gap-1 border-b border-line">
      @for (t of tabs; track t[0]) { <button role="tab" class="min-h-[44px] border-b-[3px] px-4 font-semibold" [class]="tab() === t[0] ? 'border-accent text-accent' : 'border-transparent text-mute'" [attr.aria-selected]="tab() === t[0]" (click)="tab.set(t[0])">{{ t[1] }}</button> }</div>
    @switch (tab()) {
      @case ('param') {
        <div class="grid max-w-3xl gap-4">
          <section class="card grid gap-4 p-5"><h2 class="text-lg font-semibold">Parâmetros do sistema</h2>
            <label class="grid gap-1"><span class="font-semibold">Janela offline: {{ win() }} min</span><input type="range" min="5" max="10" [value]="win()" (input)="win.set(+$any($event.target).value)" class="h-11" /><span class="text-sm text-mute">Quanto tempo uma queda de conexão ainda é mesclada sozinha (5 a 10 min).</span></label>
            <label class="grid gap-1"><span class="font-semibold">Expiração da sessão do Administrador (min)</span><input class="input w-32" type="number" value="30" /></label>
            <label class="flex items-start gap-3"><input type="checkbox" class="mt-1 h-5 w-5" /><span><b>Verificar novas versões</b> (no máximo 1 por dia)<br /><span class="text-sm text-mute">Desligado por padrão. Sem telemetria: só consulta a página de releases.</span></span></label>
            <button class="btn btn-primary w-fit">Salvar</button></section></div> }
      @case ('rede') {
        <div class="grid max-w-3xl gap-4">
          <app-banner kind="danger">Este servidor está acessível pela internet <strong>sem HTTPS</strong>. Senhas e conversas podem ser interceptadas. <button class="underline">Configurar HTTPS</button></app-banner>
          <section class="card grid gap-3 p-5"><h2 class="text-lg font-semibold">Como o servidor é acessado</h2>
            <p class="text-mute">Modo atual: <b class="text-ink">Rede local</b> · http://192.168.0.12:5000</p>
            <label class="flex items-center gap-3"><input type="checkbox" class="h-5 w-5" /> Liberar o painel de Administração também fora da rede local <span class="chip !bg-warnbg !text-warn"><app-icon name="warn" [size]="14" />não recomendado</span></label></section>
          <section class="card grid gap-3 p-5"><h2 class="text-lg font-semibold">Guia: jogar com amigos de fora de casa</h2>
            <details class="rounded-ctl border border-line p-3"><summary class="cursor-pointer font-semibold">Opção A · Abrir portas no roteador (guiada)</summary><ol class="mt-2 list-decimal pl-5 text-sm text-mute"><li>Descubra o IP do roteador.</li><li>Encaminhe a porta 5000 para este computador.</li><li>Ative HTTPS para proteger senhas.</li><li>Atenção: operadoras com CGNAT não permitem abrir portas.</li></ol></details>
            <details class="rounded-ctl border border-line p-3"><summary class="cursor-pointer font-semibold">Opção B · Hospedar em um VPS</summary><p class="mt-2 text-sm text-mute">Instale o RPGFree em um servidor alugado. Mais estável e com IP fixo, mas tem custo mensal.</p></details></section></div> }
      @case ('contas') {
        <section tabindex="0" class="card overflow-x-auto p-5"><div class="mb-3 flex items-center justify-between"><h2 class="text-lg font-semibold">Contas</h2><button class="btn btn-primary"><app-icon name="plus" [size]="18" />Nova conta</button></div>
          <table class="w-full min-w-[520px] text-sm"><caption class="sr-only-x">Contas da instância</caption><thead><tr class="label-caps text-left"><th class="py-2">Usuário</th><th>Estado</th><th>Último acesso</th><th></th></tr></thead>
            <tbody>@for (u of users; track u[0]) { <tr class="border-t border-line"><th class="py-2 text-left font-semibold" scope="row">{{ u[0] }}</th><td>@if (u[1] === 'Troca de senha pendente') { <span class="chip !bg-warnbg !text-warn">{{ u[1] }}</span> } @else { {{ u[1] }} }</td><td class="text-mute">{{ u[2] }}</td><td class="text-right"><button class="btn">Redefinir acesso</button></td></tr> }</tbody></table></section> }
      @case ('seg') {
        <section tabindex="0" class="card overflow-x-auto p-5"><h2 class="mb-3 text-lg font-semibold">Registros de segurança (90 dias)</h2>
          <table class="w-full min-w-[520px] text-sm"><caption class="sr-only-x">Tentativas de login</caption><thead><tr class="label-caps text-left"><th class="py-2">Quando</th><th>Usuário</th><th>IP</th><th>Resultado</th></tr></thead>
            <tbody>@for (l of logs; track l[0]) { <tr class="border-t border-line"><td class="py-2">{{ l[0] }}</td><td>{{ l[1] }}</td><td class="font-mono">{{ l[2] }}</td><td><span class="inline-flex items-center gap-1" [class]="l[3] === 'Sucesso' ? 'text-ok' : 'text-danger'"><app-icon [name]="l[3] === 'Sucesso' ? 'check' : 'x'" [size]="14" />{{ l[3] }}</span></td></tr> }</tbody></table></section> }
    }`,
})
export class Admin {
  ui = inject(Ui); tab = signal<'param' | 'rede' | 'contas' | 'seg'>('param'); win = signal(10);
  tabs: ['param' | 'rede' | 'contas' | 'seg', string][] = [['param', 'Parâmetros'], ['rede', 'Acesso e rede'], ['contas', 'Contas'], ['seg', 'Segurança']];
  users = [['marina', 'Ativa', 'Hoje, 19:02'], ['caio', 'Ativa', 'Ontem'], ['duda', 'Troca de senha pendente', 'Nunca'], ['helena', 'Ativa', 'Há 3 dias'], ['lucia', 'Ativa', 'Há 1 semana']];
  logs = [['27/12 19:02', 'marina', '192.168.0.20', 'Sucesso'], ['27/12 18:40', 'caio', '192.168.0.31', 'Falha'], ['27/12 18:41', 'caio', '192.168.0.31', 'Sucesso'], ['26/12 21:15', 'desconhecido', '203.0.113.9', 'Falha']];
}
