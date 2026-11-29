# RPGFree — Decisões da Rodada 4

> **ARQUIVADO** (2026-11-29). Documento de origem das rodadas de levantamento, mantido para consulta histórica. Foi **substituído** pela documentação consolidada: veja o [índice](../README.md). Os números de RN, RF, UC e as decisões aqui podem estar **desatualizados**.


> Status: **rascunho para validação**. Data: 2026-11-26.
> Fecha os pontos em aberto da seção 5 de [03-decisoes-rodada-3.md](03-decisoes-rodada-3.md). Onde há conflito, este documento prevalece.

## 1. Decisões

| # | Tema | Decisão |
|---|---|---|
| 1 | Backup da instância | O **Administrador** pode baixar e importar a **instância inteira** (RN-51 confirmada). |
| 2 | Plugin desativado ou removido | Os dados ficam **preservados e ocultos para todos, exceto o Administrador**. |
| 3 | Resgate do Administrador | **Comando local no servidor**, que exige acesso ao servidor. |
| 4 | Conflitos em tempo real | Estratégia híbrida (seção 2). |
| 5 | Mundo → campanha | Sincronização **entidade por entidade**, sem recarregar a campanha. |
| 6 | Acessibilidade | **WCAG 2.2 nível AA** como meta mínima, mais as 10 heurísticas de Nielsen. |
| 7 | Sessão e senha | Só a sessão do **Administrador** expira (padrão **30 min**, configurável). Os demais usuários têm **política mínima de senha**, **atraso progressivo** entre tentativas falhas e **encerramento manual de sessões** (ver R-01). |
| 8 | Janela offline | Padrão de **10 minutos**, configurável pelo Administrador entre **5 e 10 minutos**. |

## 2. Regras de negócio novas e revisadas

### Edição colaborativa e conflitos
- **RN-71** **Texto, anotações e campos longos** usam uma estrutura que **converge automaticamente** (família CRDT, ex.: Yjs). A tecnologia final será decidida em ADR.
- **RN-72** **Campos simples** (nome, nome curto, atributos) seguem **"último a escrever vence"**. Quando houver conflito, o usuário cuja alteração foi sobrescrita **é avisado** e o histórico (RN-41) preserva o valor anterior.
- **RN-73** No **mapa de combate**, o **servidor é a autoridade**: ele decide o estado final (posição de tokens, marcações) e o difunde a todos por eventos em tempo real.
- **RN-74** O cliente que perde a conexão pode continuar editando e **mesclar automaticamente ao reconectar**, desde que a desconexão tenha durado **no máximo 10 minutos**. O valor padrão é 10 minutos e o Administrador pode configurá-lo entre 5 e 10 minutos.
- **RN-75** Se a desconexão ultrapassar a janela, o sistema **não mescla automaticamente**: mostra as alterações locais para **revisão** e o usuário escolhe manter, descartar ou copiar.
- **RN-76** Ao reconectar, o **servidor valida as permissões** vigentes antes de aceitar as edições. Se a permissão foi retirada durante a desconexão, as edições são **rejeitadas** e o usuário é informado (RN-53).
- **RN-77** O histórico (RN-41) registra **versões legíveis** (por sessão de edição ou por intervalo), e não cada operação de tecla.

### Sincronização mundo → campanha
- **RN-56 (revisada)** O Mestre traz mudanças do mundo para a campanha **entidade por entidade**.
  - O sistema lista as entidades do mundo que mudaram desde o snapshot da campanha.
  - O Mestre escolhe quais aplicar, vendo as diferenças.
  - A aplicação **não exige recarregar toda a campanha**: os participantes recebem apenas a atualização da entidade afetada, em tempo real.
- **RN-78** Aplicar uma entidade à campanha **sobrescreve a versão da campanha** dessa entidade. O sistema avisa disso, pede confirmação e preserva a versão anterior no histórico.
- **RN-79** O **Texto do mestre** e o **Conteúdo** são tratados como campos distintos na sincronização (RN-29).
- **RN-55 (mantida)** As alterações da campanha nunca voltam para o mundo.

### Plugins
- **RN-59 (revisada)** Ao desativar ou remover um plugin:
  - os dados criados por ele são **preservados**;
  - ficam **ocultos para todos os usuários, exceto o Administrador**;
  - o sistema informa ao Mestre, **antes de desativar**, o que ficará indisponível;
  - reativar o plugin restaura a visibilidade.

### Instância e administração
- **RN-51 (confirmada)** O Administrador pode **baixar e importar a instância inteira** (usuários, mundos, campanhas, configurações e plugins ativos). A importação segue RN-38 a RN-40 e RN-50, com confirmação explícita e snapshots antes e depois.
- **RN-80** Se o Administrador perder a senha e o código de recuperação, o resgate é feito por um **comando local no servidor**. Quem tem **acesso ao servidor** é a única forma de resgate. O comando gera **credenciais temporárias**, e o Administrador deve definir nova senha e novo código no primeiro acesso.

### Sessão e senha
- **RN-81** A **sessão do Administrador expira** por inatividade. O padrão é **30 minutos** e o Administrador pode alterar o prazo. Exige novo login depois da expiração.
- **RN-82** As sessões de Mestre, Jogador e Espectador **não expiram** por inatividade.
- **RN-83** Todos os usuários seguem uma **política mínima de senha**: **mínimo de 8 caracteres** e **rejeição de senhas comuns** (lista embutida).
- **RN-84 (revisada)** O sistema **não bloqueia contas** por tentativas falhas. Em vez disso, aplica **atraso progressivo** entre tentativas consecutivas de login malsucedidas (por conta e por origem), que volta ao normal após um login bem-sucedido ou um período sem tentativas. Os parâmetros (atraso inicial, crescimento, teto) serão definidos em requisito.
- **RN-85** Todo usuário pode **ver suas sessões ativas e encerrá-las** manualmente (botão "Encerrar sessões"). O Administrador pode encerrar as sessões de qualquer usuário.
- **RN-86** Trocar a senha ou gerar um novo código de recuperação **encerra as demais sessões** do usuário.

### Acessibilidade e usabilidade
- **RN-46 (revisada)** A meta mínima é a **WCAG 2.2 nível AA**, aplicada a todas as telas, **incluindo o mapa de combate** na medida em que for tecnicamente viável (alternativas textuais e operação por teclado). As **10 heurísticas de Nielsen** guiam o desenho da interface.

## 3. Riscos aceitos e pendências

| ID | Risco | Situação |
|---|---|---|
| **R-01** | **Sessões sem expiração** para Mestre, Jogador e Espectador e **ausência de bloqueio de conta**. Um dispositivo perdido mantém a sessão válida, e a adivinhação de senha continua possível, só que mais lenta. | **Mitigado** por atraso progressivo (RN-84), política mínima de senha (RN-83) e encerramento manual de sessões (RN-85, RN-86). O risco residual é **aceito** para o cenário de uso (grupos de amigos, servidor próprio). Reavaliar se o projeto passar a ser hospedado publicamente em larga escala. |
| **R-02** | O "último a escrever vence" em campos simples pode **sobrescrever** trabalho de outro usuário. | Mitigado pelo aviso (RN-72) e pelo histórico (RN-41). |
| **R-03** | Edições feitas durante a janela offline podem gerar **resultados semanticamente estranhos** após a mescla automática. | Mitigado pela janela curta (RN-74) e pelo histórico. |
| **R-04** | O resgate do Administrador depende de **acesso ao servidor**. Em nuvem, isso significa acesso ao provedor. | Aceito. Documentar o procedimento. |

## 4. Implicações arquiteturais (acréscimos)

1. **Dois canais de tempo real distintos:**
   - o de **documentos** (CRDT, com validação de permissão na reconexão);
   - o de **eventos do mapa** (autoridade do servidor, baixa latência).
2. O servidor precisa guardar, **por cliente**, um marco de sincronização para decidir se a reconexão cabe na janela de 10 minutos.
3. A **sincronização por entidade** pede identificadores estáveis de entidade, que sobrevivam ao snapshot, e uma forma de calcular as diferenças entre mundo e campanha.
4. **Dados de plugin** exigem um modelo de armazenamento que permita **ocultar** sem apagar, com escopo por plugin e por campanha.
5. O **backup de instância** inclui o conjunto de plugins e suas versões, para que a restauração seja reproduzível.
6. Um **utilitário de linha de comando** do servidor precisa existir desde a primeira versão (resgate do Administrador, RN-80).
7. A **acessibilidade do mapa** é um tema de pesquisa próprio (ADR), por ser um componente visual e interativo.

## 5. Pontos em aberto

Nenhum. Os pontos da versão anterior deste documento foram resolvidos e incorporados às RN-74, RN-81, RN-83, RN-84, RN-85 e RN-86 e ao risco R-01. Os parâmetros finos (atraso progressivo, lista de senhas comuns) serão definidos nos requisitos não funcionais.

## 6. Próximos passos

Com as regras de negócio estabilizadas, a próxima etapa é gerar:

1. **Personas:** Administrador, Mestre, Jogador, Espectador, Desenvolvedor de plugin.
2. **Requisitos funcionais e não funcionais**, com rastreio às RN.
3. **Casos de uso** das Partes A e B.
4. **Atributos de qualidade** e **ADRs**.
