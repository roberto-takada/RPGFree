# Revisão do protótipo: telas do M1 e do M2

> Revisão de 31/12/2026 do protótipo `teste-frontend/` contra o [mapa de telas](identidade-visual-modular.md#9-mapa-das-telas), os [casos de uso](../02-engenharia-de-requisitos/casos-de-uso.md) e o [roadmap](../01-engenharia-de-software/roadmap.md). Só o que falta ou está errado, sem repetir o [relatório do teste](../../teste-frontend/RELATORIO-TESTE.md).

**Método:** a revisão foi feita por leitura do código. Depois, em 31/12/2026, o protótipo foi **corrigido e executado** em Chromium (ver [Situação das correções](#situação-das-correções)). As tabelas abaixo descrevem o protótipo **antes** das correções e continuam valendo como lista de cuidados para a implementação.

**Escopo:** **M1** (editor com Conteúdo e Texto do mestre, presença, queda de conexão) e **M2** (Setup Wizard, login, recuperação, contas, sessões, parâmetros, registros, tema e navegação por papel).

**Gravidade:** **A** impede a tarefa, perde dados ou engana sobre o estado. **M** dificulta ou exclui parte dos usuários. **B** incômodo. Os arquivos citados ficam em `teste-frontend/src/app/`.

## Situação das correções

| Itens | Situação | Observação |
|---|---|---|
| 1 | Corrigido | Estados: sincronizado, salvando, salvo só neste aparelho, sem conexão, erro e revisão pendente. Vale também para a queda real do navegador e sobrevive a recarregar a página |
| 2 a 5, 9 a 13, 16 a 22, 24, 25, 27 a 29 | Corrigidos | O Editor do Jogador recebe uma projeção sem Texto do mestre. No protótipo os dados fictícios continuam no pacote; no produto o filtro é no servidor (RN-30) |
| 6 | **Parcial** | Em PT-BR e EN: Wizard, login, recuperação, primeiro acesso, conta, administração, início, editores e navegação. Continuam só em português: mundos, entidades, campanhas, mesa, ficha, chat, preferências, ajuda, licenças, landing e galerias |
| 7 | Corrigido | Seletor de tema na Conta, **proposta** (lacuna 7) |
| 8 | Corrigido | Aviso 2 minutos antes, com "Continuar conectado". O prazo do aviso é **proposta** (lacuna 5) |
| 14 | Corrigido | Rótulo fixo ao rolar e borda `--gm` no campo |
| 15 | **Parcial** | Barra de formatação, vínculos por teclado e "não liberado" em texto. A sugestão de vínculo ao digitar (UC-13) é do M3 e não foi feita |
| 23 | Corrigido | Título por rota, `aria-current` e foco no título da tela |
| 26 | **Parcial** | Carregando, erro e vazio em mundos, campanhas, contas e registros. As demais telas de dados não têm |

**Propostas implementadas para lacunas** (seção 3), que o dev ainda precisa decidir: trocar senha, sair da conta, seletor de idioma, aviso de expiração e tema na Conta. Nenhum RN ou RF foi criado.

**Achados ao executar**, também corrigidos:

| # | Problema | Lição para a implementação |
|:-:|---|---|
| 30 | No celular, com barra lateral como padrão, o cabeçalho virava uma coluna e a tela estourava na largura (já existia) | Testar as três classes de tela com os dois tipos de navegação |
| 31 | Um clique num vínculo dentro do editor tirava a pessoa da edição | No editor, clique posiciona o cursor. Ctrl + clique ou Enter abrem |
| 32 | Recarregar logo após digitar perdia as últimas teclas do rascunho | Gravar o rascunho local a cada alteração, sem adiar |
| 33 | Na primeira versão da correção, o rascunho do Texto do mestre podia aparecer para outro usuário no mesmo aparelho | Rascunho local sempre separado por usuário (RN-30) |
| 34 | O framework não pode gerenciar os nós dentro de um `contenteditable` | O editor real (TipTap) já é dono do seu conteúdo |

**Verificação:** `npm run build` sem erros e 111 verificações de comportamento em Chromium, sem falhas e sem erros de console nem requisições externas. O pacote inicial passou de 446 kB para 534 kB e agora ultrapassa o limite de **aviso** de 500 kB (o de erro é 1 MB). O **axe não foi executado** (não há cópia no projeto), nem leitor de tela, Firefox, Safari, zoom a 300% ou teste com pessoas.

## 1. Defeitos, por impacto

| # | Grav. | Tela | Problema | Critério | Quem sofre | Correção |
|:-:|:-:|---|---|---|---|---|
| 1 | A | Editor (`pages-mundo.ts:56,97`) | Com a queda simulada, o editor continua mostrando "Salvo e sincronizado": o estado só olha um temporizador | Nielsen 1, RN-05, RNF-11 | Todos | Um único estado de sincronização: salvando, sincronizado, salvo só neste aparelho, erro, revisão pendente |
| 2 | A | Setup Wizard (`pages-acesso.ts:101`) | **Falta o código de recuperação** e a confirmação de que foi guardado (passo 4 do UC-01) | RF-03, RN-48 | Joãozinho | Passo próprio depois da senha, sem como avançar sem confirmar |
| 3 | A | Todo o produto | **Não há como sair da conta.** O único botão de saída é "Sair da mesa" | RF-26, RN-120, Nielsen 3 | Quem usa dispositivo compartilhado | "Sair" no item Conta. Em dispositivo compartilhado, avisar que o cache local será apagado, e se há algo ainda não sincronizado |
| 4 | A | Recuperar acesso (`pages-acesso.ts:64`) | O fluxo para no "Código aceito": sem nova senha, sem novo código, sem aviso das sessões encerradas e sem erro | UC-03, RF-14, RN-35, RN-86 | Caio, Marina | Três passos: validar código, nova senha, mostrar e confirmar o novo código |
| 5 | A | Consulta do Jogador (`pages-campanha.ts:83`, `app.routes.ts:23`) | "Editar" leva a uma rota só de Mestre e o Jogador cai no Início sem explicação. O destino é fixo (`seren`) | UC-34, RF-64, Nielsen 1 e 9 | Caio, Helena | Desenhar o **Editor visto pelo Jogador** (está no mapa), só com o Conteúdo. A PoC do M1 precisa dele para testar a permissão por documento |
| 6 | A | Idioma (`pages-acesso.ts`, `pages-geral.ts`, `pages-admin.ts`) | Escolher English no Wizard não traduz o próprio Wizard, nem recuperação, primeiro acesso, conta e administração: textos fixos. Não há controle de idioma no produto, embora o Wizard diga que dá para mudar depois | RNF-15, RNF-32, RN-124 | Quem usa inglês | Todo texto pela localização. Seletor de idioma no login e na Conta |
| 7 | A | Tema | RF-115 pede **escolha manual** no MVP, mas a única tela com tema é "Preferências de aparência", marcada como pós-MVP | RF-115, RN-127 | Helena, Dona Lúcia | Na Conta, um controle só de tema (navegador, claro, escuro), separado das preferências do RF-120 |
| 8 | A | Sessão do Administrador | Não há aviso antes de expirar, como estender, nem a tela de sessão expirada | UC-02 FE2, RN-81, WCAG 2.2.1 | Helena, Joãozinho | Diálogo de aviso com "Continuar conectado" e, ao expirar, login que volta à tela de origem |
| 9 | M | Primeiro acesso (`pages-acesso.ts:81`) | Sem validação de senha nem de repetição, sem a regra à vista. O código aparece antes de a senha existir e se perde ao sair da tela. Nada impede pular a troca obrigatória | RF-16, RF-18, RN-37, WCAG 3.3.1 e 3.3.4 | Caio, Dona Lúcia | Senha primeiro, código depois. Bloquear as demais rotas até concluir. Confirmar antes de sair |
| 10 | M | Setup Wizard | Sem política de senha, mostrar senha ou erros (FE1). Sem aviso de porta trocada (FE2), copiar endereço, guia de internet (FA1) ou primeiros passos com **backup** e **convite** (passo 7). A rota continua aberta depois de concluído | UC-01, RF-04, RF-05, RN-83 | Joãozinho | Completar o fluxo do UC-01. Depois de haver Administrador, redirecionar para o login |
| 11 | M | Setup Wizard | O passo muda sem mover o foco nem anunciar. Botões de idioma indicam a escolha só por cor. Os rádios não têm `fieldset`. Enter não avança | WCAG 2.4.3, 4.1.2, 1.4.1, 1.3.1 | Helena | Foco no título do passo, grupo de rádios com legenda, formulário por passo |
| 12 | M | Login (`pages-acesso.ts:55`) | Erro não ligado aos campos. Atraso começa na 1ª falha (deve ser na 3ª) e é um número parado. Faltam: enviando, servidor inacessível e "muitas tentativas" (429) | RN-84, ADR-008 6.2, WCAG 3.3.1 e 4.1.3 | Todos | Mensagem genérica com foco nela, contagem visível sem anunciar a cada segundo |
| 13 | M | Qualquer rota | Sem autenticação: toda tela abre sem login. Faltam ida ao login, retorno à tela pedida e ida ao Wizard na primeira execução | RF-10, RN-01, UC-01 | Todos | Guardas de autenticação e de primeira execução (o filtro real é no servidor) |
| 14 | M | Editor | O Conteúdo e o Texto do mestre usam o mesmo preenchimento (`--fld`). Num texto longo, o rótulo rola para fora e a área em edição fica quase igual à do Conteúdo | RN-130, Nielsen 5 | Marina | Rótulo do Texto do mestre fixo no topo enquanto o campo rola, e borda `--gm` no próprio campo |
| 15 | M | Editor (`pages-mundo.ts:68,76`) | Não há barra de formatação. Os vínculos não são alcançáveis por teclado e o cadeado (ainda não liberado) é só visual | RF-33, UC-13, WCAG 2.1.1 e 1.1.1 | Helena | Barra de ferramentas navegável por setas, vínculos operáveis, "não liberado" em texto |
| 16 | M | Editor (`pages-mundo.ts:57`) | A presença não tem nomes acessíveis (`aria-label` em `div` sem papel), o cursor remoto é oculto e entradas e saídas não são anunciadas | UC-19, RN-17, WCAG 1.3.1 e 4.1.3 | Helena | Lista de quem edita, anúncios agrupados e não intrusivos, por documento (RN-54) |
| 17 | M | Editor | O "salvando" e "salvo" é anunciado a cada pausa na digitação | Nielsen 8, WCAG 4.1.3 | Helena | Anunciar só mudança relevante (offline, erro, voltou) |
| 18 | M | Editor | Faltam: recuperar rascunho local, revisão acima de 10 min e edições rejeitadas por perda de permissão | UC-12 FE1, UC-36, RN-75, RN-76 | Caio, Marina | Ver `SyncStatus` e `ReviewChanges` no [inventário](componentes-base.md) |
| 19 | M | Formulários em geral (`shell.ts:29,60`) | O aviso de queda diz que as alterações ficam no aparelho também em contas e parâmetros, onde isso não vale. Login e Wizard não têm aviso nenhum | Nielsen 1 e 5 | Todos | Mensagem por contexto. Fora do editor: desabilitar o envio e manter o que foi digitado |
| 20 | M | Minha conta | Sem "Encerrar todas", sem confirmação nem retorno. Gerar código não pede a senha nem mostra o código. Não há troca de senha | UC-05, UC-06, RF-15, RF-20, RN-86 | Caio | Completar os fluxos. Cada "Encerrar" com nome acessível próprio |
| 21 | M | Administração, Contas (`pages-admin.ts:30`) | "Nova conta" não abre nada. Faltam editar, desativar, ver e encerrar sessões de outro usuário e o fluxo de credenciais temporárias | UC-04 FA1, RF-13, RF-16, RN-85 | Joãozinho, Rafael | Formulário de conta, confirmação e credencial temporária mostrada uma vez |
| 22 | M | Administração, abas (`pages-admin.ts:10`) | `role="tab"` sem `tabpanel`, sem setas do teclado e sem URL | WCAG 4.1.2, Nielsen 3 | Helena | Abas do padrão ARIA (ou links de rota) |
| 23 | M | Navegação (`shell.ts:44,53,67`) | Item atual marcado só visualmente. As rotas não têm título. O foco não se move na troca de tela | WCAG 4.1.2, 2.4.2, 2.4.3 | Helena | `aria-current="page"`, título por rota, foco no `h1` |
| 24 | M | Navegação (`shell.ts:74,100`) | "Mesa" aparece mesmo sem sessão. O menu do celular não fecha com Esc nem devolve o foco | RN-128, RF-116, WCAG 2.1.1 e 2.4.3 | Todos | Item condicionado à sessão. Menu com padrão de botão e menu |
| 25 | M | Botões (`styles.css:107`) | Não há estilo de desabilitado: "Voltar" no passo 1 parece clicável | Nielsen 1 e 5 | Joãozinho, Dona Lúcia | Estado desabilitado próprio e, quando couber, o motivo em texto |
| 26 | M | Listas e telas | Nenhuma tela de dados tem carregando ou falha ao carregar, e mundos, campanhas e contas não têm estado vazio. Os exemplos estão só na galeria de estados | Nielsen 1 e 9 | Joãozinho | Estados por região, com a ação seguinte |
| 27 | B | Início (`pages-geral.ts:32`) | Passos já marcados como feitos e nada para instalação nova. O Espectador recebe os passos do Jogador, inclusive ficha | RF-05, RN-16 | Joãozinho, Dona Lúcia | Passos calculados do estado real e próprios por papel |
| 28 | B | Administração, Parâmetros (`pages-admin.ts:17`) | Expiração sem limites (5 min a 8 h). Salvar sem retorno. Falta a retenção dos registros. A verificação de versões é pós-MVP | RF-85, RF-113, RF-81, RN-115 | Rafael | Validar faixa e unidade, confirmar o salvamento, tirar o que não é do marco |
| 29 | B | Administração, Registros | Sem filtro, paginação, vazio ou ano na data | RF-113, Nielsen 7 | Rafael | Tabela com filtro por usuário e resultado, data completa |

Não há itens de preferência estética nesta lista.

## 2. Telas e estados que o mapa não tem

| Falta | Por que é preciso | Marco |
|---|---|---|
| Falha de migração ou banco de esquema mais novo | O M2 recusa iniciar nesses casos, e o Joãozinho precisa saber o que fazer (RNF-12, RN-68) | M2 |
| Aviso de expiração e sessão expirada | Item 8 | M2 |
| Trocar a própria senha | Item 20 | M2 |
| Sair da conta | Item 3 | M2 |
| Servidor inacessível | Diferente de queda durante a edição | M1 e M2 |

## 3. Lacunas de requisito (decisão do dev)

Nenhum ID novo foi criado.

| # | Lacuna |
|:-:|---|
| 1 | Não há RF nem caso de uso para o usuário **trocar a própria senha**. A RN-86 só diz o que acontece depois |
| 2 | Não há requisito de **sair da conta**. O RF-26 supõe a saída |
| 3 | **Usuário e apelido** não têm regra de tamanho, caracteres nem unicidade |
| 4 | O **UC-01** pede a ajuda contextual ativa (RN-93), mas o RF-08 é Should e está no M8 |
| 5 | Não há requisito de **aviso antes de expirar** a sessão. A WCAG 2.2.1 (nível A) o exige |
| 6 | **Trocar o idioma depois** do Wizard não está em nenhum requisito (só RNF-15) |
| 7 | O mapa de telas não separa o **seletor de tema do MVP** (RF-115) das preferências pós-MVP (RF-120) |

## 4. Não verificado

Axe nas telas novas, leitor de tela real, outros navegadores, zoom a 300%, dispositivos físicos e teste com pessoas.
