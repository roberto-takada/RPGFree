import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Ui } from './ui';
import { Banner, Icon } from './shared';
import { TPipe } from './i18n';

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

@Component({
  selector: 'page-login', imports: [RouterLink, Banner, TPipe, Icon],
  template: `
    <div class="mx-auto grid min-h-full max-w-md content-center gap-5 px-5 py-8">
      <div class="text-center"><p class="font-display text-3xl font-semibold text-accent">RPGFree</p><p class="mt-1 text-mute">As Crônicas de Valdoria</p></div>
      <form class="card grid gap-4 p-5" (submit)="enter($event)">
        <h1 class="text-2xl font-semibold">{{ 'login.title' | t }}</h1>
        @if (error()) { <app-banner kind="danger">Usuário ou senha incorretos. Aguarde {{ wait() }} s antes de tentar de novo.</app-banner> }
        <label class="grid gap-1"><span class="text-sm font-semibold">{{ 'login.user' | t }}</span><input class="input" autocomplete="username" name="u" [value]="user()" (input)="user.set($any($event.target).value)" /></label>
        <label class="grid gap-1"><span class="text-sm font-semibold">{{ 'login.pass' | t }}</span><input class="input" type="password" autocomplete="current-password" name="p" [value]="pass()" (input)="pass.set($any($event.target).value)" />
          <span class="text-xs text-mute">Mínimo de 8 caracteres.</span></label>
        <label class="flex items-start gap-3"><input type="checkbox" class="mt-1 h-5 w-5" name="s" /><span><span class="font-semibold">{{ 'login.shared' | t }}</span><br /><span class="text-sm text-mute">{{ 'login.shared.hint' | t }}</span></span></label>
        <button class="btn btn-primary" type="submit">{{ 'login.submit' | t }}</button>
        <a routerLink="/recuperar" class="text-center text-sm text-link underline">{{ 'login.forgot' | t }}</a>
      </form>
      <div class="card p-4 text-sm"><p class="label-caps mb-2">Atalhos de teste</p>
        <div class="flex flex-wrap gap-2">
          <button class="btn !min-h-[44px]" (click)="enterAs('mestre')">Entrar como Mestre</button>
          <button class="btn" (click)="enterAs('jogador')">Entrar como Jogador</button>
          <button class="btn" (click)="enterAs('espectador')">Entrar como Espectador</button>
          <a class="btn" routerLink="/primeiro-acesso"><app-icon name="user" [size]="16" />Simular primeiro acesso</a></div></div>
    </div>`,
})
export class Login {
  ui = inject(Ui); private r = inject(Router);
  user = signal(''); pass = signal(''); error = signal(false); wait = signal(0); private fails = 0;
  enter(e: Event) {
    e.preventDefault();
    if (this.pass().length < 8 || !this.user()) { this.fails++; this.wait.set(Math.min(30, 2 ** this.fails)); this.error.set(true); return; }
    this.error.set(false); this.r.navigateByUrl('/inicio');
  }
  enterAs(role: 'mestre' | 'jogador' | 'espectador') { this.ui.role.set(role); this.r.navigateByUrl('/inicio'); }
}

@Component({
  selector: 'page-recuperar', imports: [RouterLink, Banner],
  template: `
    <div class="mx-auto grid min-h-full max-w-md content-center gap-5 px-5 py-8">
      <form class="card grid gap-4 p-5" (submit)="$event.preventDefault(); done.set(true)">
        <h1 class="text-2xl font-semibold">Recuperar acesso</h1>
        <p class="text-mute">Digite o código de recuperação que você guardou. Ele só funciona uma vez, e depois você receberá um novo.</p>
        <label class="grid gap-1"><span class="text-sm font-semibold">Usuário</span><input class="input" /></label>
        <label class="grid gap-1"><span class="text-sm font-semibold">Código de recuperação</span><input class="input font-mono" placeholder="XXXX-XXXX-XXXX-XXXX" /></label>
        @if (done()) { <app-banner kind="ok">Código aceito. Defina uma nova senha e guarde o novo código.</app-banner> }
        <button class="btn btn-primary" type="submit">Continuar</button>
        <a routerLink="/entrar" class="text-center text-sm text-link underline">Voltar ao login</a>
        <app-banner kind="info">Perdeu também o código? Peça ao Administrador para redefinir o seu acesso.</app-banner>
      </form></div>`,
})
export class Recuperar { done = signal(false); }

@Component({
  selector: 'page-primeiro', imports: [RouterLink, Banner, Icon],
  template: `
    <div class="mx-auto grid min-h-full max-w-lg content-center gap-5 px-5 py-8">
      <div class="card grid gap-4 p-5">
        <h1 class="text-2xl font-semibold">Primeiro acesso</h1>
        <p class="text-mute">Sua conta foi criada pelo Mestre. Troque a senha provisória e guarde o código de recuperação.</p>
        <label class="grid gap-1"><span class="text-sm font-semibold">Nova senha</span><input class="input" type="password" /></label>
        <label class="grid gap-1"><span class="text-sm font-semibold">Repita a nova senha</span><input class="input" type="password" /></label>
        <div class="rounded-ctl border border-ctl bg-surface2 p-4"><p class="label-caps">Seu código de recuperação</p>
          <p class="my-2 break-all font-mono text-xl font-medium tracking-wider">K7QM-4WTD-9PXA-2HNE</p>
          <button class="btn" (click)="copied.set(true)"><app-icon name="file" [size]="16" />Copiar</button>
          @if (copied()) { <span class="ml-2 text-sm text-ok" role="status">Copiado.</span> }</div>
        <app-banner kind="warn">Este código aparece <strong>uma única vez</strong>. Guarde em lugar seguro: sem ele e sem a senha, só o Administrador pode redefinir o seu acesso.</app-banner>
        <label class="flex items-center gap-3"><input type="checkbox" class="h-5 w-5" (change)="ok.set($any($event.target).checked)" />Guardei o meu código.</label>
        <a routerLink="/inicio" class="btn btn-primary" [class.opacity-50]="!ok()" [attr.aria-disabled]="!ok()" (click)="!ok() && $event.preventDefault()">Concluir</a>
      </div></div>`,
})
export class PrimeiroAcesso { copied = signal(false); ok = signal(false); }

@Component({
  selector: 'page-wizard', imports: [RouterLink, Banner, Icon],
  template: `
    <div class="mx-auto max-w-2xl px-5 py-8">
      <p class="label-caps">Setup Wizard · passo {{ step() + 1 }} de 4</p>
      <ol class="my-3 flex gap-2" aria-label="Progresso">@for (s of steps; track s; let i = $index) {
        <li class="h-2 flex-1 rounded-chip" [class]="i <= step() ? 'bg-accent' : 'bg-line'" [attr.aria-current]="i === step() ? 'step' : null"></li> }</ol>
      <div class="card grid gap-4 p-5">
        <h1 class="text-2xl font-semibold">{{ steps[step()] }}</h1>
        @switch (step()) {
          @case (0) { <p class="text-mute">Escolha o idioma da interface. Você pode mudar depois.</p>
            <div class="flex gap-3"><button class="btn" [class.btn-primary]="ui.lang() === 'pt'" (click)="ui.lang.set('pt')">Português</button><button class="btn" [class.btn-primary]="ui.lang() === 'en'" (click)="ui.lang.set('en')">English</button></div> }
          @case (1) { <p class="text-mute">Crie a conta do Administrador. Ela gere o servidor, as contas e os plugins.</p>
            <label class="grid gap-1"><span class="text-sm font-semibold">Usuário</span><input class="input" value="joaozinho" /></label>
            <label class="grid gap-1"><span class="text-sm font-semibold">Senha</span><input class="input" type="password" /><span class="text-xs text-mute">Dica: 4 palavras juntas são fáceis de lembrar e difíceis de adivinhar.</span></label> }
          @case (2) { <p class="text-mute">Quem vai jogar com você?</p>
            <label class="card flex cursor-pointer items-start gap-3 p-4"><input type="radio" name="m" checked class="mt-1 h-5 w-5" /><span><strong>Só neste computador</strong><br /><span class="text-sm text-mute">Mais simples. Ninguém mais acessa.</span></span></label>
            <label class="card flex cursor-pointer items-start gap-3 p-4"><input type="radio" name="m" class="mt-1 h-5 w-5" /><span><strong>Na minha rede (Wi-Fi de casa)</strong><br /><span class="text-sm text-mute">Os jogadores entram pelo endereço <span class="font-mono">http://192.168.0.12:5000</span>.</span></span></label>
            <app-banner kind="info">Para jogar com amigos pela internet há um guia no painel de Administração, com os riscos explicados. O Wizard ainda não configura isso.</app-banner> }
          @case (3) { <p class="text-mute">Tudo pronto. Confira e comece.</p>
            <ul class="grid gap-2"><li class="flex gap-2"><app-icon name="check" class="text-ok" />Idioma: {{ ui.lang() === 'pt' ? 'Português' : 'English' }}</li><li class="flex gap-2"><app-icon name="check" class="text-ok" />Administrador criado</li><li class="flex gap-2"><app-icon name="check" class="text-ok" />Acesso configurado</li></ul> }
        }
        <div class="flex justify-between gap-3">
          <button class="btn" [disabled]="step() === 0" (click)="step.set(step() - 1)">Voltar</button>
          @if (step() < 3) { <button class="btn btn-primary" (click)="step.set(step() + 1)">Avançar</button> } @else { <a class="btn btn-primary" routerLink="/inicio">Abrir o RPGFree</a> }
        </div></div></div>`,
})
export class Wizard { ui = inject(Ui); step = signal(0); steps = ['Idioma', 'Administrador', 'Como vão acessar', 'Resumo']; }
