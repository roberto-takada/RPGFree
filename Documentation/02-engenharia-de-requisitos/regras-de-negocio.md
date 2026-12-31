# RPGFree — Regras de Negócio

> **Versão consolidada 1.0** (2026-11-29). Catálogo único e atualizado das regras de negócio (RN). Cada regra aparece **uma vez**, na sua **última versão** aceita. A evolução das decisões está no histórico do git.
> Tecnologia e parâmetros finos ficam nos [ADRs](../adr/README.md). Os requisitos que implementam as regras estão em [Requisitos funcionais](requisitos-funcionais.md) e [Requisitos não funcionais](requisitos-nao-funcionais.md). O rastreio completo está em [Rastreabilidade](rastreabilidade.md).

## Como ler

| Campo | Significado |
|---|---|
| **ID** | Identificador estável **RN-nn**. Nunca é reaproveitado. Regras novas recebem o próximo número. |
| **Prioridade** | **M** Must, **S** Should, **C** Could (MoSCoW). |
| **Fase** | **MVP** (entra no primeiro lançamento), **Pós-MVP** (planejada logo depois) ou **Futuro** (sem data). |
| **Origem** | Onde a decisão foi tomada: Rodadas 1 a 4, Personas, Casos de uso, Domínio ou o ADR correspondente. |

**Convenções:** *Mestre*, *Jogador* e *Espectador* são papéis **por campanha**. *Administrador* é papel **do sistema**. *Texto do mestre* e *Conteúdo* são os dois campos de texto de toda entidade. Termos em [Glossário](../glossario.md).

## Resumo

| Categoria | Regras |
|---|---:|
| [1. Visão, escopo e princípios](#1-visão-escopo-e-princípios) | 9 |
| [2. Contas, papéis e acesso](#2-contas-papéis-e-acesso) | 24 |
| [3. Parte A: mundos e conteúdo](#3-parte-a-mundos-e-conteúdo) | 14 |
| [4. Backup, importação e publicação](#4-backup-importação-e-publicação) | 10 |
| [5. Parte B: campanhas e permissões](#5-parte-b-campanhas-e-permissões) | 15 |
| [6. Colaboração e tempo real](#6-colaboração-e-tempo-real) | 11 |
| [7. Parte C: mesa de jogo](#7-parte-c-mesa-de-jogo) | 10 |
| [8. Plugins](#8-plugins) | 9 |
| [9. Instalação, acesso e rede](#9-instalação-acesso-e-rede) | 12 |
| [10. Atualizações](#10-atualizações) | 11 |
| [11. Qualidade, privacidade e acessibilidade](#11-qualidade-privacidade-e-acessibilidade) | 5 |
| **Total** | **130** |

## 1. Visão, escopo e princípios

| ID | Regra | Pri. | Fase | Origem |
|---|---|:-:|:-:|---|
| **RN-20** | A **performance da mesa** é critério de qualidade prioritário. | M | MVP | Rodada 1 |
| **RN-23** | O modelo padrão é **self-hosted com dados locais**. O Mestre pode fazer deploy em nuvem (VPS). | M | MVP | Rodada 1 |
| **RN-24** | **Web + servidor** são o único Must de plataforma. Mobile e desktop são Should, mas a arquitetura deve considerá-los. | M | MVP | Rodada 1 |
| **RN-26** | O conteúdo distribuído é **próprio** ou de licença aberta compatível (OGL/CC BY ou similares). Não se distribui conteúdo proprietário. | M | MVP | Rodada 1, ADR-007 |
| **RN-27** | **Sem comunidade nem marketplace** por ora (Could), para evitar a carga de segurança, LGPD e moderação. Catálogo de plugins só depois de versões estáveis. | C | Futuro | Rodada 1, ADR-004 |
| **RN-28** | **IA generativa** é possibilidade futura e **não faz parte** do escopo atual. | C | Futuro | Rodada 1 |
| **RN-91** | A **importação de conteúdo de outras ferramentas** está **fora do MVP**. Quando entrar, será extensão (plugin), com Markdown ou texto como primeiro formato. | C | Futuro | Personas |
| **RN-124** | A interface é desenvolvida **em português (Brasil) e em inglês desde o início**. Outros idiomas só depois de uma versão estável com as Partes A, B e C. | M | MVP | Rodada 1 |
| **RN-125** | O projeto é **open source** sob **GNU GPL v3 ou posterior**, **gratuito** e **sem assinatura**. No máximo, um sistema de **doações** (Could). | M | MVP | Rodada 1, ADR-007 |

## 2. Contas, papéis e acesso

| ID | Regra | Pri. | Fase | Origem |
|---|---|:-:|:-:|---|
| **RN-1** | O acesso exige **login**. Cada conta mantém seus próprios dados. | M | MVP | Rodada 1 |
| **RN-2** | Os papéis são **Administrador** (escopo do sistema) e **Mestre, Jogador e Espectador** (escopo da campanha). Uma mesma conta pode acumular papéis. Criador de conteúdo é Could. | M | MVP | Rodadas 1 e 3 |
| **RN-3** | O papel de Mestre, Jogador ou Espectador é definido **por campanha**, não globalmente. | M | MVP | Rodada 1 |
| **RN-33** | O **Mestre** cria as contas dos jogadores e espectadores de suas campanhas, definindo usuário e senha inicial. O **Administrador** pode criar e gerir qualquer conta. **Convites** são evolução posterior. | M | MVP | Rodadas 2 e 3 |
| **RN-34** | Cada usuário possui um **código de recuperação**, conhecido apenas por ele. | M | MVP | Rodada 2 |
| **RN-35** | Usar o código de recuperação o **invalida**. O usuário define **nova senha** e **novo código** no mesmo fluxo. | M | MVP | Rodada 2 |
| **RN-36** | O código de recuperação é **descartável e não recuperável**. O sistema guarda apenas o **hash**. | M | MVP | Rodada 2 |
| **RN-37** | Se o usuário perder senha e código, o **Administrador** redefine o acesso com credenciais temporárias, e o usuário é obrigado a definir nova senha e novo código no primeiro acesso. Nenhum papel enxerga senhas ou códigos de outro usuário. | M | MVP | Rodadas 2 e 3 |
| **RN-47** | O **Administrador** gerencia o sistema: usuários, plugins, atualizações, backups da instância e configurações. | M | MVP | Rodada 3 |
| **RN-48** | O código de recuperação é exibido **uma única vez**, no momento da geração, com orientação para guardá-lo fora do sistema. | M | MVP | Rodada 3 |
| **RN-49** | O **próprio usuário** ou o **Administrador** pode gerar um novo código de recuperação, o que invalida o anterior. | M | MVP | Rodada 3 |
| **RN-80** | Se o Administrador perder senha e código, o resgate é por **comando local no servidor** (acesso ao servidor). O comando gera credenciais temporárias, com troca obrigatória no primeiro acesso. | M | MVP | Rodada 4 |
| **RN-81** | A **sessão do Administrador expira** por inatividade: padrão **30 minutos**, configurável (5 min a 8 h). | M | MVP | Rodada 4, ADR-008 |
| **RN-82** | As sessões de Mestre, Jogador e Espectador **não expiram por inatividade**, mas têm **limite absoluto de 90 dias**. | M | MVP | Rodada 4, ADR-008 |
| **RN-83** | **Política mínima de senha:** 8 a 128 caracteres e rejeição das senhas comuns (lista embutida das 10.000 mais comuns, e senha igual ao usuário ou apelido). | M | MVP | Rodada 4, ADR-008 |
| **RN-84** | Sem bloqueio de contas. Há **atraso progressivo** entre tentativas de login malsucedidas, por par (conta, origem), com teto de 60 s (parâmetros no ADR-008, seção 6.2). | M | MVP | Rodada 4, ADR-008 |
| **RN-85** | Todo usuário pode **ver e encerrar suas sessões ativas**. O Administrador pode encerrar as de qualquer usuário. | M | MVP | Rodada 4 |
| **RN-86** | Trocar a senha ou gerar novo código **encerra as demais sessões** do usuário. | M | MVP | Rodada 4 |
| **RN-92** | **Jogador sem conta própria** está fora do escopo inicial (vale RN-01). Evolução prevista: **conta de convidado temporária** criada pelo Mestre. | C | Futuro | Personas |
| **RN-98** | Ao **excluir uma conta**, o sistema **anonimiza** o usuário: anotações e contribuições passam a constar como "usuário removido", os dados pessoais são apagados, e as mensagens de chat **mantêm o apelido vigente**. | M | MVP | Casos de uso |
| **RN-99** | Um **Mestre dono de campanhas não pode excluir a conta** sem antes **transferir as campanhas a outro Mestre** ou **baixar o backup** delas. | M | MVP | Casos de uso |
| **RN-100** | Cada usuário tem um **apelido** exibido aos demais, **alterável**, com efeito **retroativo**. O sistema orienta a não usar o nome real. | M | MVP | Casos de uso |
| **RN-120** | No login, o usuário pode marcar **"dispositivo compartilhado"**: a sessão expira em **2 h de inatividade** ou **12 h no total** (configurável), o navegador não guarda a sessão além disso, e o **cache local** é apagado ao sair. | M | MVP | ADR-008 |
| **RN-128** | A **navegação principal** mostra **só os itens que o papel do usuário usa**, sem revelar o que ele não pode acessar (RN-14). Durante a sessão, a **barra da sessão** traz sempre o botão **"Sair da mesa"**, que volta à navegação principal. | M | MVP | Design |

## 3. Parte A: mundos e conteúdo

| ID | Regra | Pri. | Fase | Origem |
|---|---|:-:|:-:|---|
| **RN-4** | Um **mundo** pertence a um ou mais Mestres e contém entidades (personagens, locais, itens, criaturas), calendário, linha do tempo e árvores genealógicas. | M | MVP | Rodada 1 |
| **RN-5** | O editor de texto é **rich text**, estilo "docs", com **salvamento em cache local** para não perder conteúdo. | M | MVP | Rodada 1 |
| **RN-6** | Toda entidade possui **nome completo** e **nome curto**. | M | MVP | Rodada 1 |
| **RN-7** | Digitar `tipo:nomecurto` (ex.: `localizacao:brasil`) cria um **vínculo** navegável que exibe o nome curto da entidade referenciada. | M | MVP | Rodada 1 |
| **RN-8** | Os vínculos são **referências vivas**, feitas pelo identificador da entidade: alterar a entidade (ou seu nome curto) reflete onde ela é citada. | M | MVP | Rodada 1, Domínio |
| **RN-29** | Toda entidade possui dois campos de texto distintos: **Conteúdo** (liberável) e **Texto do mestre** (privado). | M | MVP | Rodada 2 |
| **RN-32** | O **calendário** é definido por cada mundo (unidades de tempo, nomes e eras customizáveis) e referenciado pela linha do tempo. | M | MVP | Rodada 2 |
| **RN-41** | Páginas e entidades mantêm **histórico de alterações** (quem, quando, o quê), com possibilidade de restaurar versões. | M | MVP | Rodada 2 |
| **RN-42** | **Snapshots** do mundo (e da campanha) podem ser criados, manual e automaticamente, e restaurados. | M | MVP | Rodada 2 |
| **RN-77** | O histórico registra **versões legíveis** (por intervalo ou sessão de edição), não cada tecla. | M | MVP | Rodada 4 |
| **RN-101** | Uma campanha pode ter **vários Mestres** com os mesmos poderes, e um mundo pode ter **vários donos**. Todos os Mestres veem o Texto do mestre uns dos outros. | M | MVP | Domínio |
| **RN-104** | **Todo tipo de entidade**, inclusive os de plugin, possui obrigatoriamente o campo **Texto do mestre**, gerido pelo núcleo. | M | MVP | Domínio |
| **RN-107** | A organização das entidades no MVP é por **tipo, pastas e tags**. Organizar por **relações** é o estado final desejado, fora do MVP. | M | MVP | Domínio |
| **RN-108** | **Retenção de versões:** a mais recente é sempre mantida. As antigas ficam até **X dias** ou **Y versões** (padrão 180 dias e 100 por entidade), as mais antigas apagadas primeiro, configurável pelo Administrador. Versões referenciadas por snapshot **não são podadas**. Antes de uma poda grande, o sistema mostra o que será apagado e pede confirmação. | M | MVP | ADR-002, ADR-008 |

## 4. Backup, importação e publicação

| ID | Regra | Pri. | Fase | Origem |
|---|---|:-:|:-:|---|
| **RN-9** | Um mundo pode gerar **várias campanhas independentes** (1 mundo : N campanhas). | M | MVP | Rodada 1 |
| **RN-10** | **Baixar** gera um `.zip` local de backup, em formato **documentado, versionado e importável**. | M | MVP | Rodadas 1 e 2 |
| **RN-11** | **Publicar** cria uma campanha a partir de um mundo, adicionando jogadores com permissões definidas. | M | MVP | Rodada 1 |
| **RN-12** | Publicar gera um **snapshot independente**: alterar o mundo não altera campanhas já publicadas, e vice-versa. | M | MVP | Rodada 2 |
| **RN-38** | **Importar** substitui **o objeto correspondente ao backup** (mundo, campanha, instância) e não afeta os demais. | M | MVP | Rodada 3 |
| **RN-39** | Antes de importar, o sistema avisa da sobrescrita e exige **confirmação explícita** (o usuário digita o nome do objeto). | M | MVP | Rodadas 2 e UC |
| **RN-40** | O servidor cria um **snapshot antes e outro depois** da importação, para permitir reverter. | M | MVP | Rodada 2 |
| **RN-50** | O backup identifica o **tipo do objeto** e a **versão do formato**. O sistema recusa tipos incompatíveis com o alvo. | M | MVP | Rodada 3 |
| **RN-51** | O Administrador pode **baixar e importar a instância inteira** (usuários, mundos, campanhas, configurações e plugins ativos). | M | MVP | Rodadas 3 e 4 |
| **RN-109** | O **backup automático da instância** é escolha do Administrador (opt-in), com pasta e frequência configuráveis (padrão sugerido: diário, 7 mantidos). Os backups pré-migração e pré-atualização são obrigatórios e independentes. | S | MVP | ADR-002, ADR-008 |

## 5. Parte B: campanhas e permissões

| ID | Regra | Pri. | Fase | Origem |
|---|---|:-:|:-:|---|
| **RN-13** | Uma campanha tem um ou mais jogadores e, opcionalmente, espectadores. | M | MVP | Rodada 1 |
| **RN-14** | **Visão parcial:** o jogador só vê o que o Mestre liberou. Conteúdo não liberado não vaza pela interface, API, busca, vínculos ou eventos de tempo real. | M | MVP | Rodada 1 |
| **RN-15** | O Mestre concede, por jogador e por conteúdo, permissão de **ver** e opcionalmente de **alterar**. | M | MVP | Rodada 1 |
| **RN-16** | O **Espectador** não edita conteúdo, vê **apenas o que está ao vivo** e participa do chat dos espectadores. | M | MVP | Rodadas 1 e 5 |
| **RN-30** | O **Texto do mestre** é visível **apenas aos Mestres**. Nunca aparece a jogadores ou espectadores, nem em busca, vínculos, API, histórico, exportação para jogadores ou eventos. | M | MVP | Rodada 2 |
| **RN-31** | A visibilidade do **Conteúdo** depende da permissão concedida pelo Mestre (RN-14, RN-15). | M | MVP | Rodada 2 |
| **RN-43** | Alterações feitas por jogadores respeitam as permissões concedidas e ficam registradas no histórico. | M | MVP | Rodada 2 |
| **RN-55** | As alterações da campanha **nunca voltam** para o mundo de origem. | M | MVP | Rodadas 3 e 4 |
| **RN-56** | O Mestre traz mudanças do mundo para a campanha **entidade por entidade**, com diferenças visíveis e confirmação, sem recarregar a campanha. | S | MVP | Rodada 4 |
| **RN-78** | Aplicar uma entidade do mundo à campanha **sobrescreve** a versão da campanha, com aviso e confirmação, e preserva a anterior no histórico. | S | MVP | Rodada 4 |
| **RN-79** | **Texto do mestre** e **Conteúdo** são campos distintos também na sincronização mundo → campanha. | S | MVP | Rodada 4 |
| **RN-102** | Um Jogador pode controlar **vários personagens**, com um **principal**. Cada personagem tem ficha e token próprios. | M | MVP | Domínio |
| **RN-105** | O **último Mestre** de uma campanha não pode ser removido nem se remover sem antes transferir o papel. | M | MVP | Domínio |
| **RN-111** | Esquemas de plugin podem declarar **visibilidade por campo** (`mestre` ou `todos`). O núcleo filtra no servidor, inclusive em histórico, busca e eventos. | M | MVP | ADR-004 |
| **RN-130** | O **Texto do mestre** é sempre marcado com o ícone de **olho riscado** e o rótulo **"Texto do mestre"**, na cor própria do Mestre (diferente do conteúdo normal e do destaque), em **campo separado abaixo do Conteúdo**. A mesma marca é gerada pelo núcleo nos campos de plugin com visibilidade `mestre`. O vínculo para o que o jogador não vê aparece como **texto simples** (RN-14). | M | MVP | Design |

## 6. Colaboração e tempo real

| ID | Regra | Pri. | Fase | Origem |
|---|---|:-:|:-:|---|
| **RN-17** | A edição é **colaborativa em tempo real**, com **cursores e presença** dos participantes. | M | MVP | Rodadas 1 a 3 |
| **RN-52** | O tempo real vale também para o **mapa de combate** (movimentação de tokens e marcações). | M | MVP | Rodada 3 |
| **RN-53** | A sincronização em tempo real **respeita as permissões**: ninguém recebe, por eventos, dados que não pode ver. | M | MVP | Rodada 3 |
| **RN-54** | O Texto do mestre **não participa de cursores ou presença** para quem não pode vê-lo. | M | MVP | Rodada 3 |
| **RN-71** | **Textos e campos longos** usam estrutura que **converge automaticamente** (CRDT, Yjs). | M | MVP | Rodada 4, ADR-003 |
| **RN-72** | **Campos simples** seguem **"último a escrever vence"**, com aviso a quem foi sobrescrito e valor anterior no histórico. | M | MVP | Rodada 4 |
| **RN-73** | No **mapa**, o **servidor é a autoridade**: decide o estado final (tokens, marcações) e o difunde por eventos. | M | MVP | Rodada 4 |
| **RN-74** | Após queda de conexão, o cliente **mescla automaticamente** se a desconexão durou até **10 minutos** (padrão, configurável de 5 a 10). | M | MVP | Rodada 4 |
| **RN-75** | Acima da janela, o sistema **não mescla**: mostra as alterações locais para **revisão** (manter, descartar ou copiar). | M | MVP | Rodada 4 |
| **RN-76** | Ao reconectar, o servidor **revalida as permissões** antes de aceitar edições. Permissão retirada rejeita as edições e informa o usuário. | M | MVP | Rodada 4 |
| **RN-110** | O Mestre pode **ocultar a presença dos espectadores** para os jogadores (por campanha ou sessão). | M | MVP | ADR-003 |

## 7. Parte C: mesa de jogo

| ID | Regra | Pri. | Fase | Origem |
|---|---|:-:|:-:|---|
| **RN-18** | O Mestre "puxa" conteúdo da campanha para uma **sessão agendada** e o usa na mesa. | M | MVP | Rodada 1 |
| **RN-19** | A mesa é online e inclui **chat em tempo real, rolagem de dados, mapa de combate com tokens, handouts de imagem e fichas** de personagens e NPCs. | M | MVP | Rodadas 1 e 2 |
| **RN-87** | O chat tem **dois canais**. O **Espectador** lê os dois e escreve só no canal dos espectadores. O **Jogador** lê e escreve só no canal dos jogadores. O **Mestre** acompanha os dois. | M | MVP | Personas |
| **RN-90** | O Mestre pode **limitar o chat dos espectadores** (silenciar espectador, desativar o canal ou restringi-lo). | M | MVP | Personas |
| **RN-96** | O Mestre pode **desligar, por sessão, a leitura do canal dos jogadores** pelos espectadores. O padrão é leitura permitida. | M | MVP | Personas |
| **RN-103** | O histórico de chat e rolagens da **sessão mais recente** fica em cache até ser substituída. As anteriores vão para **armazenamento frio comprimido**, recuperáveis sob demanda e incluídas nos backups. | M | MVP | Domínio |
| **RN-106** | O tempo no armazenamento frio é **definido pelo Mestre** por campanha, **padrão 90 dias** (7 a 365 dias ou "nunca"). Antes de apagar, o sistema avisa o Mestre e permite baixar. | M | MVP | Domínio, ADR-008 |
| **RN-121** | *(a avaliar)* O cliente pode **comprimir e converter imagens antes de enviar** (ex.: PNG para WebP). O servidor sempre valida e reotimiza. | C | Futuro | ADR-008 |
| **RN-122** | O mapa de combate tem **camada acessível obrigatória** (lista de tokens com posição em texto, controle por teclado, anúncios configuráveis) e aceita **texto alternativo** do mapa e dos tokens. | M | MVP | ADR-010 |
| **RN-123** | O servidor gera **versões reduzidas** das imagens de mapa para os limites dos dispositivos. A **neblina de guerra** é decidida no servidor, que não envia ao jogador a área oculta. | M | MVP | ADR-010 |

## 8. Plugins

| ID | Regra | Pri. | Fase | Origem |
|---|---|:-:|:-:|---|
| **RN-21** | Regras específicas de sistema vêm de **plugins**: **tipos de entidade, fichas, regras de dados e elementos de interface**. O núcleo é agnóstico. | M | MVP | Rodadas 1 e 2 |
| **RN-22** | Plugins são desenvolvidos pela comunidade e rodam no servidor do Mestre. O isolamento e a segurança são requisitos centrais. | M | MVP | Rodada 1 |
| **RN-44** | Plugins **não violam** o isolamento do Texto do mestre e **não acessam dados fora do que declararem** e o Administrador autorizar. | M | MVP | Rodada 2 |
| **RN-57** | Plugins são instalados **copiando-os para a pasta de plugins** do servidor. | M | MVP | Rodada 3 |
| **RN-58** | O **Administrador autoriza** os plugins (e pode bloqueá-los). O **Mestre ativa ou desativa** os autorizados **por campanha**. | M | MVP | Rodada 3, UC |
| **RN-59** | Ao desativar ou remover um plugin, os dados são **preservados** e **ocultos para todos, exceto o Administrador**. O Mestre é avisado antes. Reativar restaura. | M | MVP | Rodada 4 |
| **RN-88** | *(Should/Could)* **Modo desenvolvedor** para plugins: logs, recarga a quente e validação. Só o Administrador o habilita. | S | Pós-MVP | Personas |
| **RN-118** | O **manifesto do plugin** declara licença(s), atribuição e indicação de alterações. O validador recusa plugins sem esses campos. | M | MVP | ADR-007 |
| **RN-119** | O aplicativo exibe a tela de **"Licenças e atribuições"** (núcleo, dependências e plugins ativos), com os textos de atribuição exigidos. | M | MVP | ADR-007 |

## 9. Instalação, acesso e rede

| ID | Regra | Pri. | Fase | Origem |
|---|---|:-:|:-:|---|
| **RN-45** | A instalação é **simples para leigos**: executável para Windows e pacote ou script `.sh` para Linux, sem exigir conhecimento de banco, contêineres ou linha de comando. | M | MVP | Rodada 2 |
| **RN-89** | O **Setup Wizard** guia o primeiro uso: cria a conta do Administrador (com o código de recuperação), escolhe o modo de uso, aplica padrões seguros sem jargão e termina com os **primeiros passos**. | M | MVP | Personas |
| **RN-93** | **Ajuda contextual** persistente (dicas na tela, tutoriais reabríveis), ativável e desativável. | S | MVP | Personas |
| **RN-94** | *(Could)* O Wizard conduz a **configuração de acesso pela internet**: verifica alcance, mostra e copia o endereço, orienta o redirecionamento de portas, testa a conexão e permite desfazer. | C | Pós-MVP | Personas |
| **RN-95** | No MVP o Wizard oferece os modos **só neste computador** e **rede local**, mostrando o endereço de acesso e como copiá-lo. | M | MVP | Personas |
| **RN-97** | Para convidar amigos **fora da rede local**, o sistema oferece **guia na documentação e na ajuda contextual** com opções e riscos. | M | MVP | Personas |
| **RN-112** | A instalação é **por usuário**, sem exigir privilégios de administrador. | M | MVP | ADR-005 |
| **RN-113** | No MVP o sistema roda **como aplicativo** iniciado pelo usuário. Serviço de sistema é evolução. | M | MVP | ADR-005 |
| **RN-114** | No MVP o acesso é **local (localhost e rede local)**, por **abertura de portas guiada** ou por **VPS**. Túnel de terceiros e rede em malha ficam fora do MVP. UPnP automático e relé do projeto estão rejeitados. | M | MVP | ADR-006 |
| **RN-116** | No **modo público**, o painel do Administrador é acessível **só da rede local** por padrão, com opção de liberar conscientemente. | M | MVP | ADR-006 |
| **RN-117** | Com o servidor **exposto à internet**, o sistema **tenta usar HTTPS** (ACME automático ou certificado informado). Sem HTTPS, o painel exibe **alerta forte e permanente**. O modo local não exige HTTPS. | M | MVP | ADR-006 |
| **RN-129** | A instância pode ter uma **landing page externa** (página pública antes do login) com **nome, apresentação e regras** editáveis pelo Administrador. Ela **não mostra** dados de campanhas, mundos nem contas (RN-116, RN-117). | C | Pós-MVP | Design |

## 10. Atualizações

| ID | Regra | Pri. | Fase | Origem |
|---|---|:-:|:-:|---|
| **RN-60** | A **fonte oficial** das versões é o **GitHub Releases** do projeto, com URL configurável. | M | MVP | Rodada 3 |
| **RN-61** | O padrão é a **atualização manual guiada**: o Administrador baixa, verifica e instala por conta própria. | M | MVP | Rodada 3, ADR-005 |
| **RN-62** | A **verificação automática** de versões é **opt-in**, habilitada pelo Administrador. | C | Pós-MVP | Rodada 3, ADR-005 |
| **RN-63** | Com a opção habilitada, o sistema consulta no máximo **uma vez por dia** e avisa a versão nova com o changelog. | C | Pós-MVP | Rodada 3 |
| **RN-64** | A atualização no aplicativo só é aplicada quando o Administrador clica em **"Desejo Atualizar"**. **Nunca** silenciosa. | C | Pós-MVP | Rodada 3 |
| **RN-65** | Dois canais: **estável** (padrão) e **pré-lançamento** (escolha explícita). | C | Pós-MVP | Rodada 3 |
| **RN-66** | O pacote tem **checksum SHA-256** e **assinatura** publicados. A verificação falha aborta a atualização. | M | MVP | Rodada 3 |
| **RN-67** | A **chave pública** que valida as assinaturas vem **embutida** no binário, nunca baixada com a atualização. | C | Pós-MVP | Rodada 3 |
| **RN-68** | Antes de migrar, o sistema cria **snapshot e backup**. A migração é **versionada**. Se falhar, **reverte automaticamente** ou recusa iniciar, sem corromper dados. Banco de **esquema mais novo** que o programa impede a partida. Com sessão de jogo ativa, a atualização no aplicativo alerta ou bloqueia. | M | MVP | Rodada 3, ADR-005 |
| **RN-69** | A consulta de versões é opt-in e documentada. **Sem telemetria** nem identificadores da instância. Sem internet, falha em silêncio. | M | MVP | Rodada 3 |
| **RN-70** | As releases são geradas por **CI** com **artefatos assinados**, `SHA256SUMS` e changelog. | M | MVP | Rodada 3 |

## 11. Qualidade, privacidade e acessibilidade

| ID | Regra | Pri. | Fase | Origem |
|---|---|:-:|:-:|---|
| **RN-25** | A **LGPD** e a **acessibilidade** são consideradas desde o início. No MVP, o usuário exporta os próprios dados e a conta pode ser excluída com anonimização. | M | MVP | Rodada 1 |
| **RN-46** | Meta mínima de acessibilidade: **WCAG 2.2 nível AA** em todas as telas, incluindo o mapa na medida do viável. As **10 heurísticas de Nielsen** guiam o desenho. | M | MVP | Rodadas 2 e 4 |
| **RN-115** | Os **registros de segurança** (tentativas de login, IPs) são mantidos por **90 dias** (padrão), configuráveis, e documentados na política de privacidade da instância. | M | MVP | ADR-006 |
| **RN-126** | O usuário poderá **personalizar a aparência** na conta: **estilo** (conceito visual), **tema**, **navegação** (lateral ou superior) e **cores**. O sistema impede cores ilegíveis (texto com no mínimo 4,5:1) e mantém distintos os papéis reservados (Mestre, atenção, perigo e sucesso). Antes do login valem o padrão da instância e o tema do navegador. **Não entra no MVP** (fim do roadmap). | C | Pós-MVP | Design |
| **RN-127** | A interface oferece **tema claro e escuro** e, por padrão, **segue o navegador**. Respeita as preferências de **movimento reduzido**, **contraste** e **alto contraste** do navegador e do sistema. A integração com a configuração de outros sistemas e gerenciadores de janela (Linux) é **futura**. | M | MVP | Design |

## Índice numérico

| Faixa | Categoria predominante |
|---|---|
| RN-01 a RN-28 | Visão, mundos, campanhas, plugins e conformidade (Rodada 1 e 2) |
| RN-29 a RN-59 | Texto do mestre, contas, backup, tempo real, plugins (Rodadas 2 e 3) |
| RN-60 a RN-70 | Atualizações |
| RN-71 a RN-86 | Colaboração, sessões e segurança de acesso (Rodada 4) |
| RN-87 a RN-97 | Mesa, Setup Wizard e acesso (Personas) |
| RN-98 a RN-107 | Conta, apelido, vários Mestres e armazenamento (Casos de uso e Domínio) |
| RN-108 a RN-123 | Retenção, instalação, rede, licenças, mapa e imagens (ADRs) |
| RN-124 e RN-125 | Idiomas e licença do projeto (decisões da Rodada 1 que ainda não tinham número) |
| RN-126 a RN-130 | Identidade visual, aparência, navegação e landing page (Design) |

## Regras revisadas ao longo do projeto

Decisões posteriores **substituíram** o texto original de algumas regras. O catálogo acima mostra sempre a versão vigente. Este quadro registra **o que mudou**, para quem consultar o histórico do git.

| Regra | Mudança |
|---|---|
| RN-02 | Passou de três para **quatro papéis**, com o Administrador no escopo do sistema. |
| RN-10 | O `.zip` deve ser também **importável**, em formato documentado e versionado. |
| RN-12 | De "cópia ou referência?" para **snapshot independente**. |
| RN-16 | O Espectador deixou de ver "o que o Mestre liberar" e passou a ver **só o que está ao vivo**, com acesso ao chat. |
| RN-17 | De Should ("vários mestres") para **edição colaborativa em tempo real com cursores**, Must. |
| RN-21 | Inclui **tipos de entidade, fichas, regras de dados e interface**. |
| RN-33 | O Mestre cria contas de jogadores. O Administrador cria qualquer conta. |
| RN-37 | A redefinição de acesso é do **Administrador**, não do Mestre. |
| RN-38 | O import substitui **só o objeto** do backup, não "tudo". |
| RN-46 | Meta fixada em **WCAG 2.2 AA**, incluindo o mapa na medida do viável. |
| RN-51 | Backup e import da **instância inteira** confirmados. |
| RN-56 | Sincronização **por entidade**, sem recarregar a campanha. |
| RN-59 | Dados de plugin desativado ficam **ocultos para todos, exceto o Administrador**. |
| RN-82 | Os demais papéis ganharam **limite absoluto de 90 dias**. |
| RN-84 | Sem bloqueio de conta, com **atraso progressivo** (parâmetros no ADR-008). |
| RN-87 | Chat com **dois canais** (jogadores e espectadores). |
| RN-89 e RN-94 | O Wizard no MVP cobre **uso local e rede local**. A configuração de acesso pela internet ficou **Could**. |
| RN-98 | A exclusão **anonimiza**, mantendo o **apelido** no chat. |

## Itens deliberadamente fora de escopo

| Item | Situação |
|---|---|
| Marketplace e comunidade (RN-27) | Depois de versões estáveis |
| IA generativa (RN-28) | Futuro |
| Importar de outras ferramentas (RN-91) | Futuro, como plugin |
| Jogador sem conta (RN-92) | Futuro, como conta de convidado |
| Acesso pela internet configurado pelo Wizard (RN-94) | Pós-MVP |
| Atualização dentro do aplicativo (RN-62 a RN-65, RN-67) | Pós-MVP |
| Túnel de terceiros e rede em malha (RN-114) | Fora do MVP, a reavaliar |
| Grade hexagonal, mosaicos de imagem, régua (ADR-010) | Depois do MVP |
| Linux ARM64 e macOS (ADR-008) | Depois do MVP |
| Aparência personalizável pelo usuário: estilo, navegação e cores (RN-126) | Pós-MVP, fim do roadmap |
| Landing page externa da instância (RN-129) | Pós-MVP |
| Tema acompanhando a configuração de outros sistemas e gerenciadores de janela (RN-127) | Futuro |
