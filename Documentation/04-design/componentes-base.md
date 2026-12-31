# Inventário dos componentes base

> Componentes para o **M1** e o **M2**, com estados e acessibilidade. Independe do visual: cores, fontes e cantos vêm dos [tokens](../../src/Client/ui/design-tokens.json), e os papéis de cor estão na [identidade visual](identidade-visual-modular.md#3-papéis-de-cor-tokens). Os problemas que motivam vários itens estão na [revisão do protótipo](revisao-prototipo-m1-m2.md). Nomes em inglês ([ADR-012](../adr/ADR-012-ferramentas-e-convencoes.md), [glossário](../glossario.md#nomes-no-código)).

## 1. Regras para todos

| Tema | Regra | Base |
|---|---|---|
| Cor e texto | Só tokens e localização PT-BR e EN. Nada fixo no componente | RNF-32, ADR-011 |
| Foco | Anel de 2 px, afastamento de 2 px, `--focus`. Nunca removido. Cabeçalhos ou barras fixas não podem cobrir o elemento focado | WCAG 2.4.7 e 2.4.11 |
| Alvo | Mínimo de 44 px | Identidade visual, seção 2 |
| Cor | Todo estado tem ícone ou texto, não só cor | WCAG 1.4.1 |
| Desabilitado | Texto `--mu`, fundo `--sf2`, borda `--bd`, sem efeito de ponteiro. Se o motivo não for óbvio, dizer em texto. Não usar só opacidade | Nielsen 1 |
| Carregando | O controle que disparou mostra o estado, mantém o rótulo e ignora novo clique (`aria-disabled`, sem perder o foco) | Nielsen 1 |
| Sem permissão | O que o papel não usa **não é renderizado**, e o dado não vem do servidor. A explicação em texto é só para perda de permissão durante o uso | RN-14, RN-128, RN-76 |
| Offline | Só o editor promete guardar localmente. Os demais desabilitam o envio e preservam o digitado | RNF-11 |
| Mensagens | O que houve e como resolver, sem jargão | Convenções dos casos de uso, RNF-02 |
| Texto longo | Quebra de linha, sem cortar informação. Testar com textos 40% maiores, nome sem espaços e 320 px | RNF-34, WCAG 1.4.10 e 1.4.12 |
| Movimento e contraste | Respeitar movimento reduzido, mais contraste e `forced-colors` | RF-115, RN-127 |
| Regiões com rolagem | Focáveis por teclado e com nome | WCAG 2.1.1 |

**Comportamento:** o [ADR-011](../adr/ADR-011-estilizacao-do-cliente-web.md) (decisão 6) prevê o Angular CDK e componentes próprios, a confirmar no M0.

## 2. Ações e formulários

| Componente | Estados | Acessibilidade | IDs |
|---|---|---|---|
| `Button` (principal, secundário, perigo) | padrão, hover, foco, pressionado, desabilitado, carregando | `button` real. Só ícone exige nome acessível. Em listas, o nome diz o alvo ("Encerrar sessão do tablet") | RNF-01 |
| `TextField` e `TextArea` | padrão, foco, preenchido, desabilitado, somente leitura, erro, verificando | `label` visível, ajuda e erro em `aria-describedby`, `aria-invalid`, `autocomplete` correto. Erro com ícone e texto em `--dg` | RNF-01 |
| `PasswordField` | os do `TextField`, mais mostrar ou ocultar e requisito atendido ou não | Permite colar e gerenciador de senhas (WCAG 3.3.8). Regra visível antes de digitar. `new-password` ou `current-password` | RF-18, RN-83 |
| `Checkbox`, `Radio`, `RadioGroup` | desmarcado, marcado, foco, desabilitado, erro | Rótulo clicável, `fieldset` e `legend` no grupo | RF-04, RF-26 |
| `Select` | padrão, foco, desabilitado, erro, carregando opções, vazio | Preferir o `select` nativo | RF-85 |
| `FormErrorSummary` | oculto, visível | Recebe o foco no envio com erro e liga a cada campo. Não limpa o que foi digitado | UC-01 FE1 |
| `ConfirmDialog` | aberto, confirmando, erro, offline | Foco preso, Esc cancela, foco volta à origem, foco inicial na opção segura. Perigo nunca é o padrão. Variante com **digitar o nome** | RF-52, RN-39 |

## 3. Estrutura e navegação

| Componente | Estados | Acessibilidade | IDs |
|---|---|---|---|
| `AppShell` | autenticado, sem sessão, carregando, servidor inacessível | Link "Pular para o conteúdo", um `main`, título por rota, foco no `h1` na troca de tela | RF-10 |
| `MainNav` (lateral, superior, celular) | item padrão, atual, foco, menu aberto | `nav` nomeada, `aria-current="page"`. Menu fecha com Esc e devolve o foco. Só itens do papel | RF-116, RN-128 |
| `AccountMenu` | fechado, aberto, saindo, há alterações não sincronizadas | Contém **Sair**. Avisa antes de apagar o cache em dispositivo compartilhado | RF-26, RN-120 |
| `Tabs` | padrão, selecionada, foco | Setas entre abas, `tabpanel` ligado, aba refletida na URL | RNF-01 |
| `Stepper` (Wizard) | atual, concluído, pendente, erro no passo, concluindo | "Passo 2 de 5" em texto, `aria-current="step"`, foco no título. Voltar preserva os dados. O passo do código só avança com a confirmação | RF-02, RF-03, UC-01 |
| `ThemeSwitcher` e `LanguageSwitcher` | navegador, claro, escuro; PT-BR, EN | `RadioGroup` ou `select`. Cada idioma com seu `lang` | RF-115, RNF-15 |

## 4. Estados e avisos

| Componente | Estados | Acessibilidade | IDs |
|---|---|---|---|
| `Notice` | informação, sucesso, atenção, perigo | Ícone e texto. `role="status"` ou `alert` **só quando surge depois** da tela. Aviso fixo é texto comum | RNF-01 |
| `LoadingState` | carregando, demorando | `aria-busy` na região e um só anúncio. Sem animação em movimento reduzido | Nielsen 1 |
| `EmptyState` | primeira vez, sem resultado de busca | Título, explicação e ação seguinte | UC-37 FE1, RF-05 |
| `ErrorState` | falha, tentando de novo, servidor inacessível | O que houve, se os dados estão a salvo e "Tentar de novo" | RNF-11 |
| `UnavailableState` | não encontrado **ou** sem acesso | A **mesma mensagem** nos dois casos, sem nome do recurso | RN-14 |
| `SessionExpiryDialog` | aviso, estendendo, expirada | `alertdialog`, prazo em texto, anúncio sem repetir a cada segundo | RN-81, RN-82, WCAG 2.2.1 |
| `StartupFailure` | falha de migração, banco mais novo | Página simples, sem depender do banco, com o próximo passo | RNF-12, RN-68 |

## 5. Contas e segurança

| Componente | Estados | Acessibilidade | IDs |
|---|---|---|---|
| `RecoveryCodeCard` | gerando, visível, copiado, falha ao copiar, confirmado | Grupos legíveis (cerca de 26 caracteres, ADR-008 6.1), fonte mono, leitura caractere a caractere sob pedido, anúncio de "Copiado". Sair sem confirmar pede confirmação | RF-03, RF-14, RN-48 |
| `LoginForm` | padrão, enviando, credencial inválida, aguardando atraso, muitas tentativas, offline, sessão expirada | Mensagem genérica, contagem sem anúncio contínuo | RF-10, RF-19, RN-84 |
| `SessionList` | carregando, só a atual, várias, encerrando, erro | Lista com dispositivo e data. "Encerrar" e "Encerrar todas" | RF-20, RN-85, UC-05 |
| `DataTable` (contas, registros) | carregando, vazio, filtrado sem resultado, erro, paginado | `caption`, `th` com `scope`, ações nomeadas por linha, rolagem focável | RF-13, RF-113 |

## 6. Editor

| Componente | Estados | Acessibilidade | IDs |
|---|---|---|---|
| `RichTextEditor` e barra de formatação | carregando, vazio, editando, somente leitura, offline, erro, permissão revogada, limite de texto | `textbox` multilinha ligado ao título visível. Barra `toolbar` com setas e `aria-pressed`. Teclado não fica preso (WCAG 2.1.2) | RF-33, RF-34, RN-05 |
| `ContentField` | liberado, não liberado, somente leitura (Jogador) | Visibilidade em texto e ícone | RN-29, RN-15 |
| `GmNotesField` | os do `RichTextEditor` | Olho riscado e **"Texto do mestre"**, abaixo do Conteúdo, com rótulo fixo ao rolar e borda `--gm`. **Não existe** na tela de quem não é Mestre | RF-32, RN-30, RN-130 |
| `SyncStatus` | salvando, sincronizado, salvo só neste aparelho, reconectando, erro ao salvar, revisão pendente, rejeitado | Sempre visível. Anuncia só a mudança relevante, nunca cada tecla | RNF-11, RN-74 |
| `ReviewChanges` | rascunho recuperado, revisão acima de 10 min, rejeitado por permissão | Manter, descartar ou copiar. Nada é apagado sem confirmação | UC-36, RN-75, RN-76 |
| `PresenceList` e cursor | sozinho, outros, desconectado | Nomes em texto, cor `--p*` com `--on-p*`, entradas e saídas agrupadas. Separada por documento | RF-41, RN-17, RN-54 |
| `EntityLink` | disponível, não liberado (Mestre), texto simples (Jogador) | Operável por teclado. "Não liberado" em texto. Sem pista para o Jogador | RF-35, RN-14 (M3) |

**Rascunho local:** gravado a cada alteração, separado por usuário, e apagado ao sair em dispositivo compartilhado (RN-05, RN-30, RN-120). Dentro do editor, o clique num `EntityLink` posiciona o cursor; Ctrl + clique ou Enter abrem.

**Regra de segurança:** o `GmNotesField`, a presença e o histórico não filtram nada no cliente para esconder segredo. O servidor não envia o documento (RF-63, RN-30, RNF-23).

## 7. Testes por componente

Cada componente entra com teste de teclado e verificação automática de acessibilidade (RNF-24), nos temas claro e escuro, em PT-BR e EN. Revisão manual com leitor de tela e zoom de 300% continua necessária (RNF-01).

## 8. Pendente de decisão

| Tema | Situação |
|---|---|
| Fundo atrás de diálogos | Não há token. **Proposta** (não criada): `scrim` preto a 50% nos dois temas, porque nenhum token atual escurece o fundo tanto no claro quanto no escuro |
| Base de comportamento | CDK (ADR-011). O Angular Aria (`@angular/aria`) poderia cobrir abas, menu e barra de ferramentas, mas é dependência nova e precisa de aprovação e checagem de licença |
