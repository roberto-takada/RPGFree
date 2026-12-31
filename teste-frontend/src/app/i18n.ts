import { Pipe, PipeTransform, inject } from '@angular/core';
import { Ui } from './ui';
import { M2 } from './i18n-m2';

// Todo texto da interface vem daqui (RNF-32): o tema nunca carrega texto.
const D: Record<string, [string, string]> = {
  'nav.home': ['Início', 'Home'], 'nav.worlds': ['Mundos', 'Worlds'], 'nav.campaigns': ['Campanhas', 'Campaigns'],
  'nav.table': ['Mesa', 'Table'], 'nav.admin': ['Admin', 'Admin'], 'nav.help': ['Ajuda', 'Help'], 'nav.account': ['Conta', 'Account'],
  'nav.main': ['Navegação principal', 'Main navigation'], 'nav.menu': ['Menu', 'Menu'],
  'session.leave': ['Sair da mesa', 'Leave table'], 'session.bar': ['Barra da sessão', 'Session bar'],
  'master.label': ['Texto do mestre', 'GM text'], 'master.only': ['Só o Mestre', 'GM only'],
  'content.label': ['Conteúdo', 'Content'], 'content.visible': ['Visível aos jogadores com permissão', 'Visible to players with permission'],
  'status.saved': ['Salvo e sincronizado', 'Saved and synced'], 'status.saving': ['Salvando…', 'Saving…'],
  'status.offline': ['Reconectando… suas alterações ficam neste aparelho (até 10 min).', 'Reconnecting… your changes are kept on this device (up to 10 min).'],
  'login.title': ['Entrar', 'Sign in'], 'login.user': ['Usuário', 'Username'], 'login.pass': ['Senha', 'Password'],
  'login.shared': ['Dispositivo compartilhado', 'Shared device'],
  'login.shared.hint': ['Sessão curta (2 h de inatividade) e o cache local é apagado ao sair.', 'Short session (2 h idle); local cache is cleared on exit.'],
  'login.forgot': ['Perdi a senha', 'I lost my password'], 'login.submit': ['Entrar', 'Sign in'],
  'btn.save': ['Salvar', 'Save'], 'btn.cancel': ['Cancelar', 'Cancel'], 'btn.back': ['Voltar', 'Back'], 'btn.next': ['Avançar', 'Next'],
  'btn.open': ['Abrir', 'Open'], 'btn.restore': ['Restaurar padrão', 'Restore default'], 'btn.delete': ['Excluir', 'Delete'],
  'role.master': ['Mestre', 'GM'], 'role.player': ['Jogador', 'Player'], 'role.spectator': ['Espectador', 'Spectator'], 'role.admin': ['Administrador', 'Administrator'],
  'home.title': ['Início', 'Home'], 'home.steps': ['Primeiros passos', 'First steps'],
  'worlds.title': ['Meus mundos', 'My worlds'], 'camp.title': ['Campanhas', 'Campaigns'],
  'panel.title': ['Painel da campanha', 'Campaign panel'], 'view.title': ['Consulta da campanha', 'Campaign view'],
  'perm.title': ['Permissões', 'Permissions'], 'perm.see': ['Ver', 'See'], 'perm.edit': ['Alterar', 'Edit'],
  'perm.asplayer': ['Ver como jogador', 'View as player'],
  'perm.notrelease': ['O Texto do mestre não é liberável.', 'GM text cannot be released.'],
  'table.title': ['Mesa', 'Table'], 'chat.players': ['Jogadores', 'Players'], 'chat.spectators': ['Espectadores', 'Spectators'],
  'chat.send': ['Enviar', 'Send'], 'chat.placeholder': ['Escreva uma mensagem', 'Write a message'],
  'dice.title': ['Rolagem de dados', 'Dice roll'], 'dice.secret': ['Rolagem secreta', 'Secret roll'],
  'sheet.title': ['Ficha', 'Character sheet'], 'prefs.title': ['Preferências de aparência', 'Appearance preferences'],
  'prefs.concept': ['Estilo', 'Style'], 'prefs.theme': ['Tema', 'Theme'], 'prefs.nav': ['Navegação', 'Navigation'], 'prefs.colors': ['Cor de destaque', 'Accent color'],
  'theme.light': ['Claro', 'Light'], 'theme.dark': ['Escuro', 'Dark'], 'theme.system': ['Do navegador', 'Browser'],
  'nav.side': ['Barra lateral', 'Sidebar'], 'nav.top': ['Barra superior', 'Top bar'],
  'lic.title': ['Licenças e atribuições', 'Licenses and attributions'], 'admin.title': ['Administração', 'Administration'],
  'empty.title': ['Nada por aqui ainda', 'Nothing here yet'], 'noaccess': ['Você não tem acesso a esta tela.', 'You do not have access to this screen.'],
  'states.title': ['Estados da interface', 'Interface states'], 'unreleased': ['Oculto, não liberado', 'Hidden, not released'],
  'partial.info': ['Você vê só o que o Mestre liberou.', 'You only see what the GM has released.'],
  'lang': ['Idioma', 'Language'], 'help.on': ['Ajuda contextual', 'Contextual help'],
};
Object.assign(D, M2);
@Pipe({ name: 't', pure: false })
export class TPipe implements PipeTransform {
  private ui = inject(Ui);
  transform(k: string, params?: Record<string, string | number>): string { return tr(k, this.ui.lang(), params); }
}
export function tr(k: string, lang: 'pt' | 'en', params?: Record<string, string | number>): string {
  let s = D[k] ? D[k][lang === 'pt' ? 0 : 1] : k;
  for (const [p, v] of Object.entries(params ?? {})) s = s.replace('{' + p + '}', String(v));
  return s;
}
