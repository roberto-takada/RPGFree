# RPGFree — Requisitos Não Funcionais

> **Versão consolidada 1.0** (2026-11-29). Atributos de qualidade verificáveis. A coluna **RN** aponta a [regra de negócio](regras-de-negocio.md) de origem. Os **valores numéricos** (latências, escala, retenção, limites de taxa, cobertura) estão no [ADR-008](../adr/ADR-008-metas-numericas.md) e são revistos nos marcos definidos lá.
>
> **Prioridade:** M Must, S Should, C Could.

## 1. Atributos de qualidade
| ID | Categoria | Requisito | Pri. | RN | Verificação |
|---|---|---|---|---|---|
| RNF-01 | **Acessibilidade** | Conformidade com **WCAG 2.2 AA** em todas as telas, incluindo Wizard e (na medida do viável) mapa. | M | RN-46 | Auditoria e testes com **Helena** (leitor de tela, teclado, zoom 300%) e **Dona Lúcia** |
| RNF-02 | **Usabilidade** | As **10 heurísticas de Nielsen** guiam a interface. O Wizard é concluído sem ajuda externa pelo **Joãozinho**. | M | RN-46, RN-89 | Teste de usabilidade com participantes leigos |
| RNF-03 | **Segurança** | Filtragem de permissões **no servidor**, inclusive no canal de tempo real. | M | RN-14, RN-30, RN-53 | Testes de autorização por papel; nenhuma rota ou evento devolve Texto do mestre a não-mestres |
| RNF-04 | **Segurança** | Senhas e códigos de recuperação **somente em hash** (algoritmo moderno de derivação de chave). Códigos nunca recuperáveis. | M | RN-36 | Revisão de código e teste |
| RNF-05 | **Segurança** | Proteção contra tentativas repetidas (atraso progressivo). Sessões seguras (cookies protegidos, proteção contra CSRF e XSS). | M | RN-84 | Testes de segurança |
| RNF-06 | **Segurança** | Isolamento de plugins (sandbox) e permissões declaradas. | M | RN-22, RN-44 | ADR e testes |
| RNF-07 | **Segurança** | Releases com **checksum e assinatura** publicados (MVP). Verificação automática com chave embutida na atualização dentro do aplicativo (pós-MVP). | M / C | RN-66, RN-67 | Testes de cadeia de entrega |
| RNF-08 | **Privacidade/LGPD** | Coleta mínima de dados pessoais. Sem telemetria. Consulta de versões opt-in. No MVP, apenas o necessário: o usuário **exporta os próprios dados** e a conta pode ser excluída com **anonimização** do conteúdo associado (RF-24). O sistema orienta o uso de **apelido**, e não do nome real (RF-25). | M | RN-25, RN-69 | Mapeamento de dados e revisão |
| RNF-09 | **Desempenho** | Foco na Parte C: baixa latência para chat, dados e movimento de tokens. **Metas no ADR-008** (seção 4.1): por exemplo, chat com p95 de 120 ms (alvo) e 250 ms (mínimo) em rede local. | M | RN-20 | Testes de carga e latência |
| RNF-10 | **Desempenho** | Editor responsivo em mundos grandes. **Metas no ADR-008** (seção 4.2): abrir entidade em até 500 ms, busca em 5.000 entidades em até 300 ms. | S | RN-05 | Testes com mundos de grande volume |
| RNF-11 | **Confiabilidade** | Sem perda de conteúdo em queda de energia ou de rede (cache local, snapshots, migração segura). | M | RN-05, RN-40, RN-68 | Testes de falha |
| RNF-12 | **Integridade** | Migrações de banco versionadas e reversíveis. Formato de backup versionado. | M | RN-50, RN-68 | Testes de migração entre versões |
| RNF-13 | **Portabilidade** | Servidor roda em **Windows x64 e Linux x64** no MVP (Linux ARM64 e macOS depois, ADR-008). Cliente web nas duas últimas versões de Chrome, Edge, Firefox e Safari. Arquitetura considera mobile e desktop. | M / S | RN-24 | Matriz de compatibilidade |
| RNF-14 | **Instalabilidade** | Instalação e primeira execução em poucos minutos por usuário leigo, com poucas dependências. | M | RN-45 | Teste com Joãozinho |
| RNF-15 | **Internacionalização** | **PT-BR e EN** desde o início, com infraestrutura para novos idiomas. | M | RN-124 | Revisão de strings e testes |
| RNF-16 | **Manutenibilidade** | Código aberto sob **GPL ≥ 3**, documentado, testado e preparado para contribuições. | M | RN-26, RN-125 | CI e guias de contribuição |
| RNF-17 | **Extensibilidade** | API de plugins versionada e estável, com documentação e exemplos. | M | RN-21, RN-88 | Plugin de exemplo |
| RNF-18 | **Observabilidade** | Logs úteis ao Administrador, sem dados sensíveis. | S | RN-47 | Revisão |
| RNF-19 | **Escalabilidade** | Atender grupos pequenos a médios. **Perfil de referência no ADR-008:** 30 usuários, 3 sessões simultâneas, 20 conexões por sessão. | S | RN-20 | Teste de carga |
| RNF-20 | **Disponibilidade offline** | Funciona sem internet, em rede local ou no próprio computador. | M | RN-23, RN-69 | Teste sem rede externa |
| RNF-30 | **Desempenho de rede** | Imagens servidas por **HTTP com cache**, nunca pelo canal de tempo real, otimizadas no servidor (WebP) e **pré-carregadas** ao puxar o conteúdo da sessão. Tráfego médio por cliente de até **50 kbit/s** sem imagens. | M | RN-121, RN-123 | Teste de carga com orçamento de rede (ADR-008, seção 4.4) |
| RNF-31 | **Compatibilidade** | Duas últimas versões principais de Chrome, Edge, Firefox e Safari, e de Safari (iOS) e Chrome (Android). Telas a partir de 320 px. Mapa de combate com foco em tablet e computador. | M | RN-24 | Testes em navegadores e dispositivos de referência |
| RNF-32 | **Interface por tokens e localização** | Estilo, cores e navegação definidos por **tokens semânticos**. As telas não têm cor, fonte nem texto fixos, e todo texto vem da localização PT-BR e EN. | M | RN-124, RN-126 | Regra de lint e testes no CI (ADR-011) |
| RNF-33 | **Contraste dos temas** | Texto com **4,5:1** e componentes, foco e bordas de controle com **3:1**, nos temas dos conceitos e nas cores do usuário. | M | RN-46, RN-126 | Teste automatizado dos pares de tokens no CI |
| RNF-34 | **Classes de tela** | Celular (320 a 767 px): consulta, ficha e chat. Tablet (768 a 1199 px). Computador (1200 px ou mais, referência 1920 x 1080), sem esticar o texto de leitura. | M | RN-24, RN-46 | Testes de reflow e visuais nas três classes (ADR-008) |
| RNF-35 | **Fontes e ícones livres** | Licença livre, **hospedados no aplicativo** (sem CDN), reduzidos aos caracteres usados e listados em "Licenças e atribuições". | M | RN-26, RN-69, RN-119 | Análise de licenças no CI |

## 2. Qualidade de engenharia: testes automatizados e CI

| ID | Categoria | Requisito | Pri. | Verificação |
|---|---|---|---|---|
| RNF-21 | **Testes automatizados** | O desenvolvimento adota testes automatizados em camadas: **unitários**, de **integração** (API, banco, permissões) e **ponta a ponta** (fluxos críticos no navegador). Todo requisito Must tem teste associado. | M | Suíte executável localmente com um comando |
| RNF-22 | **Integração contínua** | O repositório no GitHub executa, em **cada commit e pull request**, build e a suíte de testes (GitHub Actions). O merge na ramificação principal exige **CI verde**. | M | Workflow versionado no repositório e proteção de ramificação |
| RNF-23 | **Testes de segurança de permissões** | Testes automatizados garantem que cada papel só acessa o que pode: **Texto do mestre** nunca chega a não-mestres (API, busca, vínculos, histórico, tempo real), jogador não lê o canal do espectador, etc. Falha bloqueia o merge. | M | Testes de autorização por papel, incluindo o canal de tempo real |
| RNF-24 | **Testes de acessibilidade** | Verificação automatizada de acessibilidade (ex.: regras WCAG) nas telas principais dentro do CI, complementada por revisão manual com Helena e Dona Lúcia. | M | Ferramenta de a11y no CI e checklist manual |
| RNF-25 | **Testes de migração e backup** | Testes automatizados de migração de banco entre versões e de exportação/importação do `.zip`, incluindo snapshots antes e depois. | M | Suíte com dados de versões anteriores |
| RNF-26 | **Testes de desempenho** | Testes de carga e latência para a Parte C, rodando periodicamente (não necessariamente em cada commit). | S | Teste de carga agendado |
| RNF-27 | **Qualidade do código** | Análise estática (lint, formatação, verificação de dependências, de vulnerabilidades e de **licenças compatíveis com a GPL**) no CI. **Cobertura mínima** de 70% geral e 90% nos módulos críticos (ADR-008, seção 7.1). | M | Passos no workflow |
| RNF-28 | **Entrega** | O mesmo CI gera, assina e publica as **releases** (binários Windows/Linux) quando uma versão é marcada. | M | Workflow de release (RN-70) |
| RNF-29 | **Fluxo de trabalho** | A ramificação principal é **protegida**: todo trabalho entra por **pull request**, com **CI verde** obrigatório, mesmo com um único desenvolvedor. Histórico limpo e commits descritivos. | M | Regras de proteção no GitHub |

## 3. Metas numéricas

As metas numéricas foram definidas no [ADR-008](../adr/ADR-008-metas-numericas.md), com três níveis (**mínimo**, **alvo**, **ambicioso**) e perfis de referência de servidor, cliente e escala. O **mínimo** é critério de bloqueio de release. Resumo dos temas cobertos lá:

| Tema | Onde |
|---|---|
| Latência de chat, rolagens, tokens, edição e presença | ADR-008, seção 4.1 |
| Interface e consultas | ADR-008, seção 4.2 |
| Recursos do servidor e tamanho do instalador | ADR-008, seção 4.3 |
| Orçamento de rede e imagens | ADR-008, seção 4.4 |
| Limites de tamanho e de taxa | ADR-008, seções 4.5 e 6.3 |
| Compactação e persistência do CRDT | ADR-008, seção 4.6 |
| Retenção de versões, snapshots, backups e logs | ADR-008, seção 5 |
| Segurança (senha, atraso de login, sessões) | ADR-008, seção 6 |
| Testes, cobertura e carga | ADR-008, seção 7 |
