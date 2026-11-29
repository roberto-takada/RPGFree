# RPGFree — Decisões da Rodada 2

> **ARQUIVADO** (2026-11-29). Documento de origem das rodadas de levantamento, mantido para consulta histórica. Foi **substituído** pela documentação consolidada: veja o [índice](../README.md). Os números de RN, RF, UC e as decisões aqui podem estar **desatualizados**.


> Status: **rascunho para validação**. Data: 2026-11-26.
> Resolve os pontos em aberto da seção 7 de [01-resumo-de-entendimento.md](01-resumo-de-entendimento.md) e acrescenta novas regras de negócio (RN-29 em diante). Onde há conflito, este documento prevalece.

## 1. Decisões

| # | Tema | Decisão |
|---|---|---|
| 1 | Publicar | A campanha é um **snapshot** do mundo. Depois de publicada, evolui de forma independente. |
| 2 | Segredos do mestre | Cada entidade tem dois campos distintos: **Conteúdo** (liberável aos jogadores) e **Texto do mestre** (nunca exposto a quem não é mestre). A granularidade de permissão é a **entidade e o campo**, sem controle por trecho. |
| 3 | Edição | **Idealmente colaborativa**. A estratégia técnica (tempo real ou por versão) fica para ADR. |
| 4 | Calendário | **Customizável** (meses, dias, eras, etc. definidos pelo mundo). |
| 5 | Importar | Permitido. Sobrescreve tudo, com snapshots automáticos antes e depois e confirmação explícita. |
| 6 | Autenticação | Login + senha + **senha de recuperação** descartável (ver RN-33 a RN-37). |
| 7 | Instalação | Pensada para o **usuário leigo**: binário para Windows e pacote ou `.sh` para Linux. |
| 8 | Plugins | Podem adicionar fichas, tipos de entidade, dados e UI. Sem preferência de linguagem por ora. |
| 9 | Histórico | Histórico de alterações das páginas **e** snapshots do mundo. |
| 10 | Acessibilidade e usabilidade | **WCAG 2.2** como meta, mais as **10 heurísticas de Nielsen**. |

## 2. Novas regras de negócio

### Publicação e conteúdo
- **RN-12 (revisada)** Publicar gera um **snapshot** independente. Alterar o mundo depois não altera campanhas já publicadas, e vice-versa.
- **RN-29** Cada entidade possui o campo **Conteúdo** e o campo **Texto do mestre**.
- **RN-30** O **Texto do mestre** é visível apenas ao mestre. Ele não aparece em campanhas para jogadores ou espectadores, nem em buscas, vínculos, API, exportações destinadas a jogadores ou histórico visível a eles.
- **RN-31** A visibilidade do **Conteúdo** depende da permissão concedida pelo mestre (RN-14, RN-15).
- **RN-32** O calendário é definido por cada mundo (unidades de tempo, nomes e eras customizáveis) e referenciado pela linha do tempo.

### Autenticação e recuperação
- **RN-33** O **mestre** cria usuários, definindo usuário e senha. *(validar: o "mestre" é o administrador do servidor?)*
- **RN-34** Cada usuário possui uma **senha de recuperação**, conhecida apenas por ele.
- **RN-35** Usar a senha de recuperação **invalida a senha de recuperação usada**. O usuário deve definir **nova senha** e **nova senha de recuperação** no mesmo fluxo.
- **RN-36** A senha de recuperação é **descartável e não recuperável**. O sistema guarda apenas o hash, nunca o valor.
- **RN-37** Se o usuário perder a senha e a senha de recuperação, o **mestre** pode redefinir o acesso, gerando uma nova senha de recuperação. O mestre nunca vê as senhas do usuário.

### Backup, importação e histórico
- **RN-10 (complementada)** O `.zip` gerado por Baixar deve ser **importável** e usar formato documentado e versionado.
- **RN-38** Importar **sobrescreve todo o conteúdo** do alvo da importação.
- **RN-39** Antes de importar, o sistema exibe aviso claro da sobrescrita e exige **confirmação explícita** do usuário.
- **RN-40** O servidor cria automaticamente um snapshot **antes** e outro **depois** da importação, para permitir reverter.
- **RN-41** Páginas e entidades mantêm **histórico de alterações** (quem, quando, o quê), com possibilidade de restaurar versões.
- **RN-42** Snapshots do mundo podem ser criados (manual e automaticamente) e restaurados.

### Colaboração
- **RN-17 (revisada)** A edição colaborativa é desejável. Deve haver tratamento de conflito, e o histórico (RN-41) é a rede de segurança.
- **RN-43** Alterações feitas por jogadores respeitam as permissões de edição concedidas (RN-15) e ficam registradas no histórico.

### Plugins
- **RN-21 (complementada)** Plugins podem adicionar **tipos de entidade, fichas, regras de dados/rolagem e elementos de interface**.
- **RN-44** Plugins não podem violar RN-30 (acesso ao Texto do mestre) nem acessar dados fora do que declararem e o administrador autorizar. *(requisito de segurança a detalhar em ADR)*

### Distribuição e instalação
- **RN-45** A instalação deve ser simples para leigos. Windows recebe um binário executável e Linux um pacote ou script `.sh`, sem exigir conhecimento de banco, containers ou linha de comando.

### Qualidade
- **RN-46** A interface deve atender à **WCAG 2.2** (nível-alvo a confirmar, sugerido AA) e às **10 heurísticas de usabilidade de Nielsen**.

## 3. Implicações arquiteturais (para ADRs futuros)

Isto não é decisão de stack, apenas as restrições que as decisões acima impõem.

1. **Distribuição simples** favorece um servidor com **poucas dependências externas**, empacotável como binário (por exemplo banco embarcado e front-end servido pelo próprio servidor). Isso pesa contra exigir Docker, Postgres ou Redis do usuário final.
2. **Segurança dos campos** (RN-30) exige que a filtragem aconteça **no servidor**, na camada de dados, e não na interface.
3. **Histórico e snapshots** (RN-41 e RN-42) sugerem um modelo de dados com versionamento (append-only ou event sourcing parcial).
4. **Edição colaborativa** (CRDT/OT versus bloqueio otimista) precisa de ADR próprio e combina com a mesa em tempo real (Parte C).
5. **Plugins** de várias linguagens e a segurança do servidor sugerem um modelo de **sandbox** (por exemplo WebAssembly ou processo isolado). Estudar em ADR.
6. **Snapshot na publicação** significa que o armazenamento cresce por campanha. Considerar deduplicação de assets (imagens).
7. **Binário para Windows e Linux** exige uma stack com boa história de **compilação multiplataforma e self-contained**.

## 4. Novos pontos em aberto

1. **Quem é o "mestre" na RN-33?** É o administrador da instância (quem instalou), ou qualquer mestre pode criar usuários? Existe um papel de **administrador** separado de Mestre, Jogador e Espectador?
2. **Escopo do import (RN-38):** sobrescreve apenas um mundo, uma campanha, ou **toda a instância** (todos os usuários e mundos)?
3. **Senha de recuperação:** que formato ela terá (frase gerada, código aleatório)? Será exibida uma única vez, com orientação para guardá-la offline?
4. **Colaboração:** em tempo real tipo Google Docs, com cursores simultâneos, ou basta aviso de "alguém está editando" com mesclagem ao salvar?
5. **Contas de jogadores em self-hosted:** o jogador se cadastra sozinho (convite/link) ou só o mestre cria? A criação pelo mestre reduz a coleta de dados (LGPD), mas exige mais trabalho dele.
6. **Atualização do binário:** haverá atualização automática ou manual? Migração de banco entre versões precisa ser segura (relacionado ao backup).
7. **Plugins:** como serão instalados (pasta, loja interna, `.zip`) e quem os aprova (administrador da instância)?
8. **Sincronizar campanha com mundo:** além do snapshot, o mestre poderá trazer manualmente alterações do mundo para a campanha? (esperado Could/Should)
9. **Alterações do jogador no snapshot:** o que o jogador altera na campanha volta para o mundo? (suposição: não)

## 5. Próximos passos

1. Validar este documento e responder aos pontos da seção 4.
2. Gerar o documento de **Personas** (Mestre, Jogador, Espectador, Administrador da instância, Desenvolvedor de plugin).
3. Gerar **Requisitos Funcionais e Não Funcionais** com rastreio às RN.
