import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Ui } from './ui';
import { Game } from './game';
import { Banner, Icon, MasterField, PageHeader, Avatar } from './shared';
import { TPipe } from './i18n';
import { contrast } from './color';

@Component({
  selector: 'page-inicio', imports: [RouterLink, Icon, Banner, PageHeader, TPipe, Avatar],
  template: `
    <app-page-header [title]="('home.title' | t)" kicker="Olá, {{ game.me().nick }}" sub="Aqui está o que vale fazer agora." />
    @if (ui.helpOn()) { <div class="mb-4"><app-banner kind="info">Dica: use o painel de teste no topo para trocar de papel, conceito, tema e dispositivo e ver como cada tela se adapta.</app-banner></div> }
    <div class="grid gap-4" [class]="ui.lay() === 'phone' ? '' : 'grid-cols-3'">
      <section class="card p-5" [class]="ui.lay() === 'phone' ? '' : 'col-span-2'">
        <h2 class="text-xl font-semibold">{{ 'home.steps' | t }}</h2>
        <ol class="mt-3 grid gap-3">
          @for (s of steps(); track s.t) {
            <li class="flex items-center gap-3 rounded-ctl border border-line p-3">
              <span class="flex h-7 w-7 items-center justify-center rounded-chip" [class]="s.done ? 'bg-ok text-page' : 'border border-ctl text-mute'"><app-icon [name]="s.done ? 'check' : 'chev'" [size]="16" /></span>
              <div class="min-w-0 flex-1"><p class="font-semibold">{{ s.t }}</p><p class="text-sm text-mute">{{ s.d }}</p></div>
              <a [routerLink]="s.to" class="btn">{{ 'btn.open' | t }}</a></li> }</ol></section>
      <section class="card p-5"><h2 class="text-xl font-semibold">Próxima sessão</h2>
        <p class="mt-2 text-3xl font-semibold font-display">Quinta, 20h</p><p class="text-mute">A Aurora de Valdoria · 4 jogadores confirmados</p>
        <div class="mt-3 flex -space-x-1">@for (p of game.people; track p.id) { <app-avatar [name]="p.nick" [c]="p.c" /> }</div>
        <a routerLink="/mesa" class="btn btn-primary mt-4">Entrar na sala de espera</a></section>
    </div>`,
})
export class Inicio {
  ui = inject(Ui); game = inject(Game);
  steps = computed(() => this.ui.role() === 'mestre'
    ? [{ t: 'Criar seu primeiro mundo', d: 'Reúna personagens, locais e itens.', to: '/mundos', done: true },
       { t: 'Publicar como campanha', d: 'Convide jogadores e decida o que eles veem.', to: '/campanhas/painel', done: true },
       { t: 'Conceder permissões', d: 'Por padrão, nada é liberado.', to: '/campanhas/permissoes', done: false },
       { t: 'Marcar a primeira sessão', d: 'Defina o dia e prepare o mapa.', to: '/mesa', done: false }]
    : [{ t: 'Guardar o código de recuperação', d: 'Ele aparece uma única vez.', to: '/primeiro-acesso', done: true },
       { t: 'Ler o que o Mestre liberou', d: 'Sua visão da campanha.', to: '/campanhas/consulta', done: false },
       { t: 'Conferir a sua ficha', d: 'Atributos, perícias e rolagens.', to: '/ficha', done: false }]);
}

@Component({
  selector: 'page-conta', imports: [RouterLink, PageHeader, Banner, Avatar, Icon],
  template: `
    <app-page-header title="Minha conta" kicker="Conta" />
    <div class="grid gap-4" [class]="ui.lay() === 'phone' ? '' : 'grid-cols-2'">
      <section class="card grid gap-3 p-5"><h2 class="text-xl font-semibold">Perfil</h2>
        <div class="flex items-center gap-3"><app-avatar [name]="game.me().nick" [c]="game.me().c" [size]="44" /><div><p class="font-semibold">{{ game.me().nick }}</p><p class="text-sm text-mute">Usuário: {{ game.me().id }}</p></div></div>
        <label class="grid gap-1"><span class="text-sm font-semibold">Apelido</span><input class="input" [value]="game.me().nick" /><span class="text-xs text-mute">Aparece no chat e no histórico. Evite usar o seu nome real.</span></label>
        <button class="btn btn-primary w-fit">Salvar apelido</button></section>
      <section class="card grid gap-3 p-5"><h2 class="text-xl font-semibold">Segurança</h2>
        <p class="text-sm text-mute">Sessões ativas</p>
        <ul class="grid gap-2 text-sm"><li class="flex items-center justify-between gap-2 rounded-ctl border border-line p-3"><span>Este aparelho · Firefox no Linux<br /><span class="text-mute">Agora</span></span><span class="chip">Atual</span></li>
          <li class="flex items-center justify-between gap-2 rounded-ctl border border-line p-3"><span>Tablet · Chrome no Android<br /><span class="text-mute">Há 2 dias</span></span><button class="btn">Encerrar</button></li></ul>
        <button class="btn w-fit">Gerar novo código de recuperação</button></section>
      <section class="card grid gap-3 p-5"><h2 class="text-xl font-semibold">Aparência</h2>
        <p class="text-mute">Estilo, tema, navegação e cor de destaque.</p><a routerLink="/conta/aparencia" class="btn w-fit"><app-icon name="palette" [size]="18" />Abrir preferências</a></section>
      <section class="card grid gap-3 p-5"><h2 class="text-xl font-semibold text-danger">Excluir conta</h2>
        <app-banner kind="warn">Seu conteúdo é mantido como “usuário removido”, sem dados pessoais. Seu apelido permanece no chat. @if (ui.role() === 'mestre') { Como Mestre, você precisa transferir ou fazer backup das suas campanhas antes. }</app-banner>
        @if (ui.role() === 'mestre') { <label class="grid gap-1"><span class="text-sm font-semibold">Transferir campanhas para</span><select class="input"><option>Escolher um Mestre…</option><option>Duda</option></select></label> }
        <label class="grid gap-1"><span class="text-sm font-semibold">Digite o seu usuário para confirmar</span><input class="input" /></label>
        <button class="btn btn-danger w-fit" disabled>Excluir minha conta</button></section>
    </div>`,
})
export class Conta { ui = inject(Ui); game = inject(Game); }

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
