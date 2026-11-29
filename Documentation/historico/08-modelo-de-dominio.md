# RPGFree — Modelo de Domínio (rascunho)

> **ARQUIVADO** (2026-11-29). Documento de origem das rodadas de levantamento, mantido para consulta histórica. Foi **substituído** pela documentação consolidada: veja o [índice](../README.md). Os números de RN, RF, UC e as decisões aqui podem estar **desatualizados**.


> Status: **rascunho para validação**. Data: 2026-11-26.
> Modelo **conceitual e independente de tecnologia**. Não define tabelas, banco ou linguagem. Isso fica para os ADRs. Deriva de [06-requisitos.md](06-requisitos.md) e [07-casos-de-uso.md](07-casos-de-uso.md), com as regras de negócio (RN) dos documentos 01 a 05.

## 1. Contextos do domínio

O sistema se divide em contextos com responsabilidades claras. Os limites ajudam a decidir módulos, permissões e testes.

| Contexto | Responsabilidade | Partes |
|---|---|---|
| **Identidade e Acesso** | Usuários, apelidos, senhas, código de recuperação, sessões, papéis. | Sistema |
| **Mundo** | Conteúdo autoral do Mestre: entidades, vínculos, calendário, linha do tempo, genealogia, mídia. | A |
| **Campanha** | Cópia jogável do mundo (snapshot), participantes, permissões, sincronização por entidade. | B |
| **Versionamento** | Histórico de alterações e snapshots, comum a Mundo e Campanha. | A, B |
| **Plugins** | Extensões, autorização, ativação por campanha, dados de plugin. | Sistema |
| **Mesa** | Sessões, chat, dados, mapa, tokens, fichas, handouts, em tempo real. | C |
| **Pacotes (Backup)** | Exportação e importação em `.zip` versionado. | Sistema |
| **Administração** | Configurações, atualização, instância. | Sistema |

## 2. Visão geral das relações

```mermaid
classDiagram
  direction LR
  class Usuario
  class Sessao
  class Mundo
  class Entidade
  class Campanha
  class Participante
  class Permissao
  class SessaoDeJogo
  class Mapa
  class Token
  class Mensagem
  class Plugin
  class Snapshot
  class Versao

  Usuario "1" --> "*" Sessao : abre
  Usuario "1" --> "*" Mundo : cria (Mestre)
  Mundo "1" *-- "*" Entidade
  Mundo "1" --> "*" Campanha : publica (snapshot)
  Campanha "1" *-- "*" Entidade : cópia
  Campanha "1" *-- "*" Participante
  Usuario "1" --> "*" Participante
  Participante "1" --> "*" Permissao
  Permissao "*" --> "1" Entidade
  Campanha "1" *-- "*" SessaoDeJogo
  SessaoDeJogo "1" *-- "*" Mensagem
  SessaoDeJogo "1" *-- "*" Mapa
  Mapa "1" *-- "*" Token
  Entidade "1" --> "*" Versao
  Mundo "1" --> "*" Snapshot
  Campanha "1" --> "*" Snapshot
  Campanha "*" --> "*" Plugin : ativa
```

## 3. Contexto: Identidade e Acesso

### 3.1 Usuario
| Atributo | Descrição | RN |
|---|---|---|
| `id` | Identificador estável. | n/a |
| `login` | Nome de login, único na instância. | RN-01 |
| `apelido` | Nome exibido aos demais, **alterável**, com efeito retroativo. Não deve ser o nome real. | RN-100 |
| `senhaHash` | Somente hash, nunca o valor. | RNF-04 |
| `codigoRecuperacaoHash` | Hash do código de recuperação vigente. Descartável, nunca recuperável. | RN-34 a RN-36 |
| `papelSistema` | **Administrador** ou comum. | RN-47 |
| `estado` | Ativo, desativado, **anonimizado** (excluído). | RN-98 |
| `trocaSenhaObrigatoria` | Verdadeiro após criação ou redefinição por terceiros. | RN-37 |
| `criadoPor` | Quem criou a conta (Mestre ou Administrador). | RN-33 |

Dados pessoais (se houver, como e-mail e nome real) ficam **separados** do apelido e do login, para poderem ser apagados na anonimização sem afetar o histórico.

### 3.2 Sessao (de login)
`id`, `usuario`, `dispositivo`, `criadaEm`, `ultimaAtividade`, `expiraEm` (só para Administrador). Pode ser **encerrada** pelo usuário ou pelo Administrador (RN-85, RN-86).

### 3.3 Papéis
- **Administrador:** papel do **sistema**, atribuído ao Usuario.
- **Mestre, Jogador, Espectador:** papéis **por campanha**, atribuídos pelo `Participante` (seção 5.2). Uma pessoa pode ter papéis diferentes em campanhas diferentes e acumular com o de Administrador (RN-02, RN-03).

## 4. Contexto: Mundo

### 4.1 Mundo
`id`, `nome`, `descricao`, `idioma`, `donos[]` (**um ou mais Mestres**, com os mesmos poderes), `calendario` (1), `criadoEm`. **Contém** entidades, eventos, relações e mídia. É o "molde" (RN-04).

### 4.2 Entidade (conceito central)
Unidade de conteúdo do mundo (e da campanha). O tipo define quais campos extras existem.

| Atributo | Descrição | RN |
|---|---|---|
| `id` | **Identificador estável**, que sobrevive à publicação e é a base do vínculo e da sincronização por entidade. | RN-56 |
| `tipo` | Personagem, Local, Item, Criatura, ou tipos adicionados por **plugin**. | RN-04, RN-21 |
| `nomeCompleto` | Nome oficial (ex.: "República Federativa do Brasil"). | RN-06 |
| `nomeCurto` | Identificador para vínculo (ex.: "Brasil"). Único dentro do tipo. | RN-06, RN-07 |
| `conteudo` | Texto rich text, **liberável** aos jogadores. | RN-29 |
| `textoMestre` | Texto rich text **privado**, nunca exposto a quem não é Mestre. | RN-29, RN-30 |
| `camposDoTipo` | Campos estruturados definidos pelo tipo ou plugin (ex.: atributos da ficha). | RN-21 |
| `versaoAtual` | Aponta para a última `Versao`. | RN-41 |

**Decisão de modelagem:** `conteudo` e `textoMestre` são **campos separados com armazenamento e acesso separados**. A filtragem acontece no servidor e o `textoMestre` nem sai do servidor para quem não é Mestre (RN-30, RNF-03). Isso é invariante de segurança, não apenas de interface.

### 4.3 Vinculo
Referência de uma entidade (ou trecho de texto) a outra **pelo `id`**, criada ao digitar `tipo:nomecurto`.
- Atributos: `origem` (entidade e campo), `destino` (entidade), `rotuloExibido`.
- É **referência viva**: o texto mostra o `nomeCurto` atual do destino (RN-08).
- Por ser por `id`, alterar o nome curto **não quebra** vínculos.
- Na campanha, o vínculo para entidade **não liberada** não revela nome nem existência (RN-14).

### 4.4 Calendario
`id`, `nome`, unidades de tempo (`diasPorSemana`, `meses[]` com nome e duração, `eras[]`), nomes dos dias. Um mundo possui **um** calendário (RN-32). Calendários podem vir de plugin (futuro).

### 4.5 EventoLinhaDoTempo
`id`, `titulo`, `data` (no calendário do mundo, com precisão: dia, mês, ano ou era), `descricao`, `entidadesRelacionadas[]`. Tem `conteudo` e `textoMestre`, como as entidades (RN-29).

### 4.6 Relacao (genealogia)
`id`, `tipoRelacao` (pai/mãe, filho/filha, cônjuge, etc.), `de` (Personagem), `para` (Personagem), `periodo` opcional. A árvore é uma **visão derivada** destas relações. Invariante: **sem ciclos de ascendência** (UC-14).

### 4.7 Midia
Imagens e outros arquivos: `id`, `nome`, `tipo`, `tamanho`, `hash`, `textoAlternativo` (acessibilidade, obrigatório para handouts), `dono`. Referenciada por entidades, mapas e handouts. O `hash` permite **deduplicar** entre mundo e campanhas (snapshot sem duplicar arquivos).

## 5. Contexto: Campanha

### 5.1 Campanha
`id`, `nome`, `mundoOrigem` (referência opcional, não vinculante), `snapshotOrigemId` (marco do mundo na publicação), `criadaEm`, `estado`. Contém **cópias** de entidades, eventos, relações e calendário do mundo, com **evolução independente** (RN-12, RN-55).

### 5.2 Participante
`id`, `campanha`, `usuario`, `papel` (**Mestre, Jogador, Espectador**), `personagensControlados[]` (**um ou mais** personagens que ele controla, com um **principal**). Uma campanha tem **um ou mais Mestres, todos com os mesmos poderes** (RN-101).

### 5.3 EntidadeDeCampanha
É a **cópia** da entidade do mundo dentro da campanha.
- Mantém o **mesmo `id`** da entidade de origem, e `entidadeOrigemId` + `versaoOrigem` indicam de onde veio e qual versão do mundo ela reflete (permite listar "mudanças do mundo", RN-56).
- Pode ser **criada só na campanha** (sem origem).
- Evolui livremente. **Nunca** altera o mundo (RN-55).
- Tem os mesmos campos `conteudo` e `textoMestre`.

### 5.4 Permissao
Concessão do Mestre sobre **o conteúdo** de uma entidade.

| Atributo | Descrição |
|---|---|
| `participante` | Quem recebe (ou "todos os jogadores"). |
| `entidade` | O alvo. |
| `ver` | Pode ler o `conteudo`. |
| `alterar` | Pode editar o `conteudo` (implica `ver`). |

Regras:
- **Padrão:** nada liberado a jogadores (RN-14).
- O `textoMestre` **não é liberável** por nenhuma permissão (RN-30).
- Espectador não recebe `alterar`. Seu acesso é só ao que está **ao vivo** (RN-16, RN-87).
- Revogar uma permissão tem efeito **imediato**, inclusive em edições em andamento (RN-76).

### 5.5 MudancaDoMundo (derivada)
Não é armazenada: calcula-se comparando a `versaoOrigem` de cada `EntidadeDeCampanha` com a versão atual no mundo. Alimenta o UC-35. Aplicar uma mudança **sobrescreve** a versão da campanha e preserva a anterior no histórico (RN-78).

## 6. Contexto: Versionamento

### 6.1 Versao
Registro **legível** de um estado de uma entidade ou página: `id`, `entidade`, `numero`, `autor` (Usuario, via apelido), `criadaEm`, `conteudo`, `textoMestre`, `camposDoTipo`, `origem` (edição, restauração, sincronização do mundo, importação).
- Agrupa edições por **intervalo ou sessão de edição**, não por tecla (RN-77).
- Restaurar gera **nova versão** (não apaga as demais) (RN-41).
- O `textoMestre` de uma versão herda a regra de acesso do campo: **nunca** visível a não-mestres.

### 6.2 Snapshot
Estado completo de um Mundo ou de uma Campanha em um instante: `id`, `alvo`, `nome`, `tipo` (**manual**, automático antes/depois de importação, antes de atualização, antes de restauração), `criadoEm`, `criadoPor`.
- **Publicar** gera um snapshot do mundo que serve de base da campanha (RN-12).
- Restaurar um snapshot cria antes outro do estado atual (UC-18).
- Mídia é **referenciada por hash**, sem duplicar arquivos.

## 7. Contexto: Plugins

### 7.1 Plugin
`id`, `nome`, `versao`, `versaoApi` compatível, `autor`, `licenca`, `permissoesDeclaradas[]`, `estado` (**aguardando autorização, autorizado, bloqueado**), `contribuicoes` (tipos de entidade, fichas, regras de dados, elementos de interface) (RN-21).

### 7.2 AtivacaoDePlugin
`campanha`, `plugin`, `ativoDesde`. O Mestre ativa e desativa por campanha, e o Administrador pode bloquear no sistema (RN-58). O plugin só pode ser ativado se estiver **autorizado** (RF-71).

### 7.3 DadosDePlugin
Dados criados pelos plugins, **marcados com o plugin de origem** e a campanha.
- Plugin desativado ou removido: dados **preservados e ocultos** para todos, exceto o Administrador (RN-59).
- O plugin só acessa o que declarou e o Administrador autorizou. Nunca acessa `textoMestre` fora das regras (RN-44).

## 8. Contexto: Mesa (Parte C)

### 8.1 SessaoDeJogo
`id`, `campanha`, `titulo`, `agendadaPara`, `estado` (agendada, em andamento, encerrada), `conteudoPuxado[]` (entidades, mapas, handouts levados à mesa), `participantesPresentes[]`. Representa o encontro de jogo (RN-18).

### 8.2 Mensagem (chat)
`id`, `sessao`, `canal` (**Jogadores** ou **Espectadores**), `autor` (Participante, exibido pelo **apelido vigente**), `texto`, `enviadaEm`.
- **Jogador:** lê e escreve só no canal Jogadores.
- **Espectador:** lê os dois, escreve só em Espectadores.
- **Mestre:** vê e escreve nos dois.
- O Mestre pode **silenciar** espectadores, **desativar** o canal dos espectadores ou **desligar** a leitura do canal dos jogadores por espectadores, por sessão (RN-90, RN-96).
- Após a exclusão do autor, a mensagem **mantém o apelido** (RN-98, RN-100).

### 8.3 Rolagem
`id`, `sessao`, `autor`, `expressao`, `resultadoDetalhado`, `visibilidade` (**pública** ou **secreta do Mestre**), `geradaEm`. O **servidor** calcula o resultado (UC-63). As regras vêm do plugin de sistema (ex.: SRD d20).

### 8.4 Mapa e Token
- **Mapa:** pertence à **campanha** (relação **1 para N**: uma campanha tem inúmeros mapas, reutilizáveis entre sessões). Atributos: `id`, `campanha`, `nome`, `imagem` (Midia), `grade` (tamanho e escala), `areasOcultas[]` *(Should, neblina de guerra)*.
- **EstadoDeTokens:** cada mapa pode ter **vários estados** de tokens (por sessão ou cena), com `id`, `mapa`, `sessao` (opcional), `nome`, `criadoEm`. O estado define quais tokens existem e onde estão.
- **Token:** `id`, `estadoDeTokens`, `entidade` (personagem, NPC ou criatura), `posicao`, `imagem`, `visivelParaJogadores`, `controlador` (Participante).
- **Regras:** o **servidor é a autoridade** da posição final (RN-73). O Jogador só move tokens que **controla**. O Mestre move todos e controla a **visibilidade** (RN-52).

### 8.5 Ficha
É uma **Entidade** de tipo Personagem ou NPC cuja estrutura de `camposDoTipo` é fornecida pelo **plugin de sistema** ativo (RN-21). Um Jogador edita a ficha de **cada um** dos seus `personagensControlados` (RN-102). O Mestre edita todas. O cálculo automático (modificadores, etc.) vem das regras do plugin.

### 8.6 Handout
`id`, `sessao`, `midia`, `textoAlternativo`, `compartilhadoCom[]` (jogadores selecionados ou todos), `compartilhadoEm`. O Mestre escolhe quem vê (UC-66).

## 9. Contextos de apoio

### 9.1 Pacote de Backup
Arquivo `.zip` com `manifesto` (`tipoDeObjeto`: mundo, campanha, instância; `versaoDoFormato`; `geradoEm`; `versaoDoSistema`), dados e mídia. Regras: **tipo compatível** com o alvo, **versão suportada**, **substitui apenas o objeto-alvo** e cria snapshots antes e depois (RN-38 a RN-40, RN-50, RN-51).

### 9.2 Configuracao da instância
Parâmetros do Administrador: janela offline (5 a 10 min, padrão 10), prazo da sessão do Administrador (padrão 30 min), verificação de versões (opt-in), URL de releases, canal (estável ou pré-lançamento) (RN-60 a RN-65, RN-74, RN-81).

### 9.3 Release/Atualização
`versaoAtual`, `versaoDisponivel`, `changelog`, `assinaturaVerificada`, `estadoDaAtualizacao`. Cada atualização cria um snapshot antes e permite reverter (RN-66 a RN-68).

## 10. Visibilidade: quem vê o quê

Resumo das regras de acesso sobre os dados da campanha. O servidor aplica todas.

| Dado | Mestre | Jogador | Espectador |
|---|:-:|:-:|:-:|
| `conteudo` da entidade | ✔ | Só se **permissão ver** | Só o que está **ao vivo** |
| `textoMestre` | ✔ | ✘ | ✘ |
| Editar `conteudo` | ✔ | Só se **permissão alterar** | ✘ |
| Existência/nome de entidade não liberada (busca, vínculos) | ✔ | ✘ | ✘ |
| Histórico de versões | ✔ (completo) | Só do que pode ver, **sem textoMestre** | ✘ |
| Canal de chat dos jogadores | ✔ | Lê e escreve | Lê (se o Mestre permitir, RN-96) |
| Canal de chat dos espectadores | ✔ | ✘ | Lê e escreve (salvo silenciado) |
| Rolagem pública | ✔ | ✔ | ✔ (ao vivo) |
| Rolagem secreta | ✔ | ✘ | ✘ |
| Tokens | Todos | Os visíveis; move os seus | Os visíveis, só leitura |
| Dados de plugin desativado | Oculto | Oculto | Oculto (só o Administrador vê) |

## 11. Invariantes do domínio

1. **Isolamento do `textoMestre`:** nunca é entregue a um não-Mestre por nenhum canal (API, busca, histórico, vínculos, tempo real, exportação para jogadores) (RN-30, RN-54).
2. **Snapshot independente:** alterar um mundo não altera campanhas publicadas, e alterar uma campanha não altera o mundo (RN-12, RN-55).
3. **Identidade estável de entidade:** o `id` não muda e sobrevive à publicação (RN-56).
4. **Nome curto único** dentro do tipo de entidade, por mundo ou campanha (RN-07).
5. **Sem ciclos** na genealogia (UC-14).
6. **Histórico nunca é sobrescrito:** restaurar cria nova versão (RN-41).
7. **Código de recuperação descartável:** cada uso o invalida e gera um novo (RN-35).
8. **Importação substitui só o objeto-alvo** e sempre deixa snapshots antes e depois (RN-38 a RN-40).
9. **Mestre dono de campanhas** não pode ser excluído antes de transferir ou baixar o backup (RN-99).
10. **Servidor autoritativo** na posição de tokens e no resultado das rolagens (RN-73, UC-63).
11. **Permissão revogada** vale imediatamente, inclusive para edições em curso (RN-76).

## 12. Glossário atualizado

Termos do doc. 01 mantidos, mais: **Apelido** (nome exibido, RN-100), **EntidadeDeCampanha** (cópia da entidade na campanha), **Vínculo** (referência por `id`), **Permissão** (ver/alterar sobre o `conteudo`), **Versão** (estado legível de uma entidade), **Snapshot** (estado completo de mundo/campanha), **Pacote** (arquivo `.zip` de backup), **Sessão de login** (acesso autenticado) versus **Sessão de jogo** (encontro da mesa).

> Atenção ao termo **"sessão"**: nos documentos ele aparece com dois sentidos (login e jogo). No domínio, os nomes distintos `Sessao` (login) e `SessaoDeJogo` evitam a confusão.

## 13. Decisões e pontos em aberto

### Decisões
1. **Vários Mestres:** uma campanha pode ter vários Mestres, **todos com os mesmos poderes**, e um mundo pode ter **vários donos** (RN-101).
2. **Organização das entidades:** em avaliação (ver ponto em aberto 1).
3. **Personagens controlados:** um Jogador pode controlar **mais de um** personagem, e isso é **MVP** das Partes B e C (RN-102).
4. **Permissão em lote:** seleção múltipla no MVP. Agrupamentos por tipo, pasta ou tag depois.
5. **Mapas e tokens:** **1 para N** entre campanha e mapa, e cada mapa tem **vários estados de tokens**.
6. **Retenção do histórico de chat e rolagens:** a **sessão mais recente** fica em **cache** (acesso rápido). As **sessões anteriores** vão para **armazenamento frio comprimido** (RN-103).
7. **Plugins e Texto do mestre:** tipos de entidade de plugin **sempre** têm `textoMestre`, obrigatório.

### Regras de negócio novas
- **RN-101** Uma campanha pode ter **vários Mestres** com os mesmos poderes, e um mundo pode ter **vários donos**. Isso permite a transferência de campanhas (RN-99). O **último Mestre** não pode se remover nem ser removido: para sair, precisa transferir o papel a outro participante (RN-105). Todos os Mestres veem o `textoMestre` uns dos outros.
- **RN-102** Um Jogador pode controlar **vários personagens**, com um **principal**. Cada personagem tem ficha e token próprios.
- **RN-103** O histórico de chat e rolagens da **sessão mais recente** fica em cache **por tempo indeterminado, até ser substituída** pela sessão seguinte. As anteriores são movidas para **armazenamento frio comprimido**, recuperáveis sob demanda. A recuperação pode ser mais lenta. Os backups incluem esses dados.
- **RN-106** O tempo de permanência no armazenamento frio é **definido pelo Mestre** por campanha. O **padrão é 90 dias**. Passado o prazo, a sessão antiga é apagada, após aviso ao Mestre e com a possibilidade de **baixar antes** o histórico (ou o backup).
- **RN-107** A organização das entidades no MVP é por **tipo, pastas e tags**. A organização por **relações** (estrutura derivada dos vínculos) é o **estado final** desejado, fora do MVP.
- **RN-105** O último Mestre de uma campanha não pode ser removido nem se remover sem antes transferir o papel.
- **RN-104** Todo tipo de entidade, inclusive os de plugin, possui obrigatoriamente o campo `textoMestre` (isolamento, invariante 1).

### Decisões da última rodada
1. **Organização:** **pastas + tags** no MVP, **relações como organização** no estado final (RN-107).
2. **Último Mestre:** não pode ser removido nem se remover sem transferir (RN-105).
3. **Cold storage:** a última sessão fica sem prazo até ser substituída. As anteriores ficam por um prazo **definido pelo Mestre**, com **padrão de 90 dias** (RN-103, RN-106).
4. **Texto do mestre:** todos os Mestres veem o `textoMestre` uns dos outros (RN-101).

### Em aberto
Nenhum. Ajuste: no ponto 4 da seção anterior, "agrupamentos por tipo, pasta ou tag" para permissões em lote passam a ser possíveis assim que pastas e tags existirem (no MVP, seleção múltipla e por pasta).

## 14. Próximos passos

1. Modelo de domínio fechado nesta rodada.
2. **ADRs**, na ordem de impacto: modelo de dados e armazenamento, **tempo real e colaboração (CRDT)**, **plugins e sandbox**, stack e empacotamento, atualizador, **acesso à internet**, licenciamento do plugin de referência e metas numéricas.
3. Plano de entrega (roadmap em marcos) e organização do repositório.
