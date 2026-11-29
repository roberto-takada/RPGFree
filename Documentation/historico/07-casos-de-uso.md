# RPGFree — Casos de Uso (rascunho)

> **ARQUIVADO** (2026-11-29). Documento de origem das rodadas de levantamento, mantido para consulta histórica. Foi **substituído** pela documentação consolidada: veja o [índice](../README.md). Os números de RN, RF, UC e as decisões aqui podem estar **desatualizados**.


> Status: **rascunho para validação**. Data: 2026-11-26.
> Deriva de [06-requisitos.md](06-requisitos.md), [05-personas.md](05-personas.md) e das RN dos documentos 01 a 04. Cobre as Partes **A**, **B** e **C parcial** (mapa, chat, dados, fichas, handouts), mais instalação, contas, plugins e atualização.
> Notação: **UC-xx** caso de uso, **RF/RNF** requisitos, **RN** regras de negócio, **FA** fluxo alternativo, **FE** fluxo de exceção.

## 1. Atores

| Ator | Descrição | Persona |
|---|---|---|
| **Administrador** | Gere o sistema: usuários, plugins, atualizações, backup da instância. | Rafael, Joãozinho |
| **Mestre** | Cria mundos, publica campanhas, concede permissões, conduz a mesa. | Marina, Joãozinho, Paulo |
| **Jogador** | Participa de campanhas e da mesa dentro do que foi liberado. | Caio, Helena |
| **Espectador** | Acompanha a mesa ao vivo e participa do canal dos espectadores. | Dona Lúcia |
| **Desenvolvedor de plugin** | Cria plugins (ator externo, fora do sistema). | Bruno |
| **Sistema** | Tarefas automáticas (snapshots, cache, verificação de versões). | n/a |

Os papéis Mestre, Jogador e Espectador são **por campanha**. O Administrador é do **sistema** (RN-02). Uma pessoa pode acumular papéis.

## 2. Mapa dos casos de uso

| Módulo | Casos de uso |
|---|---|
| **Instalação e conta** | UC-01 Executar Setup Wizard · UC-02 Autenticar-se · UC-03 Recuperar acesso com código · UC-04 Gerir contas · UC-05 Gerir sessões · UC-06 Gerar novo código de recuperação |
| **Parte A: Mundos** | UC-10 Gerir mundos · UC-11 Gerir entidades · UC-12 Editar texto (rich text) · UC-13 Vincular entidades por digitação · UC-14 Gerir árvore genealógica · UC-15 Gerir linha do tempo · UC-16 Gerir calendário customizado · UC-17 Consultar histórico e restaurar versão · UC-18 Gerir snapshots do mundo · UC-19 Editar em colaboração |
| **Backup** | UC-20 Baixar backup (.zip) · UC-21 Importar backup · UC-22 Backup e importação da instância |
| **Parte B: Campanhas** | UC-30 Publicar mundo como campanha · UC-31 Gerir participantes · UC-32 Conceder permissões · UC-33 Consultar campanha (visão parcial) · UC-34 Editar conteúdo permitido · UC-35 Trazer mudança do mundo para a campanha · UC-36 Reconectar após queda |
| **Plugins** | UC-40 Instalar plugin · UC-41 Ativar/desativar plugin na campanha · UC-42 Bloquear plugin (Administrador) |
| **Atualização** | UC-50 Verificar versão · UC-51 Atualizar o sistema |
| **Parte C: Mesa** | UC-60 Agendar e iniciar sessão · UC-61 Usar chat · UC-62 Moderar chat dos espectadores · UC-63 Rolar dados · UC-64 Gerir mapa de combate e tokens · UC-65 Usar fichas de personagens e NPCs · UC-66 Compartilhar handouts |

## 3. Diagrama textual de atores e casos

```mermaid
flowchart LR
  ADM([Administrador]) --- UC01[UC-01 Setup Wizard]
  ADM --- UC04[UC-04 Gerir contas]
  ADM --- UC22[UC-22 Backup da instância]
  ADM --- UC42[UC-42 Bloquear plugin]
  ADM --- UC51[UC-51 Atualizar sistema]
  MES([Mestre]) --- UC10[UC-10 Gerir mundos]
  MES --- UC30[UC-30 Publicar campanha]
  MES --- UC32[UC-32 Conceder permissões]
  MES --- UC35[UC-35 Trazer mudança do mundo]
  MES --- UC41[UC-41 Ativar plugin]
  MES --- UC60[UC-60 Iniciar sessão]
  MES --- UC64[UC-64 Mapa e tokens]
  JOG([Jogador]) --- UC33[UC-33 Consultar campanha]
  JOG --- UC34[UC-34 Editar conteúdo permitido]
  JOG --- UC61[UC-61 Chat]
  JOG --- UC63[UC-63 Rolar dados]
  JOG --- UC65[UC-65 Fichas]
  ESP([Espectador]) --- UC61
  ESP --- UC60
  DEV([Dev de plugin]) -.-> UC40[UC-40 Instalar plugin]
```

## 4. Convenções comuns a todos os casos

- **Autenticação:** exceto UC-01, UC-02 e UC-03, todo caso exige usuário autenticado (RN-01).
- **Autorização no servidor:** toda leitura e escrita é filtrada pelo servidor segundo o papel e as permissões (RN-14, RN-30, RN-53). Nenhuma informação não autorizada é devolvida em API, busca, vínculo, histórico ou evento de tempo real.
- **Acessibilidade:** todas as telas atendem WCAG 2.2 AA e as heurísticas de Nielsen (RN-46). Mensagens de erro dizem **o que houve e como resolver**, sem jargão.
- **Confirmação:** ações destrutivas ou de sobrescrita pedem confirmação explícita e, quando possível, são reversíveis por histórico ou snapshot (RN-39 a RN-42).
- **Idiomas:** PT-BR e EN.

## 5. Especificação detalhada

### 5.1 Instalação e conta

#### UC-01 Executar Setup Wizard
- **Ator:** Administrador (Joãozinho, Marina). **RF:** RF-01 a RF-06. **RN:** RN-45, RN-48, RN-89, RN-95, RN-97.
- **Pré-condição:** sistema instalado, primeira execução (sem Administrador cadastrado).
- **Fluxo principal:**
  1. O sistema abre o assistente, com a ajuda contextual ativa (RN-93).
  2. O usuário escolhe o idioma.
  3. O usuário informa usuário e senha do Administrador. O sistema valida a política de senha (RN-83).
  4. O sistema exibe o **código de recuperação uma única vez**, explica por que guardá-lo e exige a confirmação de que o guardou (RN-48).
  5. O usuário escolhe o modo de uso: **só neste computador** ou **rede local**.
  6. Para "rede local", o sistema mostra o endereço de acesso e permite copiá-lo.
  7. O sistema exibe os **primeiros passos** (criar mundo, convidar jogador, fazer backup).
- **FA1:** No passo 5, o usuário quer convidar amigos **pela internet**: o sistema mostra o guia de acesso fora da rede local, com opções e riscos (RN-97).
- **FE1:** A senha não atende à política: o sistema explica o que falta, sem limpar os demais campos.
- **FE2:** A porta padrão está ocupada: o sistema escolhe outra automaticamente e informa em linguagem simples.
- **Pós-condição:** Administrador criado, modo de uso configurado.
- **Critério de aceite (RNF-02, RNF-14):** o Joãozinho conclui sem ajuda externa em poucos minutos.

#### UC-02 Autenticar-se
- **Ator:** qualquer usuário. **RF:** RF-10, RF-19, RF-21. **RN:** RN-01, RN-81, RN-82, RN-84.
- **Fluxo principal:** o usuário informa usuário e senha; o sistema valida, cria a sessão e abre a página inicial conforme o papel.
- **FE1:** Credenciais inválidas: mensagem genérica (sem indicar se o usuário existe) e **atraso progressivo** na próxima tentativa (RN-84).
- **FE2:** Sessão do Administrador expirada por inatividade (padrão 30 min): exige novo login (RN-81).
- **FA1:** "Esqueci minha senha": segue para UC-03.

#### UC-03 Recuperar acesso com código
- **Ator:** qualquer usuário com código válido; Administrador em caso de perda total. **RF:** RF-14 a RF-17. **RN:** RN-34 a RN-37, RN-80.
- **Fluxo principal:**
  1. O usuário informa o usuário e o **código de recuperação**.
  2. O sistema valida e **invalida** o código usado.
  3. O usuário define **nova senha** e o sistema gera **novo código**, exibido uma única vez.
  4. O sistema **encerra as demais sessões** do usuário (RN-86).
- **FA1 (perdeu senha e código):** o **Administrador** redefine o acesso (credenciais temporárias, troca obrigatória no primeiro login). Se o Administrador perdeu tudo, usa o **comando local no servidor** (RN-80).
- **FE1:** Código inválido: aplica o atraso progressivo e não revela se o usuário existe.

#### UC-04 Gerir contas
- **Ator:** Mestre (contas dos seus participantes), Administrador (todas). **RF:** RF-12, RF-13. **RN:** RN-33, RN-47.
- **Fluxo principal:** o ator cria uma conta (usuário e senha inicial), o sistema exige troca de senha no primeiro acesso e gera o código de recuperação do usuário.
- **FA1:** Editar ou desativar conta.
- **FA3 (excluir conta):** exige confirmação. O sistema **anonimiza** o usuário: anotações e contribuições passam a constar como "usuário removido" e os dados pessoais (por exemplo, e-mail e nome real, se houver) são apagados. As **mensagens de chat mantêm o nome de usuário** (o apelido), para preservar o contexto das sessões (RN-98, RF-24, RNF-08).
- **FE2 (Mestre com campanhas):** o sistema **impede a exclusão** de um Mestre que seja dono de campanhas até que ele **transfira as campanhas a outro Mestre** ou **baixe o backup** (UC-20). Só depois a exclusão é liberada (RN-98).
- **FA2 (futuro, Could):** convite por link (RF-22) e conta de convidado temporária (RF-23).

#### UC-05 Gerir sessões
- **Ator:** usuário (as suas), Administrador (qualquer). **RF:** RF-20. **RN:** RN-85, RN-86.
- **Fluxo principal:** o usuário vê a lista de sessões ativas (dispositivo, data), escolhe "Encerrar" ou "Encerrar todas", e o sistema invalida as sessões.

#### UC-06 Gerar novo código de recuperação
- **Ator:** usuário, Administrador. **RF:** RF-15. **RN:** RN-49.
- **Fluxo principal:** o usuário confirma a senha, o sistema gera novo código (invalidando o anterior), exibe-o uma única vez e encerra as demais sessões.

### 5.2 Parte A: Criador de Mundos

#### UC-10 Gerir mundos
- **Ator:** Mestre. **RF:** RF-30, RF-56. **RN:** RN-04, RN-09.
- **Fluxo principal:** criar mundo (nome, descrição, idioma), listar, abrir, renomear e excluir.
- **FA1:** Excluir mundo: confirmação explícita; campanhas já publicadas **não são afetadas** (snapshot independente, RN-12).
- **FE1:** Nome duplicado: o sistema sugere um nome alternativo.

#### UC-11 Gerir entidades
- **Ator:** Mestre. **RF:** RF-31, RF-32. **RN:** RN-04, RN-06, RN-29.
- **Pré-condição:** mundo aberto.
- **Fluxo principal:**
  1. O Mestre escolhe o tipo (personagem, local, item, criatura, outros de plugin) e cria a entidade.
  2. Informa **nome completo** e **nome curto**.
  3. Preenche **Conteúdo** (visível se liberado) e **Texto do mestre** (privado).
  4. O sistema salva e registra no histórico.
- **FE1:** Nome curto já usado no mesmo tipo: o sistema exige um nome único para evitar ambiguidade nos vínculos.
- **FA1:** Alterar o nome curto: o sistema mostra onde a entidade é citada, e os vínculos continuam funcionando (referência viva, RN-08).
- **FA2:** Excluir entidade citada em outras páginas: o sistema avisa e mostra as referências antes de confirmar.

#### UC-12 Editar texto (rich text)
- **Ator:** Mestre (e Jogador com permissão). **RF:** RF-33, RF-34. **RN:** RN-05.
- **Fluxo principal:** o ator edita o texto com formatação; o sistema salva **continuamente em cache local** e sincroniza com o servidor.
- **FE1 (queda de energia ou aba fechada):** ao reabrir, o sistema oferece **recuperar o rascunho** do cache (RNF-11).
- **FE2 (falha de rede):** a edição continua localmente, com indicação visual do estado (visibilidade do estado, Nielsen). Ver UC-36.

#### UC-13 Vincular entidades por digitação
- **Ator:** Mestre. **RF:** RF-35. **RN:** RN-07, RN-08.
- **Fluxo principal:**
  1. No editor, o Mestre digita `tipo:` (ex.: `localizacao:`).
  2. O sistema sugere entidades do tipo conforme digita o **nome curto**.
  3. Ao confirmar, o texto passa a exibir o nome curto da entidade como **vínculo navegável**.
- **FE1:** Nenhuma entidade encontrada: o sistema oferece **criar a entidade** na hora.
- **FE2:** Entidade ambígua: o sistema lista as opções.
- **Regra de segurança:** para o jogador, vínculos para entidades **não liberadas** não revelam o nome nem a existência (RN-14).

#### UC-14 Gerir árvore genealógica
- **Ator:** Mestre. **RF:** RF-36. **RN:** doc. 01 seção 6.
- **Fluxo principal:** o Mestre relaciona personagens (pais, cônjuges, filhos), e o sistema desenha a árvore.
- **FE1:** Relação cíclica ou impossível (por exemplo, alguém ser antepassado de si mesmo): o sistema impede e explica.
- **Acessibilidade:** a árvore tem **alternativa textual** (lista hierárquica navegável por teclado, RNF-01).

#### UC-15 Gerir linha do tempo
- **Ator:** Mestre. **RF:** RF-37. **RN:** RN-04.
- **Fluxo principal:** o Mestre cria eventos com data (do calendário do mundo), título e entidades relacionadas; o sistema ordena cronologicamente.
- **FA1:** Alterar o calendário afeta a exibição das datas, e o sistema avisa e mostra o impacto antes de confirmar.

#### UC-16 Gerir calendário customizado
- **Ator:** Mestre. **RF:** RF-38. **RN:** RN-32.
- **Fluxo principal:** o Mestre define unidades de tempo (dias por semana, meses e suas durações, eras) e nomes; o sistema valida a consistência e disponibiliza o calendário à linha do tempo e às entidades.
- **FE1:** Definição inconsistente (por exemplo, mês com zero dias): o sistema aponta o campo e a correção.

#### UC-17 Consultar histórico e restaurar versão
- **Ator:** Mestre (qualquer entidade do mundo); Jogador (somente o que tem permissão). **RF:** RF-39, RF-64. **RN:** RN-41, RN-30.
- **Fluxo principal:** o ator abre o histórico de uma página, compara versões (autor, data, diferenças) e restaura uma, gerando nova versão.
- **Regra de segurança:** o histórico **nunca** mostra o Texto do mestre a quem não é Mestre.

#### UC-18 Gerir snapshots do mundo
- **Ator:** Mestre, Sistema. **RF:** RF-40. **RN:** RN-42.
- **Fluxo principal:** o Mestre cria um snapshot nomeado, lista e restaura. O Sistema também cria snapshots automáticos (antes de importação, atualização e restauração).
- **FA1:** Restaurar um snapshot cria antes outro snapshot do estado atual, para poder desfazer.

#### UC-19 Editar em colaboração
- **Ator:** Mestre, Jogador com permissão. **RF:** RF-41, RF-42. **RN:** RN-17, RN-54, RN-71, RN-72.
- **Fluxo principal:** vários atores editam a mesma página; o sistema mostra **cursores e presença** e converge as alterações automaticamente.
- **FA1 (campo simples):** dois atores alteram o mesmo campo: vale o último, o outro é **avisado** e o valor anterior fica no histórico (RN-72).
- **Regra de segurança:** presença e cursores não revelam o Texto do mestre a quem não pode vê-lo (RN-54).
- **Acessibilidade:** mudanças de outros usuários são anunciadas a leitores de tela de forma não intrusiva (Helena).

### 5.3 Backup e importação

#### UC-20 Baixar backup (.zip)
- **Ator:** Mestre (mundo, campanha), Administrador (qualquer objeto). **RF:** RF-50. **RN:** RN-10, RN-50.
- **Fluxo principal:** o ator escolhe o objeto e "Baixar"; o sistema gera um `.zip` com **manifesto** (tipo do objeto, versão do formato), dados e arquivos de mídia, e inicia o download.
- **FA1:** Objeto grande: o sistema mostra o progresso e permite continuar usando o sistema.

#### UC-21 Importar backup
- **Ator:** Mestre (mundo, campanha), Administrador. **RF:** RF-51 a RF-54. **RN:** RN-38 a RN-40, RN-50.
- **Pré-condição:** arquivo `.zip` gerado por UC-20.
- **Fluxo principal:**
  1. O ator escolhe o arquivo e o alvo da importação.
  2. O sistema valida o manifesto: **tipo** compatível com o alvo e **versão do formato** suportada.
  3. O sistema exibe um **aviso claro**: a importação **substitui tudo** do objeto-alvo.
  4. O ator **confirma explicitamente** (digitando o nome do objeto, por exemplo).
  5. O sistema cria o **snapshot "antes"**, aplica a importação, cria o snapshot "depois" e informa o resultado.
- **FE1:** Tipo incompatível (backup de campanha sobre um mundo): o sistema recusa e explica (RN-50).
- **FE2:** Arquivo corrompido ou versão desconhecida: o sistema recusa **sem alterar nada**.
- **FE3:** Falha no meio: o sistema **reverte** para o snapshot "antes" e informa.
- **Pós-condição:** só o objeto-alvo foi substituído, e há snapshots para desfazer.

#### UC-22 Backup e importação da instância
- **Ator:** Administrador. **RF:** RF-57. **RN:** RN-51.
- **Fluxo principal:** igual a UC-20/UC-21, com escopo de **toda a instância** (usuários, mundos, campanhas, configurações, plugins ativos e suas versões). Exige confirmação reforçada na importação.

### 5.4 Parte B: Campanhas

#### UC-30 Publicar mundo como campanha
- **Ator:** Mestre. **RF:** RF-55, RF-56, RF-60. **RN:** RN-09 a RN-12.
- **Pré-condição:** mundo existente.
- **Fluxo principal:**
  1. O Mestre escolhe "Publicar" no mundo "X".
  2. Informa o nome da campanha e seleciona/cria os participantes e seus papéis (UC-04, UC-31).
  3. Define as **permissões iniciais** (UC-32), por padrão **nada liberado** aos jogadores.
  4. O sistema cria um **snapshot independente** do mundo como campanha.
- **FA1:** Publicar o mesmo mundo novamente: cria **nova campanha** independente (RN-09).
- **FE1:** Mundo vazio: o sistema avisa e pede confirmação.
- **Pós-condição:** campanha criada. Alterar o mundo não altera a campanha, e vice-versa (RN-55).

#### UC-31 Gerir participantes
- **Ator:** Mestre. **RF:** RF-60. **RN:** RN-13, RN-16.
- **Fluxo principal:** adicionar, remover ou alterar o papel (Jogador, Espectador) de participantes da campanha.
- **FA1:** Remover participante: sessões ativas dele são encerradas na campanha e as contribuições são mantidas no histórico.

#### UC-32 Conceder permissões
- **Ator:** Mestre. **RF:** RF-62. **RN:** RN-14, RN-15, RN-29.
- **Fluxo principal:** o Mestre escolhe jogador e entidade (ou grupo), define **ver** e opcionalmente **alterar** o campo **Conteúdo**. O **Texto do mestre** não é liberável.
- **FA1:** Liberar para todos os jogadores de uma vez, ou por jogador.
- **FA2:** Revogar permissão: o conteúdo some das telas dos jogadores **em tempo real** e as edições em andamento são rejeitadas (RN-76).
- **FA3 (ver como jogador, Must, RF-69):** antes ou depois de liberar, o Mestre abre a **pré-visualização como um jogador específico** e vê exatamente o que ele enxerga (inclusive vínculos e buscas), sem alterar nada. A pré-visualização usa o **mesmo filtro do servidor** que os jogadores reais.

#### UC-33 Consultar campanha (visão parcial)
- **Ator:** Jogador (e Espectador, ao vivo). **RF:** RF-61, RF-65. **RN:** RN-14, RN-16, RN-87.
- **Fluxo principal:** o Jogador navega pela campanha e vê apenas as entidades e os campos liberados; buscas e vínculos respeitam o mesmo filtro.
- **FA1:** Link para conteúdo não liberado: aparece como texto simples, sem nome nem existência reveladas.
- **FA2:** O Espectador só acessa o que está **ao vivo** (UC-60), nunca navega a campanha fora da sessão.

#### UC-34 Editar conteúdo permitido
- **Ator:** Jogador com permissão de alterar. **RF:** RF-64. **RN:** RN-15, RN-43.
- **Fluxo principal:** o Jogador edita o conteúdo permitido (por exemplo, as anotações do seu personagem); o sistema registra autor e data no histórico.
- **FE1:** Sem permissão: a edição é bloqueada com explicação clara.

#### UC-35 Trazer mudança do mundo para a campanha
- **Ator:** Mestre. **RF:** RF-66, RF-67. **RN:** RN-55, RN-56, RN-78, RN-79.
- **Fluxo principal:**
  1. O Mestre abre "Mudanças do mundo".
  2. O sistema lista as **entidades do mundo alteradas** desde o snapshot da campanha.
  3. O Mestre escolhe uma entidade e vê as **diferenças** (Conteúdo e Texto do mestre separados).
  4. Confirma. O sistema avisa que a versão da campanha dessa entidade será **sobrescrita**, preserva a anterior no histórico e aplica.
  5. Os participantes recebem **só a atualização daquela entidade**, em tempo real, **sem recarregar** a campanha, e apenas se tiverem permissão.
- **FE1:** A entidade foi alterada também na campanha: o sistema mostra o conflito e exige escolha explícita.
- **Regra:** as mudanças na campanha **nunca** voltam ao mundo (RN-55).

#### UC-36 Reconectar após queda
- **Ator:** Jogador, Mestre. **RF:** RF-68. **RN:** RN-74 a RN-76.
- **Fluxo principal:**
  1. A conexão cai e o usuário continua editando localmente, com indicação visual.
  2. Ao reconectar **em até 10 minutos** (configurável, 5 a 10), o sistema **mescla automaticamente** após validar as permissões vigentes.
- **FA1 (acima de 10 minutos):** o sistema **não mescla**; exibe as alterações locais para **revisão** (manter, descartar, copiar) (RN-75).
- **FE1:** Permissão retirada durante a queda: as edições são **rejeitadas** e o usuário é informado (RN-76).

### 5.5 Plugins

#### UC-40 Instalar plugin
- **Ator:** Administrador, Mestre (copia o arquivo), Desenvolvedor de plugin (autor). **RF:** RF-70, RF-71, RF-72, RF-74. **RN:** RN-21, RN-44, RN-57.
- **Fluxo principal:** o ator copia o plugin para a **pasta de plugins**; o sistema detecta, valida o manifesto e as permissões declaradas e o lista como **"aguardando autorização"**. O plugin só fica **disponível** para ativação nas campanhas depois que o **Administrador o autoriza**.
- **FE1:** Plugin inválido ou de API incompatível: o sistema não o ativa e explica o motivo.
- **Nota:** o sistema exibe as **permissões declaradas** pelo plugin para o Administrador autorizar (RN-44).

#### UC-41 Ativar/desativar plugin na campanha
- **Ator:** Mestre. **RF:** RF-71, RF-73. **RN:** RN-58, RN-59.
- **Fluxo principal:** o Mestre escolhe, na campanha, quais plugins disponíveis ficam ativos.
- **FA1 (desativar):** o sistema informa **o que ficará indisponível** (tipos de entidade, fichas, regras de dados) e pede confirmação. Os dados do plugin são **preservados e ocultos** para todos, exceto o Administrador (RN-59).
- **FA2 (reativar):** os dados reaparecem.
- **FE1:** Plugin bloqueado pelo Administrador: não pode ser ativado.

#### UC-42 Bloquear plugin (Administrador)
- **Ator:** Administrador. **RF:** RF-71. **RN:** RN-58.
- **Fluxo principal:** o Administrador bloqueia um plugin no sistema; o sistema o desativa onde estiver ativo e preserva os dados (ocultos).

### 5.6 Atualização

#### UC-50 Verificar versão
- **Ator:** Sistema, Administrador. **RF:** RF-80, RF-81. **RN:** RN-60 a RN-65, RN-69.
- **Pré-condição:** o Administrador **habilitou** a verificação (opt-in).
- **Fluxo principal:** uma vez por dia o sistema consulta o GitHub Releases e, se há versão nova, mostra o **aviso e o changelog** ao Administrador.
- **FE1:** Sem internet ou limite de requisições: falha em silêncio e tenta mais tarde.
- **Regra:** não envia telemetria nem identificadores da instância.

#### UC-51 Atualizar o sistema
- **Ator:** Administrador. **RF:** RF-82, RF-83. **RN:** RN-64, RN-66 a RN-68.
- **Fluxo principal:**
  1. O Administrador clica em **"Desejo Atualizar"**.
  2. O sistema alerta se há **sessão de jogo ativa** e pede para escolher o momento.
  3. Baixa o pacote e verifica **checksum e assinatura** (chave embutida).
  4. Cria o **snapshot** automático, aplica a **migração** e reinicia.
- **FE1:** Verificação falha: aborta, não instala e informa.
- **FE2:** Migração falha: **reverte** (snapshot e binário anterior) e informa o motivo.
- **Regra:** nunca atualiza sozinho (RN-64).

### 5.7 Parte C: Mesa (MVP parcial)

#### UC-60 Agendar e iniciar sessão
- **Ator:** Mestre; Jogador e Espectador entram. **RF:** RF-90, RF-65. **RN:** RN-18, RN-87.
- **Fluxo principal:**
  1. O Mestre agenda uma sessão da campanha (data, hora, pauta).
  2. No dia, o Mestre **puxa o conteúdo** necessário (entidades, mapas, fichas, handouts) para a mesa.
  3. Jogadores e Espectadores entram. O sistema mostra quem está presente.
  4. O Mestre inicia a sessão.
- **FA1:** Espectador entra: vê apenas o que está **ao vivo** e tem acesso aos chats (UC-61).
- **FE1:** Participante sem conexão estável: o sistema indica o estado e usa a reconexão (UC-36).

#### UC-61 Usar chat
- **Ator:** Jogador, Espectador, Mestre. **RF:** RF-91, RF-92. **RN:** RN-19, RN-87.
- **Fluxo principal:** o ator escreve no canal permitido e as mensagens aparecem em tempo real.
  - **Jogador:** lê e escreve **só no canal dos jogadores**.
  - **Espectador:** lê **os dois canais**, escreve **só no dos espectadores**.
  - **Mestre:** acompanha os dois.
- **FE1:** Espectador silenciado pelo Mestre: a mensagem é bloqueada com aviso claro (UC-62).
- **Acessibilidade:** novas mensagens anunciadas a leitores de tela e histórico navegável por teclado.

#### UC-62 Moderar chat dos espectadores
- **Ator:** Mestre. **RF:** RF-93. **RN:** RN-90, RN-96.
- **Fluxo principal:** o Mestre silencia um espectador, desativa o canal dos espectadores ou **desliga a leitura** do canal dos jogadores para espectadores, **por sessão**.
- **Pós-condição:** a mudança vale imediatamente para todos.

#### UC-63 Rolar dados
- **Ator:** Jogador, Mestre. **RF:** RF-94. **RN:** RN-19, RN-21.
- **Fluxo principal:** o ator informa a rolagem (por exemplo, `1d20+5`, conforme as regras do plugin) e o servidor calcula, registra e mostra o resultado a todos os permitidos, com o detalhamento.
- **FA1 (rolagem secreta do Mestre, Must):** o Mestre faz uma rolagem cujo resultado é visível **só a ele**; o sistema indica aos demais que houve uma rolagem oculta, se o Mestre assim escolher.
- **FE1:** Expressão inválida: o sistema explica o formato aceito.
- **Regra:** o **servidor** gera o resultado (evita fraude pelo cliente).

#### UC-64 Gerir mapa de combate e tokens
- **Ator:** Mestre (controle total), Jogador (seus tokens). **RF:** RF-95, RF-97. **RN:** RN-19, RN-52, RN-73.
- **Fluxo principal:**
  1. O Mestre carrega o mapa (imagem) e posiciona tokens (personagens, NPCs, criaturas).
  2. O Jogador move o **seu** token.
  3. O **servidor** valida e difunde a posição final a todos, em tempo real (**servidor como autoridade**).
- **FA1:** O Mestre move qualquer token e pode **ocultar tokens** dos jogadores (Must).
- **FA2 (Should, RF-99):** **neblina de guerra** e áreas ocultas no mapa: o Mestre revela o mapa progressivamente.
- **FE1:** Jogador tenta mover token alheio: o servidor rejeita e o cliente volta à posição.
- **Acessibilidade:** alternativa textual (lista de tokens e posições) e controle por teclado (Helena), na medida do viável (RF-97).

#### UC-65 Usar fichas de personagens e NPCs
- **Ator:** Jogador (a sua ficha), Mestre (todas). **RF:** RF-96, RF-72. **RN:** RN-19, RN-21.
- **Pré-condição:** plugin de sistema ativo na campanha (ex.: SRD d20).
- **Fluxo principal:** a ficha segue a estrutura definida pelo **plugin**; o Jogador a preenche e edita; o Mestre vê e edita as de NPCs; as mudanças sincronizam em tempo real.
- **FA1:** A ficha usa as regras do plugin para cálculos automáticos (modificadores, por exemplo).
- **FE1:** Plugin desativado: os dados ficam ocultos (RN-59) e o sistema avisa.

#### UC-66 Compartilhar handouts
- **Ator:** Mestre. **RF:** RF-98. **RN:** RN-19.
- **Fluxo principal:** o Mestre escolhe uma imagem e a compartilha com jogadores selecionados (ou todos) durante a sessão; o sistema exibe em tempo real.
- **FE1:** Imagem muito grande: o sistema ajusta ou informa o limite.
- **Acessibilidade:** o handout exige **texto alternativo** (descrição) para leitores de tela.

## 6. Rastreabilidade resumida (UC → RF)

| Caso de uso | RF principais |
|---|---|
| UC-01 | RF-01 a RF-06 |
| UC-02 a UC-06 | RF-10 a RF-21, RF-24 |
| UC-10, UC-11 | RF-30 a RF-32 |
| UC-12, UC-13 | RF-33 a RF-35 |
| UC-14 a UC-16 | RF-36 a RF-38 |
| UC-17, UC-18 | RF-39, RF-40 |
| UC-19 | RF-41, RF-42 |
| UC-20 a UC-22 | RF-50 a RF-54, RF-57 |
| UC-30 a UC-32 | RF-55, RF-56, RF-60, RF-62, RF-69 |
| UC-33, UC-34 | RF-61, RF-63 a RF-65 |
| UC-35, UC-36 | RF-66 a RF-68 |
| UC-40 a UC-42 | RF-70 a RF-74 |
| UC-50, UC-51 | RF-80 a RF-83 |
| UC-60 a UC-66 | RF-90 a RF-99 |

## 7. Decisões e pontos em aberto

### Decisões
1. **Instalação de plugins:** o Administrador **autoriza** o uso, mesmo que o Mestre copie o arquivo (UC-40, RF-71).
2. **"Ver como jogador":** **Must** (UC-32, RF-69).
3. **Rolagens secretas do Mestre:** entram no MVP (UC-63, RF-94).
4. **Mapa:** ocultar tokens é Must (RF-95). **Neblina de guerra e áreas ocultas** são **Should** (RF-99).
5. **Importação:** o usuário **digita o nome do objeto** para confirmar (UC-21, RF-52).
6. **Exclusão de conta:** **anonimização** (RN-98, RF-24, UC-04).

### Regra de negócio
- **RN-98 (revisada)** Ao excluir uma conta, o sistema **anonimiza** o usuário:
  - anotações e contribuições passam a constar como "usuário removido";
  - os dados pessoais são apagados;
  - as **mensagens de chat mantêm o nome de usuário** (apelido), para preservar o contexto das sessões para os demais participantes.
- **RN-99** Um **Mestre dono de campanhas não pode excluir a conta** enquanto não **transferir as campanhas a outro Mestre** ou **baixar o backup** delas. O sistema explica a pendência e oferece os dois caminhos.

### Decisões da última rodada
1. **Chat:** o nome de usuário é mantido nas mensagens.
2. **Mestre excluído:** a exclusão é impedida até transferir as campanhas ou baixar o backup (RN-99).

### Decisões complementares
1. **Apelido (nickname):** além do nome de usuário de login, cada conta possui um **apelido**, que é o nome exibido ao grupo (chat, histórico, presença). O sistema orienta a **não usar o nome real**.
2. **Troca de apelido:** o usuário pode trocar o apelido a qualquer momento, inclusive antes de excluir a conta, e a troca **vale retroativamente** nas mensagens e no histórico (RN-100).

### Regra de negócio
- **RN-100** Cada usuário tem um **apelido** exibido aos demais. O apelido pode ser alterado e a alteração vale retroativamente. Na exclusão da conta, as mensagens de chat **mantêm o apelido vigente** (RN-98).

### Em aberto
Nenhum. Ajuste decorrente: onde os textos acima dizem "nome de usuário" no chat e no histórico, vale o **apelido** (RN-100).

## 8. Próximos passos

1. Validar este documento.
2. **Modelo de domínio** e **atributos de qualidade** (`08-modelo-de-dominio.md`).
3. **ADRs**: stack, banco, tempo real (CRDT), plugins (sandbox), atualizador, acesso à internet, licenciamento do plugin de referência e metas numéricas.
