# RPGFree — Briefing visual e telas principais

> **Rascunho para iteração** (2026-11-29). Ponto de partida para **explorar a identidade visual** e desenhar as telas, por exemplo no Claude Design. **Não é um design final.** Descreve **o que cada tela precisa mostrar e permitir**, com as restrições de acessibilidade e de produto. Cores, formas e tipografia estão como **direções a escolher**, não como decisões. Deriva das [personas](../02-engenharia-de-requisitos/personas.md), dos [casos de uso](../02-engenharia-de-requisitos/casos-de-uso.md) e das [regras de negócio](../02-engenharia-de-requisitos/regras-de-negocio.md).

> **Atualização:** as direções A (Grimório moderno) e B (Mesa limpa) evoluíram para os **Conceitos 01 (Grimório moderno) e 02 (Mesa digital)**, descritos em [Identidade visual modular](identidade-visual-modular.md). A direção C (Atlas) segue como o **Conceito 03**, a desenhar para testes. Onde este briefing divergir da identidade visual modular (marca do Texto do mestre, tokens, navegação, telas), vale a **identidade visual modular**.

## 1. Como usar este documento

1. Cole o **briefing geral** (seção 2) no Claude Design para fixar o contexto.
2. Escolha uma **direção de identidade** (seção 4) ou peça variações das três.
3. Gere **uma tela por vez**, na ordem de prioridade (seção 6), colando a **descrição da tela** (seção 7) e, se quiser, o **prompt pronto** (seção 9).
4. Volte com as **perguntas de direção** (seção 10) respondidas, e eu ajusto este documento.
5. Quando a direção se firmar, o resultado vira **sistema de design** (cores, tipografia, componentes) e entra na documentação.

## 2. Briefing geral (para colar)

> **RPGFree** é um programa **gratuito e de código aberto** para **criar mundos de RPG de mesa, organizar campanhas e jogar online**, que cada pessoa **instala e hospeda por conta própria**. Ele funciona no **navegador**. Tem três partes: **Criador de Mundos** (o Mestre escreve personagens, lugares, itens, criaturas, calendário, linha do tempo e árvores genealógicas, ligados por vínculos), **Gestor de Campanhas** (o Mestre publica o mundo e escolhe **o que cada jogador pode ver**) e **Mesa de jogo** (chat, dados, **mapa de combate** com peças, fichas e imagens, em tempo real).
>
> **Quem usa:** o **Mestre** (cria e conduz; perfil leigo ou semi-leigo), o **Jogador** (vê só o que foi liberado; pode ser menor de idade), o **Espectador** (acompanha ao vivo) e o **Administrador** (instala e mantém). Há uma pessoa com **baixa visão** que usa **leitor de tela e teclado**, uma pessoa **idosa** com pouca prática, e uma pessoa que **desiste de softwares confusos** e precisa de **guia passo a passo**.
>
> **Tom:** acolhedor, claro e confiável, com um toque de **aventura**, sem exagero temático. **Não é** um jogo: é uma **ferramenta de criação e de mesa**. O **conteúdo do Mestre** (texto, mapas, imagens) é o protagonista. A interface **cede espaço** a ele.
>
> **Idiomas:** português (Brasil) e inglês. **Temas:** claro e escuro. **Telas:** computador e tablet para criar e jogar; **celular** para consultar, ver ficha e usar o chat.
>
> **Restrições:** **WCAG 2.2 AA** (contraste, foco visível, operação por teclado, alvos de toque confortáveis, nada que dependa só de cor, respeito a "reduzir movimento"). Texto que cresce até 200% sem quebrar. Fontes e ícones **somente com licença livre**. **Sem marcas, logotipos ou iconografia de outros jogos** (por exemplo, nada que lembre o dragão ou o logotipo de D&D).

## 3. Princípios de design

| Princípio | Em prática |
|---|---|
| **O conteúdo do Mestre manda** | Telas limpas, com áreas de leitura e escrita amplas. Cromo discreto. |
| **Segredo sempre visível** | O que é **privado do Mestre** e o que é **visível aos jogadores** têm **marcas distintas e constantes** (rótulo, ícone e cor, nunca só cor). |
| **Sem surpresa para o leigo** | Poucos botões por tela, rótulos em português claro, passo a passo, desfazer, confirmação em ações destrutivas. |
| **Estado sempre claro** | Salvo, sincronizando, offline, reconectando, quem está editando. Sempre dito em texto. |
| **Acessível por padrão** | Teclado completo, foco visível, leitor de tela, contraste alto, sem informação só por cor ou som. |
| **Mesa rápida** | Na mesa, o que se usa a todo instante (dados, chat, mover peça) está a **um clique ou atalho**. |
| **Ferramenta, não jogo** | Estilo próprio e sóbrio. Detalhes de fantasia como **tempero** (ilustrações, ícones, textura leve), não como estrutura. |

## 4. Direções de identidade (escolher ou combinar)

| Direção | Sensação | Cores e formas | Tipografia | Risco |
|---|---|---|---|---|
| **A. Grimório moderno** | Caloroso, de **biblioteca**, mas atual | Neutros quentes (papel, tinta), um acento profundo (azul-noite, vinho ou verde-floresta), cantos suaves, textura de papel muito leve | **Serifada** nos títulos, sem serifa no texto da interface | Ficar "temática demais" ou pesada |
| **B. Mesa limpa** | Ferramenta **neutra e moderna** (como um editor de documentos), com personalidade nos detalhes | Cinzas frios e brancos, **um acento vivo**, cantos médios, muito espaço em branco | Sem serifa humanista, uma só família | Parecer "mais um app de produtividade" |
| **C. Atlas** | **Cartográfico**: mapas, bússolas, linhas finas | Tons de **terra e mar** (areia, ocre, azul-petróleo), linhas finas, ícones de traço | Sem serifa geométrica, números destacados | Cansar visualmente em textos longos |

**Peça variações das três para a mesma tela** (por exemplo, o editor de entidade) e compare.

### Tokens semânticos (independem da direção)

| Papel | Uso | Observação |
|---|---|---|
| **Primária** | Ações principais e foco | Contraste mínimo 4,5:1 sobre o fundo |
| **Privado do Mestre** | Campo **Texto do mestre**, rolagens secretas, tokens ocultos | **Sempre** com ícone de olho riscado. Rótulo **"Texto do mestre"** no campo e **"Só o Mestre"** nos demais itens privados (rolagens, peças) |
| **Visível aos jogadores** | Conteúdo liberado | Ícone de olho e rótulo "Visível a…" |
| **Oculto / não liberado** | Item que o jogador ainda não vê (na visão do Mestre) | Estilo atenuado, ícone de cadeado |
| **Presença** | Cores dos cursores e avatares de quem edita | Paleta distinguível para daltônicos, com **nome** junto |
| **Sucesso, atenção, erro, informação** | Estados do sistema | Ícone **e** texto, nunca só cor |
| **Alerta de exposição** | "Servidor aberto à internet **sem HTTPS**" | Permanente, de alta visibilidade |

**Fundamentos:** escala tipográfica (de 14 a 20 px no corpo, ajustável), espaçamento em múltiplos de 4, **alvos de toque de pelo menos 44 px** em telas de toque (mínimo absoluto 24 px), anéis de foco de 2 a 3 px com alto contraste, **modo claro e escuro** com os mesmos papéis, opção de **fonte para dislexia** e de **mais espaçamento**.

## 5. Estrutura geral do aplicativo

| Zona | Conteúdo |
|---|---|
| **Barra superior** | Logotipo, **busca global** (respeita permissões), contexto atual (Mundo, Campanha ou Mesa), **estado de sincronização**, ajuda, perfil (apelido, tema, idioma, encerrar sessões) |
| **Navegação lateral** | Muda conforme o contexto (abaixo). Colapsável. No celular vira **barra inferior** |
| **Área de trabalho** | Conteúdo principal |
| **Painel de apoio** | Histórico, vínculos, comentários, ficha rápida (abre e fecha) |

| Contexto | Itens de navegação |
|---|---|
| **Início** | Mundos, Campanhas, Próximas sessões |
| **Mundo** (Mestre) | Entidades (por tipo e pastas), Calendário, Linha do tempo, Árvores, Mídia, Histórico e snapshots, Publicar |
| **Campanha** (Mestre) | Visão geral, Participantes e permissões, Mudanças do mundo, Sessões, Mapas, Plugins |
| **Campanha** (Jogador) | O que foi liberado, Minha ficha, Próxima sessão |
| **Mesa** | Mapa, Chat, Fichas, Imagens, Dados |
| **Administração** | Usuários, Plugins, Segurança e sessões, Backups, Acesso à internet, Atualização, Configurações |

**Cada contexto precisa parecer diferente de relance** (Mundo = escrever e planejar; Campanha = administrar; Mesa = jogar), com um **sinal visual** discreto (cor de acento, faixa ou ícone).

## 6. Ordem de prioridade para desenhar

| # | Tela | Por quê |
|:-:|---|---|
| 1 | **Mesa principal** (mapa, chat, dados) | É a identidade do produto e o maior desafio de layout |
| 2 | **Editor de entidade** (Conteúdo e Texto do mestre) | O coração da Parte A e o conceito mais original |
| 3 | **Setup Wizard** | Primeira impressão, teste do leigo |
| 4 | **Início do Mestre** | Porta de entrada do dia a dia |
| 5 | **Visão do Jogador** | Mostra a regra de visão parcial |
| 6 | **Permissões e "ver como jogador"** | Tela mais delicada de segurança e clareza |
| 7 | **Ficha de personagem** | Interface vinda de plugin, com componentes padronizados |
| 8 | **Administração** | Menos visual, mas cheia de avisos |
| 9 | Demais telas (seção 7.3) | Depois da identidade firmada |

## 7. Descrição das telas

Cada tela traz: **objetivo**, **quem usa**, **zonas e conteúdo**, **ações**, **estados** e **pontos de acessibilidade**. As referências **UC**, **RN** e **RF** ligam ao projeto.

### 7.1 Telas prioritárias

#### T1. Mesa principal (Parte C) — *UC-60 a UC-66*
- **Objetivo:** jogar a sessão com tudo à mão.
- **Quem:** Mestre, Jogadores, Espectadores (visão reduzida).
- **Layout (computador/tablet):**
  - **Centro:** **mapa de combate** ocupando a maior área, com a grade, as peças (tokens), zoom e arrasto.
  - **Lateral direita:** **chat** com **abas "Jogadores" e "Espectadores"** (o Jogador só vê a primeira), campo de mensagem e **linha de rolagem de dados** (ex.: `1d20+5`), com histórico de rolagens e destaque ao resultado.
  - **Lateral esquerda (recolhível):** **lista de peças e iniciativa**, minhas **fichas** (um atalho por personagem controlado) e **imagens** compartilhadas.
  - **Barra superior da mesa:** nome da sessão, **quem está presente** (avatares com apelido), estado da conexão, e, para o Mestre, **menu da mesa** (silenciar espectadores, ocultar presença dos espectadores, encerrar sessão).
  - **Barra de ferramentas do mapa:** selecionar, mover, medir (régua, depois do MVP), **ocultar peça** (Mestre), mostrar a grade, zoom.
- **Ações principais:** mover a **minha** peça, **rolar dados** (botões rápidos d4, d6, d8, d10, d12, d20 e campo livre), enviar mensagem, abrir ficha, ver imagem compartilhada. **Mestre:** mover qualquer peça, ocultar peças, **rolar em segredo**, compartilhar imagem, silenciar espectador.
- **Estados:** carregando o mapa (**pré-carga** com progresso), **reconectando** (aviso claro, edições locais guardadas), **conexão perdida há mais de 10 minutos** (tela de revisão), mapa sem WebGL (aviso e **lista de peças** como alternativa), sessão encerrada.
- **Celular:** **modo de consulta**: abas inferiores (**Chat**, **Ficha**, **Dados**, **Mapa em leitura**). O mapa completo é para tablet e computador.
- **Acessibilidade:** **lista de peças com posição em texto** e atalhos de teclado para selecionar, mover (setas, ajustando à grade) e confirmar. **Região de anúncios** para movimentos relevantes (configurável). **Rolagens e mensagens anunciadas** a leitores de tela. Foco visível e ordem de tabulação lógica entre mapa, chat e dados.
- **Identidade:** é a tela mais "viva". Rolagens secretas do Mestre ficam **claramente marcadas** (ícone e rótulo "Só o Mestre"). Resultados de dados com **destaque**, incluindo acertos críticos, sem animações que não possam ser reduzidas.

#### T2. Editor de entidade (Parte A) — *UC-11 a UC-13, UC-17, UC-19*
- **Objetivo:** escrever e organizar um personagem, lugar, item ou criatura.
- **Quem:** Mestre (e jogador com permissão, em campos liberados).
- **Layout:**
  - **Cabeçalho:** **nome completo** e **nome curto** (o apelido usado nos vínculos), **tipo** (com ícone), **pasta** e **tags**, indicador de **salvamento** ("Salvo", "Sincronizando…", "Offline, guardando no navegador"), avatares de **quem está editando** agora.
  - **Corpo, duas áreas de texto bem distintas:**
    - **"Conteúdo"** — o que **pode ser liberado aos jogadores**, com marca "Visível a: *[quem]*" e botão **Liberar…**
    - **"Texto do mestre"** — **privado**, com **ícone de olho riscado** e rótulo **"Texto do mestre"**, em campo separado **abaixo do Conteúdo**, em cor própria (tokens semânticos).
  - **Barra de formatação** do texto rico (títulos, negrito, itálico, listas, citações, imagens).
  - **Campos do tipo** (ex.: idade, localização atual, atributos), com marca de visibilidade por campo quando o plugin define.
  - **Painel de apoio** (recolhível): **vínculos** (onde esta entidade é citada), **histórico de versões** (autor, data, restaurar), comentários.
- **Interações-chave:** digitar `tipo:` abre o **menu de vínculos** (ver T8); cursores coloridos de outros editores com **nome**; **conflito em campo simples** mostra aviso "Fulano alterou este campo".
- **Estados:** novo (vazio, com orientação), **recuperar rascunho** após queda, sem permissão (somente leitura, com explicação), entidade excluída, reconectando.
- **Acessibilidade:** os dois campos de texto têm **títulos e landmarks diferentes**. Anúncios **discretos** de presença ("Maria entrou"), configuráveis. Atalhos para alternar entre Conteúdo e Texto do mestre.
- **Identidade:** deve passar a sensação de **caderno de campanha bem cuidado**. A separação entre **público e privado** é **a assinatura visual do produto**.

#### T3. Setup Wizard — *UC-01, RN-89*
- **Objetivo:** do "acabei de instalar" ao **primeiro mundo**, sem ajuda externa.
- **Quem:** Administrador (geralmente o Mestre), perfil de **baixa confiança técnica**.
- **Passos (uma pergunta por tela, barra de progresso "Passo 2 de 5"):**
  1. **Idioma** e boas-vindas curtas.
  2. **Criar sua conta de Administrador** (usuário, **apelido**, senha com medidor claro e lista do que falta).
  3. **Seu código de recuperação:** exibido **uma única vez**, em **grupos legíveis**, com botões **Copiar** e **Imprimir**, e a **caixa "Guardei meu código"** obrigatória. Texto explicando por quê.
  4. **Como você vai jogar?** Duas escolhas grandes: **"Só neste computador"** e **"Com amigos na minha rede (Wi-Fi de casa)"**, mostrando o **endereço** para copiar. Um link discreto **"Quero jogar com amigos pela internet"** abre o **guia** (com os riscos).
  5. **Primeiros passos:** lista com **Criar meu primeiro mundo**, **Convidar um jogador**, **Fazer um backup**.
- **Estados:** erro de senha (mostra o que falta, sem apagar o resto), porta ocupada (resolve sozinho e **explica em linguagem simples**), voltar (nunca perde o que foi preenchido).
- **Acessibilidade:** **uma ideia por tela**, texto curto, botões grandes, foco no primeiro campo, **mensagens de erro ligadas ao campo**, não depender de cor.
- **Identidade:** **mais calorosa e ilustrada** que o resto. É o primeiro contato.

### 7.2 Telas importantes

#### T4. Início do Mestre — *RN-02, UC-10, UC-30*
- **Zonas:** **Próxima sessão** em destaque (data, campanha, jogadores confirmados, botão **Abrir mesa**), **Meus mundos** (cartões com capa, nº de entidades, última edição), **Minhas campanhas** (cartões com participantes), **Atividade recente** (quem editou o quê).
- **Ações:** **Novo mundo**, **Publicar como campanha**, **Agendar sessão**.
- **Estado vazio:** ilustração e um **único** botão grande "Criar meu primeiro mundo".
- **Observação:** o mesmo usuário pode ser **Mestre em uma campanha e Jogador em outra**: o Início mostra as duas coisas, rotuladas.

#### T5. Visão geral do Mundo — *UC-10, UC-11, RN-107*
- **Zonas:** **árvore de pastas** à esquerda, **lista de entidades** com filtros por **tipo** e **tags**, **busca** em destaque, e **pré-visualização** da entidade selecionada.
- **Ações:** **Nova entidade** (escolha do tipo), mover para pasta, aplicar tags, ver **snapshots**, **Baixar** (backup), **Publicar**.
- **Estados:** mundo vazio (guia de começo), pasta vazia, resultados da busca com destaque.

#### T6. Visão do Jogador — *UC-33, RN-14*
- **Objetivo:** consultar **só o que o Mestre liberou**.
- **Zonas:** **Minha ficha** (atalho), **Mundo liberado** (lista de entidades visíveis, por tipo), **Próxima sessão**, **Novidades** ("O Mestre liberou 'A Taverna do Corvo'").
- **Pontos delicados:** **nunca** mostrar a existência de algo não liberado (sem "conteúdo bloqueado" ou lacunas reveladoras). Vínculos para itens não liberados aparecem como **texto simples**.
- **Estados:** nada liberado ainda ("O Mestre ainda não liberou conteúdo. Volte mais tarde."), sem sessão agendada.
- **Celular:** é o contexto principal do Jogador: **lista simples, leitura confortável**, ficha e chat.

#### T7. Participantes, permissões e "ver como jogador" — *UC-31, UC-32, RF-69*
- **Zonas:** **lista de participantes** com papel (Mestre, Jogador, Espectador), **matriz de permissões** (linhas = entidades ou pastas, colunas = jogadores, células = **Ver** / **Ver e alterar** / **Nada**), **seleção múltipla** e **liberar pasta inteira**.
- **"Ver como…":** um seletor de jogador abre uma **pré-visualização lateral** (ou em tela cheia) com **faixa fixa "Você está vendo como [Nome]"** e botão **Sair**.
- **Avisos:** ao **liberar conteúdo**, texto claro: "O jogador **poderá guardar** o que já viu, mesmo que você retire depois."
- **Estados:** nada liberado (padrão), revogação em andamento, jogador offline.
- **Acessibilidade:** a matriz precisa ser **navegável por teclado** (setas) com **rótulos de linha e coluna** anunciados. Células com **ícone e texto**, não só cor.

#### T8. Menu de vínculos (componente) — *UC-13, RN-07*
- **Comportamento:** ao digitar `tipo:` (por exemplo, `loc:`), abre um **menu** logo abaixo do cursor com entidades do tipo, **filtrando** conforme se digita o **nome curto**. Cada item mostra **ícone do tipo**, **nome curto** e **nome completo**. Última linha: **"Criar nova entidade 'brasil'"**.
- **Depois de escolher:** o texto mostra um **chip** do vínculo (nome curto, ícone do tipo), clicável.
- **Estados:** sem resultados, ambíguo (lista), entidade não liberada (na visão do jogador, o chip vira **texto simples**).
- **Acessibilidade:** padrão de **combobox** (setas, Enter, Esc), anúncio do item atual.

#### T9. Ficha de personagem — *UC-65, RN-21*
- **Natureza:** a ficha **vem do plugin** (ex.: D&D SRD 5.1), montada com **componentes padrão** do sistema: seções, abas, campos numéricos, **barras de recurso** (PV), tabelas (perícias), **botões de rolagem**.
- **Regras visuais:** **campos só do Mestre** (ex.: PV de um NPC) com a marca "Só o Mestre". **Campos calculados** com ícone discreto (fórmula) e valor que **atualiza na hora**. **Botão de rolagem** ao lado de cada perícia e ataque.
- **Estados:** plugin desativado ("Esta ficha usa o plugin X, que está desativado"), campo inválido, cálculo recalculando.
- **Acessibilidade:** componentes **iguais em todos os plugins**, então a acessibilidade é garantida em um lugar só.

#### T10. Painel de Administração — *RN-47, RN-116, RN-117*
- **Seções:** **Resumo** (versão, modo de escuta, HTTPS, último backup), **Usuários** (criar, redefinir acesso, encerrar sessões), **Plugins** (lista com estado e **permissões legíveis** para autorizar), **Segurança e sessões**, **Backups**, **Acesso e rede**, **Atualização**, **Configurações** (janela offline, prazo de sessão, retenção).
- **Elemento crítico:** **faixa de alerta permanente** quando o servidor está **exposto à internet sem HTTPS**, de alta visibilidade e com o **passo para corrigir**.
- **Plugins:** cada plugin mostra **o que pede** em frases simples ("Quer criar tipos de entidade e fichas. Não acessa a internet. Não lê o texto do Mestre.") e botões **Autorizar** e **Bloquear**.
- **Estados:** nada a fazer (resumo tranquilo), alertas ativos, sessão do Administrador prestes a expirar.

### 7.3 Demais telas e componentes

| Tela ou componente | O que precisa | Referência |
|---|---|---|
| **Login** | Usuário, senha, **"Este é um dispositivo compartilhado"**, link de recuperação, mensagem de **espera** após falhas ("Tente de novo em 8 s") | UC-02, RN-84, RN-120 |
| **Recuperação por código** | Campo do código em grupos, depois **nova senha** e **novo código** exibido uma vez | UC-03 |
| **Minhas sessões** | Lista de dispositivos, **Encerrar** e **Encerrar todas** | UC-05 |
| **Publicar campanha (assistente)** | Nome, participantes (criar contas ou escolher), permissões iniciais (**padrão: nada liberado**), resumo e confirmação | UC-30 |
| **Mudanças do mundo** | Lista de entidades alteradas, **diferenças lado a lado** (Conteúdo e Texto do mestre separados), **Aplicar** com aviso de sobrescrita | UC-35 |
| **Linha do tempo e calendário** | Linha horizontal com eventos, zoom por era, editor de calendário (meses, dias, eras) com validação | UC-15, UC-16 |
| **Árvore genealógica** | Grafo familiar com **alternativa em lista hierárquica** navegável por teclado | UC-14 |
| **Histórico e snapshots** | Lista de versões com autor e data, **comparação** e **Restaurar** | UC-17, UC-18 |
| **Baixar e importar backup** | Diálogo de **sobrescrita** com **digitar o nome do objeto** para confirmar, aviso e resultado | UC-20, UC-21 |
| **Plugins na campanha** | Lista de plugins autorizados com **interruptor** por campanha, aviso do que ficará indisponível ao desativar | UC-41 |
| **Visão do Espectador** | Mesa em **leitura**, canal "Espectadores" com campo para escrever, sem ferramentas de edição | UC-60, UC-61 |
| **Agendar e iniciar sessão** | Data, hora, pauta, **conteúdo a levar para a mesa**, presença confirmada | UC-60 |
| **Mensagens de estado** | **Reconectando**, **revisão após queda longa** ("Você ficou offline por 14 min. Revise suas alterações: manter, descartar ou copiar"), **sem permissão**, **erro** com instrução de correção | RN-74 a RN-76 |
| **Licenças e atribuições** | Lista do núcleo, dependências e plugins ativos, com os **textos de atribuição** | RN-119 |
| **Ajuda contextual** | Dicas na própria tela, ícone de **?** com explicação do que cada ação faz, tutoriais reabríveis, ativável e desativável | RN-93 |
| **Estados vazios** | Cada lista vazia tem **ilustração curta**, **uma frase** e **um botão** | todos |

## 8. Componentes que precisam de desenho próprio

| Componente | Observação |
|---|---|
| **Marca "Só o Mestre"** e **"Visível a…"** | Selo pequeno e constante (ícone + texto), usado em campos, rolagens e peças |
| **Chip de vínculo** | Nome curto, ícone do tipo, estado (ativo, não liberado) |
| **Avatar e cursor de presença** | Cor + **nome**, com contraste suficiente sobre o texto |
| **Indicador de sincronização** | Salvo, sincronizando, offline, reconectando, em conflito |
| **Dados e resultados de rolagem** | Cartão de resultado com expressão, soma e destaque, e versão **secreta** |
| **Token (peça do mapa)** | Imagem circular ou quadrada, moldura de **estado** (selecionado, oculto, minha), **nome** ao focar |
| **Diálogo destrutivo** | Texto claro sobre o que será perdido, **digitar o nome** para confirmar em ações graves |
| **Faixa de alerta de segurança** | Exposição sem HTTPS, sessão expirando, backup antigo |
| **Cartões** (mundo, campanha, sessão) | Capa, título, metadados, ação principal |
| **Ícones por tipo de entidade** | Conjunto **coerente e de licença livre**: personagem, local, item, criatura, evento, família |

## 9. Prompts prontos (exemplos para o Claude Design)

**Primeira exploração (identidade):**
> Crie 3 variações de identidade visual para o **RPGFree** (briefing geral colado acima), uma por direção: **A Grimório moderno**, **B Mesa limpa**, **C Atlas**. Para cada uma, mostre: paleta (claro e escuro), tipografia, ícones de tipo de entidade (personagem, local, item, criatura), um cartão de mundo e o **selo "Só o Mestre"**. Todas devem atender **WCAG 2.2 AA**.

**Mesa principal:**
> Desenhe a **tela da Mesa de jogo** do RPGFree para computador: mapa de combate no centro com grade e peças, chat à direita com abas **Jogadores** e **Espectadores**, linha de rolagem de dados com botões d4 a d20, lista de peças e fichas à esquerda, barra superior com presença dos participantes e estado da conexão. Mostre também a **versão celular** em modo consulta (abas Chat, Ficha, Dados). Destaque as **rolagens secretas do Mestre** com o selo "Só o Mestre". Use a direção **[A/B/C]**, tema **[claro/escuro]**.

**Editor de entidade:**
> Desenhe o **editor de entidade** do RPGFree: cabeçalho com nome completo, nome curto, tipo, pasta, tags, indicador de salvamento e avatares de quem edita; corpo com duas áreas de texto muito distintas, **"Conteúdo"** (liberável aos jogadores) e **"Texto do mestre"** (privado, com selo "Só o Mestre"); painel lateral com vínculos e histórico. Mostre o **menu de vínculos** aberto ao digitar `loc:`. Direção **[A/B/C]**.

**Setup Wizard:**
> Desenhe as **5 telas do Setup Wizard** do RPGFree para uma pessoa leiga: idioma, criar conta, **código de recuperação (exibido uma só vez)**, escolha de **como jogar** (só neste computador ou na rede de casa) e **primeiros passos**. Uma ideia por tela, botões grandes, barra de progresso, tom acolhedor, ilustração leve. Direção **[A/B/C]**.

**Permissões e "ver como jogador":**
> Desenhe a tela de **permissões da campanha**: matriz de entidades × jogadores com **Ver / Ver e alterar / Nada**, seleção múltipla, e o modo **"Ver como [jogador]"** com faixa fixa e botão Sair. Inclua o aviso ao liberar conteúdo. Ícone e texto em cada célula, sem depender de cor.

## 10. Perguntas de direção (para você responder e eu ajustar o documento)

1. **Direção de identidade:** A (Grimório), B (Mesa limpa), C (Atlas) ou uma mistura? Alguma referência visual que você goste ou queira evitar?
2. **Tom:** mais **sério e profissional** ou mais **divertido e temático**?
3. **Tema padrão:** claro, escuro ou **seguir o sistema**?
4. **Cor de acento:** alguma preferência (ou **cores a evitar**)?
5. **Logotipo:** o nome é **"RPGFree"**. Quer um **símbolo** além do nome (dado, mapa, bússola, livro, escudo)? Lembre da **política de marca** pendente e de **evitar imagens de outros jogos**.
6. **Ilustração:** estilo **traço simples**, **aquarela**, **gravura** ou **sem ilustração**?
7. **Densidade:** interface **mais arejada** (leigos) ou **mais compacta** (usuários avançados)? Ou ajustável?
8. **Telas:** a ordem de prioridade da seção 6 está boa?
9. **Mobile:** aceita que o **mapa completo** seja só tablet e computador, e o celular seja de consulta?
10. **Fontes e ícones:** só **licenças livres** (por exemplo, OFL, para fontes). Quer que eu liste **conjuntos candidatos** com a licença de cada um?

## 11. Do design ao projeto

Quando a direção estiver firme:
1. Registrar a **identidade** (paleta, tipografia, tokens semânticos) em um documento de **sistema de design**.
2. Criar **requisitos** para o que o design exige (por exemplo, **selo "Só o Mestre"**, **modo para dislexia**, **tema claro e escuro**) e ligá-los às **regras** de acessibilidade (RN-46).
3. Verificar **licenças** de fontes e ícones ([ADR-007](../adr/ADR-007-licenciamento-do-plugin-de-referencia.md), política de dependências).
4. Resolver a **política de marca** do nome e do logotipo (pendência P-14).
5. Alimentar o **M0** (esqueleto de componentes acessíveis) e o **M2** (Wizard e login), que são as primeiras telas a serem construídas.
