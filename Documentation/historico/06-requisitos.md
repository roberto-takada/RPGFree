# RPGFree — Requisitos (rascunho)

> **ARQUIVADO** (2026-11-29). Documento de origem das rodadas de levantamento, mantido para consulta histórica. Foi **substituído** pela documentação consolidada: veja o [índice](../README.md). Os números de RN, RF, UC e as decisões aqui podem estar **desatualizados**.


> Status: **rascunho para validação**. Data: 2026-11-26.
> Deriva das regras de negócio (RN) dos documentos [01](01-resumo-de-entendimento.md) a [05](05-personas.md). Onde uma RN foi revisada, vale a versão mais recente. Prioridades em MoSCoW: **M** (Must), **S** (Should), **C** (Could).
> Personas citadas: **MA** Marina (Mestre), **CA** Caio (Jogador), **RA** Rafael (Administrador), **LU** Dona Lúcia (Espectador), **BR** Bruno (Dev de plugin), **HE** Helena (acessibilidade), **JO** Joãozinho (guia passo a passo).
> Partes: **A** Criador de Mundos, **B** Gestor de Campanhas, **C** Mesa. A **Parte C entra no MVP de forma parcial** (mapa de combate, chat, rolagem de dados e fichas). O desenvolvimento segue a ordem A → B → C, mas o MVP só é considerado entregue com a Parte C parcial funcionando.

## 1. Escopo e premissas

- Web + servidor é o único Must de plataforma. Mobile e desktop são Should, e a arquitetura deve considerá-los (RN-24).
- Self-hosted, dados locais por padrão (RN-23). Binário para Windows e pacote/`.sh` para Linux (RN-45).
- Interface em **PT-BR e EN** desde o início (seção 1 do doc. 01).
- Conteúdo próprio e OGL/similar (RN-26).
- **Dentro do MVP:** Partes A e B completas e a **Parte C parcial**: mapa de combate com tokens, chat, rolagem de dados, fichas de personagens e NPCs e handouts de imagem.
- **Fora do MVP:** importação de outras ferramentas (RN-91), jogador sem conta (RN-92), acesso à internet pelo Wizard (RN-94), comunidade/marketplace, IA (handouts de imagem entram no MVP).
- **Qualidade de engenharia:** testes automatizados desde o início e execução obrigatória no GitHub a cada commit e pull request (RNF-21 a RNF-24).

## 2. Requisitos funcionais

### 2.1 Instalação e Setup Wizard
| ID | Requisito | Pri. | RN | Personas |
|---|---|---|---|---|
| RF-01 | O sistema é instalado **por usuário** (sem privilégios de administrador) por binário (Windows) ou pacote/`.sh` (Linux), sem exigir Docker ou banco externo. No MVP roda **como aplicativo**, não como serviço. | M | RN-45, RN-112, RN-113 | JO, MA, RA |
| RF-02 | No primeiro uso, um **Setup Wizard** guia o usuário passo a passo, sem jargão. | M | RN-89 | JO, MA |
| RF-03 | O Wizard cria a conta do Administrador e exibe o **código de recuperação uma única vez**. | M | RN-48, RN-89 | JO, RA |
| RF-04 | O Wizard oferece os modos **só neste computador** e **rede local**, mostrando o endereço de acesso e permitindo copiá-lo. | M | RN-95 | JO |
| RF-05 | O Wizard termina com uma lista de "primeiros passos" (criar mundo, convidar jogador, fazer backup). | M | RN-89 | JO |
| RF-06 | Guia de acesso fora da rede local, na documentação e na ajuda contextual, cobrindo **abertura de portas no roteador (guiada)** e **hospedagem em VPS**, com avisos de CGNAT, segurança e privacidade. | M | RN-97, RN-114 | JO, MA |
| RF-07 | O Wizard configura acesso pela internet (rede, endereço, porta), com teste de conexão e opção de desfazer. | C | RN-94 | JO |
| RF-08 | **Ajuda contextual** persistente (dicas na tela, tutoriais reabríveis), ativável e desativável. | S | RN-93 | JO, DL |

### 2.2 Contas, papéis e segurança de acesso
| ID | Requisito | Pri. | RN | Personas |
|---|---|---|---|---|
| RF-10 | Login por usuário e senha. O acesso exige conta. | M | RN-01 | todas |
| RF-11 | Papéis: **Administrador** (sistema) e **Mestre, Jogador, Espectador** (por campanha). Papéis acumuláveis. | M | RN-02, RN-03, RN-47 | todas |
| RF-12 | O Mestre cria as contas de jogadores e espectadores, definindo usuário e senha inicial. | M | RN-33 | MA |
| RF-13 | O Administrador cria e gere qualquer conta. | M | RN-47 | RA |
| RF-14 | **Código de recuperação** aleatório, exibido uma única vez. Usá-lo invalida o código e exige nova senha e novo código. | M | RN-34 a RN-36, RN-48 | CA, RA |
| RF-15 | O usuário ou o Administrador pode gerar um novo código, invalidando o anterior. | M | RN-49 | CA, RA |
| RF-16 | O Administrador redefine o acesso de quem perdeu senha e código (credenciais temporárias, troca obrigatória). | M | RN-37 | RA |
| RF-17 | **Comando local** no servidor para resgate do Administrador. | M | RN-80 | RA |
| RF-18 | Política mínima de senha: 8 caracteres, rejeitando senhas comuns. | M | RN-83 | todas |
| RF-19 | **Atraso progressivo** entre tentativas de login falhas, sem bloquear a conta. | M | RN-84 | todas |
| RF-20 | Ver as sessões ativas e **encerrá-las**. O Administrador encerra as de qualquer usuário. Trocar senha ou código encerra as demais. | M | RN-85, RN-86 | CA, RA |
| RF-21 | A sessão do **Administrador expira** por inatividade (padrão 30 min, configurável). As demais **não expiram por inatividade**, mas têm **limite absoluto de 90 dias**. | M | RN-81, RN-82 | RA |
| RF-22 | Convites para entrar na campanha. | C | RN-33 | MA |
| RF-23 | Conta de convidado temporária criada pelo Mestre. | C | RN-92 | MA |
| RF-25 | Cada conta tem um **apelido** exibido aos demais (chat, histórico, presença), alterável a qualquer momento, com efeito retroativo. O sistema orienta a não usar o nome real. | M | RN-100 | todas |
| RF-26 | Opção **"dispositivo compartilhado"** no login: sessão curta (padrão 2 h de inatividade, 12 h no total) e **limpeza do cache local** ao sair. | M | RN-120 | todas |
| RF-24 | **Exclusão de conta com anonimização**: o conteúdo criado pelo usuário é preservado como "usuário removido", sem dados pessoais. O **apelido** (RN-100) permanece nas mensagens de chat. Mestre com campanhas só exclui após transferi-las ou baixar o backup. | M | RN-98, RN-99 | todas |

### 2.3 Parte A: Criador de Mundos
| ID | Requisito | Pri. | RN | Personas |
|---|---|---|---|---|
| RF-30 | Criar, editar, listar e excluir **mundos**. | M | RN-04 | MA |
| RF-31 | Entidades: **personagens, locais, itens, criaturas (bestiário)**, com nome completo e **nome curto**. | M | RN-04, RN-06 | MA |
| RF-32 | Cada entidade tem os campos **Conteúdo** e **Texto do mestre**. | M | RN-29 | MA |
| RF-33 | Editor **rich text** estilo "docs". | M | RN-05 | MA |
| RF-34 | **Salvamento em cache local** contínuo para não perder conteúdo. | M | RN-05 | MA |
| RF-35 | **Vínculo por digitação** (`tipo:nomecurto`) que exibe o nome curto e navega até a entidade. Vínculos são referências vivas. | M | RN-07, RN-08 | MA |
| RF-36 | **Árvores genealógicas** entre personagens. | M | seção 6 do doc. 01 | MA |
| RF-37 | **Linha do tempo**. | M | RN-04 | MA |
| RF-38 | **Calendário customizável** (meses, dias, eras), referenciado pela linha do tempo. | M | RN-32 | MA |
| RF-39 | **Histórico de alterações** por página/entidade, com restauração de versões. | M | RN-41 | MA |
| RF-40 | **Snapshots** do mundo, manuais e automáticos, com restauração. | M | RN-42 | MA |
| RF-41 | **Edição colaborativa** em tempo real com cursores e presença. | M | RN-17, RN-71 | MA |
| RF-42 | Campos simples com "último a escrever vence", aviso a quem foi sobrescrito e valor anterior no histórico. | M | RN-72 | MA |
| RF-43 | Mapas, geradores aleatórios e outros tipos de entidade via **plugin**. | S | RN-21 | MA, BR |

### 2.4 Backup, importação e publicação
| ID | Requisito | Pri. | RN | Personas |
|---|---|---|---|---|
| RF-50 | **Baixar** o mundo como `.zip` (backup), em formato documentado e versionado, com tipo e versão no manifesto. | M | RN-10, RN-50 | MA |
| RF-51 | **Importar** um `.zip` substitui apenas o objeto correspondente (mundo, campanha). | M | RN-38, RN-50 | MA |
| RF-52 | Aviso de sobrescrita e **confirmação explícita** antes de importar, exigindo que o usuário **digite o nome do objeto**. | M | RN-39 | MA, JO |
| RF-53 | Snapshot automático **antes e depois** da importação. | M | RN-40 | MA |
| RF-54 | O sistema recusa importar um tipo de backup incompatível com o alvo. | M | RN-50 | MA |
| RF-55 | **Publicar** o mundo cria uma campanha como **snapshot independente**, com jogadores e permissões. | M | RN-11, RN-12 | MA |
| RF-56 | Um mundo gera **várias campanhas**. | M | RN-09 | MA |
| RF-57 | O Administrador baixa e importa a **instância inteira**. | M | RN-51 | RA |

### 2.5 Parte B: Campanhas e permissões
| ID | Requisito | Pri. | RN | Personas |
|---|---|---|---|---|
| RF-60 | Gerir campanhas e seus participantes (jogadores, espectadores). | M | RN-13 | MA |
| RF-61 | **Visão parcial**: o jogador só vê o que o Mestre liberou, também em busca, vínculos, API e eventos de tempo real. | M | RN-14, RN-53 | CA |
| RF-62 | O Mestre concede por jogador e por conteúdo as permissões de **ver** e opcionalmente **alterar**. | M | RN-15 | MA, CA |
| RF-69 | **Pré-visualização "ver como jogador"**: o Mestre confere o que cada jogador enxerga antes de liberar. | M | RN-14, RN-15 | MA |
| RF-63 | O **Texto do mestre** nunca é exposto a quem não é Mestre (nem em histórico, busca, exportação a jogadores ou presença). | M | RN-30, RN-54 | MA |
| RF-64 | Alterações de jogadores respeitam as permissões e ficam no histórico. | M | RN-43 | CA |
| RF-65 | O Espectador tem acesso somente leitura ao que está ao vivo. | M | RN-16, RN-87 | DL |
| RF-66 | **Trazer mudanças do mundo para a campanha, entidade por entidade**, com diferenças visíveis e confirmação, sem recarregar a campanha. | S | RN-56, RN-78 | MA |
| RF-67 | As alterações da campanha **não voltam** ao mundo. | M | RN-55 | MA |
| RF-68 | **Reconexão**: mescla automática se a queda durar até 10 min (configurável 5 a 10). Acima disso, revisão manual. O servidor revalida permissões ao reconectar. | M | RN-74 a RN-76 | CA |

### 2.6 Plugins
| ID | Requisito | Pri. | RN | Personas |
|---|---|---|---|---|
| RF-70 | Instalar plugins copiando para a **pasta de plugins**. | M | RN-57 | RA, MA |
| RF-71 | O Mestre **ativa ou desativa** plugins por campanha. O **Administrador autoriza** os plugins para uso e pode bloqueá-los. | M | RN-58 | MA, RA |
| RF-72 | Plugins podem adicionar **tipos de entidade, fichas, regras de dados e elementos de interface**. | M | RN-21 | BR |
| RF-73 | Ao desativar/remover um plugin, os dados ficam **preservados e ocultos**, visíveis só ao Administrador. O Mestre é avisado antes. | M | RN-59 | MA, RA |
| RF-74 | Plugins não acessam o Texto do mestre nem dados fora do declarado e autorizado. | M | RN-44 | RA |
| RF-75 | **Modo desenvolvedor** (logs, recarga a quente, validação). | S/C | RN-88 | BR |

### 2.7 Atualizações e administração
| ID | Requisito | Pri. | RN | Personas |
|---|---|---|---|---|
| RF-80 | Atualização **manual guiada** (baixar da página de releases, verificar checksum e assinatura, instalar por cima), com backup automático antes de migrar, recusa de iniciar em falha de migração ou banco de esquema mais novo, e **reversão automática** em falha. | M | RN-61, RN-68, RN-112 | RA |
| RF-81 | Verificação de versões **opt-in** (no máximo 1 por dia), com aviso e changelog. Fonte: GitHub Releases, URL configurável. **Pós-MVP.** | C | RN-60, RN-62, RN-63 | RA |
| RF-82 | Botão **"Desejo Atualizar"**: nunca aplica sozinho. Alerta ou bloqueia se há sessão de jogo ativa. **Pós-MVP.** | C | RN-64, RN-68 | RA |
| RF-83 | Verificação automática de **checksum e assinatura** (chave pública embutida) na atualização dentro do aplicativo, snapshot antes, migração versionada, reversão em falha. **Pós-MVP.** | C | RN-66 a RN-68 | RA |
| RF-84 | Canais estável (padrão) e pré-lançamento. | C | RN-65 | RA |
| RF-85 | Parâmetros do sistema configuráveis pelo Administrador (janela offline, prazo de sessão, verificação de versões). | M | RN-74, RN-81 | RA |

### 2.8 Parte C: Mesa (MVP parcial)
| ID | Requisito | Pri. | RN | Personas |
|---|---|---|---|---|
| RF-90 | O Mestre "puxa" conteúdo da campanha para uma **sessão agendada**. | M | RN-18 | MA |
| RF-91 | **Chat** de texto em tempo real com dois canais: **jogadores** e **espectadores**. | M | RN-19, RN-87 | CA, LU |
| RF-92 | Espectador lê os dois canais e escreve só no dos espectadores. Jogador lê e escreve só no dos jogadores. | M | RN-87 | CA, LU |
| RF-93 | O Mestre pode **limitar o chat dos espectadores** e **desligar por sessão** a leitura do canal dos jogadores. | S | RN-90, RN-96 | MA |
| RF-94 | **Rolagem de dados** (regras vindas de plugin), com **rolagens secretas do Mestre**. | M | RN-19, RN-21 | CA, MA |
| RF-95 | **Mapa de combate** com **tokens**, em tempo real, com o servidor como autoridade. O Mestre pode **ocultar tokens** dos jogadores. | M | RN-19, RN-52, RN-73 | MA, CA |
| RF-96 | **Fichas** de personagens e NPCs (estrutura dada por plugin). | M | RN-19, RN-21 | MA, CA |
| RF-98 | **Handouts** de imagem. | M | RN-19 | MA, CA |
| RF-99 | **Neblina de guerra** e áreas ocultas no mapa. | S | RN-19 | MA |
| RF-100 | Tela de **"Licenças e atribuições"** (núcleo, dependências e plugins ativos), acessível, com os textos de atribuição exigidos. | M | RN-118, RN-119 | todas |
| RF-102 | **Compressão e conversão de imagens no cliente** antes do envio (por exemplo, PNG para WebP), com revalidação e reotimização no servidor. **A avaliar.** | C | RN-121 | MA |
| RF-101 | O **validador de plugins** exige no manifesto licença(s), atribuição e indicação de alterações. | M | RN-118 | BR |
| RF-97 | Alternativa textual e operação por teclado no mapa, na medida do viável. | S | RN-46 | HE |

## 3. Requisitos não funcionais

| ID | Categoria | Requisito | Pri. | RN | Verificação |
|---|---|---|---|---|---|
| RNF-01 | **Acessibilidade** | Conformidade com **WCAG 2.2 AA** em todas as telas, incluindo Wizard e (na medida do viável) mapa. | M | RN-46 | Auditoria e testes com **Helena** (leitor de tela, teclado, zoom 300%) e **Dona Lúcia** |
| RNF-02 | **Usabilidade** | As **10 heurísticas de Nielsen** guiam a interface. O Wizard é concluído sem ajuda externa pelo **Joãozinho**. | M | RN-46, RN-89 | Teste de usabilidade com participantes leigos |
| RNF-03 | **Segurança** | Filtragem de permissões **no servidor**, inclusive no canal de tempo real. | M | RN-14, RN-30, RN-53 | Testes de autorização por papel; nenhuma rota ou evento devolve Texto do mestre a não-mestres |
| RNF-04 | **Segurança** | Senhas e códigos de recuperação **somente em hash** (algoritmo moderno de derivação de chave). Códigos nunca recuperáveis. | M | RN-36 | Revisão de código e teste |
| RNF-05 | **Segurança** | Proteção contra tentativas repetidas (atraso progressivo). Sessões seguras (cookies protegidos, proteção contra CSRF e XSS). | M | RN-84 | Testes de segurança |
| RNF-06 | **Segurança** | Isolamento de plugins (sandbox) e permissões declaradas. | M | RN-22, RN-44 | ADR e testes |
| RNF-07 | **Segurança** | Atualização com assinatura verificada e chave embutida. | S | RN-66, RN-67 | Testes de cadeia de entrega |
| RNF-08 | **Privacidade/LGPD** | Coleta mínima de dados pessoais. Sem telemetria. Consulta de versões opt-in. No MVP, apenas o necessário: o usuário **exporta os próprios dados** e a conta pode ser excluída com **anonimização** do conteúdo associado (RF-24). O sistema orienta o uso de **apelido**, e não do nome real (RF-25). | M | RN-25, RN-69 | Mapeamento de dados e revisão |
| RNF-09 | **Desempenho** | Foco na Parte C: baixa latência para chat, dados e movimento de tokens. Metas numéricas definidas em ADR. | M | RN-20 | Testes de carga e latência |
| RNF-10 | **Desempenho** | Editor responsivo em mundos grandes. Metas a definir. | S | RN-05 | Testes com mundos de grande volume |
| RNF-11 | **Confiabilidade** | Sem perda de conteúdo em queda de energia ou de rede (cache local, snapshots, migração segura). | M | RN-05, RN-40, RN-68 | Testes de falha |
| RNF-12 | **Integridade** | Migrações de banco versionadas e reversíveis. Formato de backup versionado. | M | RN-50, RN-68 | Testes de migração entre versões |
| RNF-13 | **Portabilidade** | Servidor roda em **Windows e Linux**. Cliente web em navegadores atuais. Arquitetura considera mobile e desktop. | M / S | RN-24 | Matriz de compatibilidade |
| RNF-14 | **Instalabilidade** | Instalação e primeira execução em poucos minutos por usuário leigo, com poucas dependências. | M | RN-45 | Teste com Joãozinho |
| RNF-15 | **Internacionalização** | **PT-BR e EN** desde o início, com infraestrutura para novos idiomas. | M | seção 1 do doc. 01 | Revisão de strings e testes |
| RNF-16 | **Manutenibilidade** | Código aberto sob **GPL ≥ 3**, documentado, testado e preparado para contribuições. | M | RN-26 e doc. 01 | CI e guias de contribuição |
| RNF-17 | **Extensibilidade** | API de plugins versionada e estável, com documentação e exemplos. | M | RN-21, RN-88 | Plugin de exemplo |
| RNF-18 | **Observabilidade** | Logs úteis ao Administrador, sem dados sensíveis. | S | RN-47 | Revisão |
| RNF-19 | **Escalabilidade** | Atender grupos pequenos a médios (referência: dezenas de usuários por instância). Números a definir. | S | doc. 01 | Teste de carga |
| RNF-20 | **Disponibilidade offline** | Funciona sem internet, em rede local ou no próprio computador. | M | RN-23, RN-69 | Teste sem rede externa |

### 3.1 Qualidade de engenharia: testes automatizados e CI

| ID | Categoria | Requisito | Pri. | Verificação |
|---|---|---|---|---|
| RNF-21 | **Testes automatizados** | O desenvolvimento adota testes automatizados em camadas: **unitários**, de **integração** (API, banco, permissões) e **ponta a ponta** (fluxos críticos no navegador). Todo requisito Must tem teste associado. | M | Suíte executável localmente com um comando |
| RNF-22 | **Integração contínua** | O repositório no GitHub executa, em **cada commit e pull request**, build e a suíte de testes (GitHub Actions). O merge na ramificação principal exige **CI verde**. | M | Workflow versionado no repositório e proteção de ramificação |
| RNF-23 | **Testes de segurança de permissões** | Testes automatizados garantem que cada papel só acessa o que pode: **Texto do mestre** nunca chega a não-mestres (API, busca, vínculos, histórico, tempo real), jogador não lê o canal do espectador, etc. Falha bloqueia o merge. | M | Testes de autorização por papel, incluindo o canal de tempo real |
| RNF-24 | **Testes de acessibilidade** | Verificação automatizada de acessibilidade (ex.: regras WCAG) nas telas principais dentro do CI, complementada por revisão manual com Helena e Dona Lúcia. | M | Ferramenta de a11y no CI e checklist manual |
| RNF-25 | **Testes de migração e backup** | Testes automatizados de migração de banco entre versões e de exportação/importação do `.zip`, incluindo snapshots antes e depois. | M | Suíte com dados de versões anteriores |
| RNF-26 | **Testes de desempenho** | Testes de carga e latência para a Parte C, rodando periodicamente (não necessariamente em cada commit). | S | Teste de carga agendado |
| RNF-27 | **Qualidade do código** | Análise estática (lint, formatação, verificação de dependências, de vulnerabilidades e de **licenças compatíveis com a GPL**) no CI. Cobertura mínima de testes definida em ADR. | M | Passos no workflow |
| RNF-29 | **Fluxo de trabalho** | A ramificação principal é **protegida**: todo trabalho entra por **pull request**, com **CI verde** obrigatório, mesmo com um único desenvolvedor. Histórico limpo e commits descritivos. | M | Regras de proteção no GitHub |
| RNF-28 | **Entrega** | O mesmo CI gera, assina e publica as **releases** (binários Windows/Linux) quando uma versão é marcada. | S | Workflow de release (RN-70) |

## 4. Metas a definir em ADR

Decisão: as metas numéricas ficam para os **ADRs**. Lista do que precisa de valor:

1. Latência alvo de chat, rolagem e movimento de token e usuários simultâneos por mesa.
2. Escala de referência (usuários, mundos, entidades, tamanho de imagens).
3. Navegadores suportados.
4. Atraso progressivo de login (inicial, crescimento, teto).
5. Cache local (tamanho e limpeza).
6. Retenção de histórico e snapshots.
7. **Cobertura mínima de testes** e quais fluxos são "críticos" para os testes ponta a ponta.

## 5. Matriz de rastreio resumida (RN → requisitos)

| RN | Requisitos |
|---|---|
| RN-01 a RN-03, RN-47 | RF-10, RF-11, RF-13 |
| RN-04 a RN-09, RN-29, RN-32 | RF-30 a RF-38 |
| RN-10 a RN-12, RN-38 a RN-40, RN-50, RN-51 | RF-50 a RF-57 |
| RN-14, RN-15, RN-30, RN-53, RN-54 | RF-61 a RF-64, RNF-03 |
| RN-17, RN-52, RN-71 a RN-77 | RF-41, RF-42, RF-68, RF-95 |
| RN-21, RN-44, RN-57 a RN-59, RN-88 | RF-43, RF-70 a RF-75, RNF-06, RNF-17 |
| RN-33 a RN-37, RN-48, RN-49, RN-80 a RN-86 | RF-12 a RF-21, RNF-04, RNF-05 |
| RN-45, RN-89, RN-93 a RN-97 | RF-01 a RF-08, RNF-14 |
| RN-60 a RN-70 | RF-80 a RF-84, RNF-07 |
| RN-16, RN-87, RN-90, RN-96 | RF-65, RF-91 a RF-93 |
| RN-46 | RNF-01, RNF-02, RNF-24, RF-97 |
| RN-25, RN-69 | RNF-08 |
| RN-70 | RF-83, RNF-28 |
| Qualidade de engenharia | RNF-21 a RNF-29 |

## 6. Decisões da validação dos requisitos

| # | Tema | Decisão |
|---|---|---|
| 1 | Edição colaborativa | Sobe para **Must** (RF-41), junto com o tratamento de conflitos (RF-42) e a reconexão (RF-68). *(interpretei "eles" como a edição colaborativa e seus requisitos)* |
| 2 | Metas numéricas | Ficam para os **ADRs** (seção 4). |
| 3 | LGPD | Só o **necessário agora**: exportar os próprios dados e excluir a conta (RNF-08). |
| 4 | Parte C | **Dentro do MVP**, de forma parcial: mapa de combate (com tokens), chat, rolagem de dados e fichas. Handouts também entram no MVP (RF-98). |
| 5 | Testes | **Testes automatizados** no desenvolvimento e **CI no GitHub** em cada commit e PR, com merge bloqueado se falhar (RNF-21 a RNF-29). |

### Impactos
- **Escopo do MVP maior:** a Parte C parcial exige tempo real de baixa latência, mapa e plugins de ficha já no MVP. Isso aumenta o risco de prazo e pesa na escolha de stack e no desenho do núcleo de tempo real.
- **Ordem de desenvolvimento:** continua A → B → C. O MVP só é entregue quando as três partes têm sua versão mínima.
- **Plugins:** como as fichas e a rolagem vêm de plugin, o **sistema de plugins** (RF-70 a RF-74) precisa existir antes ou junto da Parte C, e é preciso ao menos **um plugin de referência** (ex.: um sistema aberto) para validar.
- **Testes:** o tempo real e as permissões exigem testes de integração específicos, e o CI deve rodar com navegador real para os testes ponta a ponta.

## 6.1 Respostas e pontos em aberto

### Respostas
1. **Plugin de referência:** será o **SRD d20**, sob a OGL (item 5).
2. **Edição colaborativa:** confirmada como Must (RF-41, RF-42, RF-68).
3. **Handouts:** entram no MVP junto com as fichas (RF-98 sobe para Must).
4. **Fluxo no GitHub:** ramificação principal protegida, pull requests e CI obrigatório (RNF-29).
5. **Sistema do plugin de referência:** o **SRD d20** (sob OGL).
6. **Compatibilidade de licenças (OGL e GPL):** tratada à parte, em um **ADR**, com verificação jurídica básica. O plugin de referência é distribuído à parte do núcleo até a decisão.

### Em aberto
Nenhum nesta rodada. Pendências registradas para os ADRs: licenciamento do plugin de referência e metas numéricas (seção 4).

## 7. Próximos passos

1. Validar este documento.
2. **Casos de uso** das Partes A, B e C parcial (`07-casos-de-uso.md`).
3. **Atributos de qualidade** e **ADRs** (stack, banco, tempo real, plugins, atualizador, acesso à internet).
