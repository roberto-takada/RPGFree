import { inject } from '@angular/core';
import { CanActivateChildFn, CanActivateFn, CanDeactivateFn, Router, Routes } from '@angular/router';
import { Ui } from './ui';
import { Landing, Login, Recuperar, PrimeiroAcesso, Wizard, FalhaInicializacao } from './pages-acesso';
import { Inicio, Conta, Licencas, Ajuda, Estados, Design } from './pages-geral';
import { Mundos, Entidades, Editor, EditorJogador } from './pages-mundo';
import { Campanhas, Publicar, Painel, Consulta, Permissoes } from './pages-campanha';
import { Mesa, Ficha, ChatPage } from './pages-mesa';
import { Aparencia } from './pages-prefs';
import { Admin } from './pages-admin';

// Quem não pode usar uma tela é levado ao início, sem pistas do que existe (RN-14, RN-128).
const only = (...roles: string[]): CanActivateFn => () => { const ui = inject(Ui); return roles.includes(ui.role()) ? true : inject(Router).createUrlTree(['/inicio']); };
const admin: CanActivateFn = () => (inject(Ui).isAdmin() ? true : inject(Router).createUrlTree(['/inicio']));

// Autenticação e primeira execução (RF-10, UC-01). No produto, quem filtra é o servidor.
const auth: CanActivateChildFn = (_route, state) => {
  const ui = inject(Ui); const router = inject(Router);
  if (!ui.configured()) return router.createUrlTree(['/wizard']);
  if (!ui.loggedIn()) return router.createUrlTree(['/entrar'], { queryParams: { volta: state.url } });
  if (ui.mustChange() && state.url !== '/primeiro-acesso') return router.createUrlTree(['/primeiro-acesso']);
  return true;
};
const configured: CanActivateFn = () => (inject(Ui).configured() ? true : inject(Router).createUrlTree(['/wizard']));
const firstRun: CanActivateFn = () => (inject(Ui).configured() ? inject(Router).createUrlTree(['/entrar']) : true);
const table: CanActivateFn = () => (inject(Ui).sessionOpen() ? true : inject(Router).createUrlTree(['/inicio']));
const leave: CanDeactivateFn<{ canLeave(): boolean }> = (c) => c.canLeave();

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'inicio' },
  { path: 'landing', component: Landing }, { path: 'entrar', component: Login, canActivate: [configured] },
  { path: 'recuperar', component: Recuperar, canActivate: [configured], canDeactivate: [leave] },
  { path: 'wizard', component: Wizard, canActivate: [firstRun], canDeactivate: [leave] },
  { path: 'falha-inicializacao', component: FalhaInicializacao },
  { path: '', canActivateChild: [auth], children: [
  { path: 'primeiro-acesso', component: PrimeiroAcesso, canDeactivate: [leave] },
  { path: 'inicio', component: Inicio },
  { path: 'mundos', component: Mundos, canActivate: [only('mestre')] },
  { path: 'mundos/entidades', component: Entidades, canActivate: [only('mestre')] },
  { path: 'mundos/editor/:id', component: Editor, canActivate: [only('mestre')] },
  { path: 'campanhas', component: Campanhas },
  { path: 'campanhas/publicar', component: Publicar, canActivate: [only('mestre')] },
  { path: 'campanhas/painel', component: Painel, canActivate: [only('mestre')] },
  { path: 'campanhas/permissoes', component: Permissoes, canActivate: [only('mestre')] },
  { path: 'campanhas/consulta', component: Consulta, canActivate: [only('jogador', 'espectador')] },
  { path: 'mesa', component: Mesa, canActivate: [table] }, { path: 'ficha', component: Ficha }, { path: 'chat', component: ChatPage },
  { path: 'campanhas/editar/:id', component: EditorJogador, canActivate: [only('jogador')] },
  { path: 'conta', component: Conta }, { path: 'conta/aparencia', component: Aparencia },
  { path: 'licencas', component: Licencas }, { path: 'ajuda', component: Ajuda },
  { path: 'admin', component: Admin, canActivate: [admin] },
  { path: 'estados', component: Estados }, { path: 'design', component: Design },
  ] },
  { path: '**', redirectTo: 'inicio' },
];
