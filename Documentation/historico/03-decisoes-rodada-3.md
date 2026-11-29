# RPGFree — Decisões da Rodada 3

> **ARQUIVADO** (2026-11-29). Documento de origem das rodadas de levantamento, mantido para consulta histórica. Foi **substituído** pela documentação consolidada: veja o [índice](../README.md). Os números de RN, RF, UC e as decisões aqui podem estar **desatualizados**.


> Status: **rascunho para validação**. Data: 2026-11-26.
> Resolve os pontos da seção 4 de [02-decisoes-rodada-2.md](02-decisoes-rodada-2.md). Onde há conflito, este documento prevalece sobre os anteriores.

## 1. Decisões

| # | Tema | Decisão |
|---|---|---|
| 1 | Administrador | Existe o papel de **Administrador do sistema**, separado de Mestre, Jogador e Espectador. A mesma pessoa pode acumular os papéis de Administrador e Mestre. |
| 2 | Escopo do import | O import substitui **o objeto de origem do backup**: backup de mundo substitui o mundo, backup de campanha substitui a campanha, e assim por diante. |
| 3 | Contas de jogadores | Inicialmente **só o mestre cria**. **Convites** ficam para uma fase posterior. |
| 4 | Colaboração | **Tempo real com cursores** nos editores de texto e também **no mapa de combate**. |
| 5 | Código de recuperação | Código **aleatório, gerado pelo sistema e exibido uma única vez**. O próprio usuário ou o Administrador pode gerar um novo. |
| 6 | Atualizações | **Modelo misto**: manual por padrão, ou semiautomático se o administrador optar (ver seção 3). Fonte: **GitHub Releases**. |
| 7 | Plugins | O administrador/mestre coloca o plugin na **pasta de plugins**; depois o mestre **seleciona quais plugins estão ativos em cada campanha**. |
| 8 | Alterações em campanha | As alterações feitas na campanha **não voltam para o mundo**. O mestre pode, manualmente, trazer mudanças do mundo para a campanha (prioridade a definir, esperado Should/Could). |

## 2. Novas e revisadas regras de negócio

### Papéis e contas
- **RN-02 (revisada)** Os papéis são: **Administrador** (escopo do sistema) e **Mestre, Jogador e Espectador** (escopo da campanha). Uma mesma conta pode acumular papéis.
- **RN-47** O **Administrador** gerencia o sistema: usuários, plugins instalados, atualizações, backups da instância e configurações.
- **RN-33 (revisada)** Inicialmente, o **Mestre** cria as contas dos jogadores e espectadores de suas campanhas, definindo usuário e senha inicial. O fluxo de **convite** é uma evolução posterior. O **Administrador** pode criar e gerir qualquer conta.
- **RN-48** O sistema exibe o **código de recuperação uma única vez**, no momento da geração, e orienta o usuário a guardá-lo fora do sistema (RN-34 a RN-36).
- **RN-49** O **próprio usuário** (autenticado) ou o **Administrador** pode gerar um novo código de recuperação. Gerar um novo código invalida o anterior.
- **RN-37 (revisada)** Se o usuário perder a senha e o código, o **Administrador** redefine o acesso, gerando credenciais temporárias. O usuário é obrigado a definir nova senha e novo código no primeiro acesso. Nenhum papel enxerga as senhas ou o código de outro usuário.

### Import e backup
- **RN-38 (revisada)** O import substitui **o objeto correspondente ao backup** (mundo, campanha, etc.) e não afeta os demais.
- **RN-39 e RN-40 (mantidas)** Aviso, confirmação explícita e snapshots antes e depois.
- **RN-50** O backup deve identificar o **tipo de objeto** (mundo, campanha, ...) e a **versão do formato**, e o sistema recusa tipos incompatíveis com o alvo escolhido.
- **RN-51** O backup da **instância inteira** (todos os usuários e dados) é função do Administrador. *(a confirmar)*

### Colaboração
- **RN-17 (revisada)** A edição é **colaborativa em tempo real**, com indicação de **cursores e presença** dos participantes.
- **RN-52** O tempo real também vale para o **mapa de combate** (movimentação de tokens, marcações, etc.).
- **RN-53** A sincronização em tempo real **respeita as permissões** (RN-14, RN-15, RN-30): ninguém recebe, nem por eventos de tempo real, dados que não pode ver.
- **RN-54** O texto do mestre não participa de cursores ou presença para quem não pode vê-lo.

### Campanha e mundo
- **RN-55** As alterações feitas em uma campanha **não retornam ao mundo de origem**.
- **RN-56** O mestre poderá **trazer manualmente** alterações do mundo para a campanha. A forma (por entidade, com diferenças visíveis, com confirmação) será definida na fase de requisitos. *(prioridade Should/Could)*

### Plugins
- **RN-57** Os plugins são instalados copiando-os para a **pasta de plugins** do servidor.
- **RN-58** O **mestre ativa ou desativa** os plugins disponíveis **por campanha**. O Administrador pode bloquear plugins no sistema.
- **RN-59** Desativar um plugin não apaga os dados já criados por ele. O sistema precisa informar o que ficará indisponível. *(validar)*

### Atualizações
- **RN-60 a RN-70:** ver seção 3.

## 3. Atualizações (modelo misto)

### 3.1 Comportamento
- **RN-60** A **fonte oficial** das versões são os **GitHub Releases** do projeto. A URL deve ser **configurável** pelo administrador.
- **RN-61** O padrão é a atualização **manual**: o administrador baixa e instala por conta própria.
- **RN-62** A verificação automática de versões é **opt-in**: só ocorre se o **Administrador** habilitá-la.
- **RN-63** Com a opção habilitada, o sistema consulta periodicamente (no máximo uma vez por dia) e, havendo versão nova, mostra um **aviso** com a versão e o changelog.
- **RN-64** A atualização só é baixada e aplicada quando o Administrador **clica em "Desejo Atualizar"** (ou botão equivalente). **Nunca** é aplicada silenciosamente.
- **RN-65** Há dois canais: **estável** (padrão) e **pré-lançamento**, este último só por escolha explícita.

### 3.2 Cuidados necessários
1. **RN-66 Integridade e autenticidade.** O pacote baixado deve ter o **checksum SHA-256** verificado e, preferencialmente, a **assinatura digital** (ex.: minisign, cosign ou GPG). Falha na verificação aborta a atualização. Sem isso, o comprometimento da conta do GitHub distribuiria código malicioso a todas as instâncias.
2. **RN-67 Chave pública embutida.** A chave que valida as assinaturas vem **dentro do binário instalado**, nunca é baixada junto com a atualização.
3. **RN-68 Segurança e continuidade.**
   - Antes de aplicar, o sistema cria um **snapshot automático** (semelhante à RN-40).
   - A migração do banco é **versionada** e, se falhar, o sistema **reverte** ou se recusa a iniciar com mensagem clara, sem corromper dados.
   - O sistema **bloqueia ou alerta** se houver **sessão de jogo ativa** (Parte C) ou usuários conectados.
4. **RN-69 Privacidade e LGPD.**
   - A consulta é **opt-in** e documentada: o GitHub recebe o IP do servidor.
   - O sistema **não envia telemetria** nem identificadores da instância.
   - Sem internet, a checagem falha em silêncio e o sistema segue funcionando (uso offline).
5. **Limite de requisições.** A API pública do GitHub limita por IP. A consulta deve ser espaçada e tolerar falhas (nova tentativa mais tarde, sem insistência agressiva).
6. **Substituição do binário em execução.** No Windows, o executável em uso fica bloqueado. É necessário um **atualizador auxiliar** ou a troca do arquivo na reinicialização. No Linux, o pacote ou o script cobre o caso.
7. **Dependência de terceiro.** Se o GitHub estiver indisponível, a atualização manual continua possível. A URL configurável permite migrar de plataforma.
8. **Reversão.** O administrador deve poder **voltar à versão anterior** (binário anterior mantido + snapshot pré-atualização).
9. **RN-70 Cadeia de entrega.** As releases são geradas por **CI** (ex.: GitHub Actions) com builds reproduzíveis na medida do possível, **artefatos assinados** e changelog por versão.

### 3.3 Fluxo resumido
1. O Administrador habilita "verificar atualizações" (opt-in).
2. O servidor consulta os releases uma vez por dia.
3. Se houver versão nova, a interface do administrador exibe o aviso e o changelog.
4. O Administrador clica em **"Desejo Atualizar"** e escolhe o momento (o sistema alerta sobre sessões ativas).
5. O sistema baixa o pacote, verifica checksum e assinatura, cria o snapshot, migra e reinicia.
6. Em caso de falha, o sistema reverte e informa o motivo.

## 4. Implicações arquiteturais (acréscimos)

1. **Tempo real** nos editores e no mapa é requisito central. Convém avaliar **CRDT** (ex.: Yjs, Automerge) para o texto e um canal de eventos otimizado para o mapa. Será tema de ADR.
2. O **filtro de permissões** precisa estar também no **canal de tempo real** (RN-53), não só nas consultas.
3. **Backups tipados e versionados** (RN-50) pedem um formato de pacote bem definido (manifesto com tipo e versão).
4. O **atualizador** é um componente à parte, com cadeia de assinatura, e requer plano de **migração de banco** desde a primeira versão.
5. O sistema de **plugins por pasta com ativação por campanha** exige carregamento dinâmico e isolamento por campanha. Será tema de ADR (sandbox).
6. O papel de **Administrador** exige um **escopo separado** de autorização (sistema versus campanha).

## 5. Pontos em aberto

1. **Backup da instância (RN-51):** confirma que o Administrador também pode baixar e importar a instância inteira?
2. **Plugins desativados (RN-59):** o que acontece com os dados de um plugin quando ele é desativado ou removido? Ficam preservados e ocultos, ou são bloqueados?
3. **Recuperação por Administrador (RN-37):** se o Administrador perder a própria senha e o código, qual é o plano de resgate? (sugestão: comando local de linha de comando no servidor, que exige acesso físico ao servidor.)
4. **Conflitos em tempo real:** haverá resolução automática (CRDT) em todos os casos, inclusive após o usuário ficar offline por um tempo?
5. **Mundo → campanha (RN-56):** o mestre poderá trazer mudanças por entidade, com visualização de diferenças? Nível de prioridade desejado?
6. **Nível de acessibilidade:** confirmar WCAG 2.2 **AA** como meta mínima.
7. **Sessões e segurança de login:** tempo de expiração, bloqueio por tentativas, política mínima de senha?

## 6. Próximos passos

1. Validar este documento e responder aos pontos da seção 5.
2. Gerar o documento de **Personas** (Administrador, Mestre, Jogador, Espectador, Desenvolvedor de plugin).
3. Gerar **Requisitos Funcionais e Não Funcionais** com rastreio às RN.
4. Em seguida, **casos de uso** e **atributos de qualidade**, preparando os **ADRs** (stack, banco, tempo real, plugins, atualizador).
