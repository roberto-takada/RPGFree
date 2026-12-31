# RPGFree — Riscos e Pendências

> **Versão consolidada 1.0** (2026-11-29). Registro único dos **riscos** do projeto e das **pendências** (spikes, documentos, consultas e decisões adiadas). Os detalhes e as mitigações completas estão nos [ADRs](../adr/README.md). Este documento é o **painel**: revise-o a cada marco.

## 1. Riscos

**Severidade:** **Alta** (pode inviabilizar ou atrasar o MVP, ou causar dano a usuários), **Média**, **Baixa**. **Situação:** **Aberto**, **Mitigado** (há medida definida) ou **Aceito** (risco residual assumido).

### 1.1 Projeto e escopo

| ID | Risco | Sev. | Situação | Mitigação resumida |
|---|---|:-:|---|---|
| R-G1 | **MVP grande**: A, B e a Parte C parcial (tempo real, mapa, fichas) com **um** desenvolvedor. | Alta | Aberto | Ordem A → B → C, marcos pequenos, metas com revisão, PoC cedo, corte de escopo por MoSCoW. |
| R-G2 | **Dependência de uma só pessoa** (bus factor) até abrir a contribuição. | Média | Aberto | Documentação como código, ADRs, testes automatizados, DCO e guia de contribuição. |
| R-G3 | **Metas numéricas sem medição prévia.** | Média | Mitigado | Hipóteses revisadas nos marcos do ADR-008 (R-M1). |

### 1.2 Arquitetura e tecnologia

| ID | Risco | Sev. | Situação | Mitigação resumida | Detalhe |
|---|---|:-:|---|---|---|
| R-A1 | **CRDT em .NET** (YDotNet) menos maduro que Yjs em JavaScript. | Alta | Mitigado | PoC cedo, gatilhos objetivos e **plano B híbrido**. | ADR-001 |
| R-A2 | Duas linguagens (C# e TypeScript) duplicam modelos. | Média | Aberto | Contratos tipados gerados (OpenAPI). | ADR-001 |
| R-F1 | Editor colaborativo (TipTap + Yjs) em **Angular** com menos exemplos. | Média | Mitigado | Usar os núcleos independentes de framework e validar na PoC. Gatilho de reavaliação. | ADR-009 |
| R-D1 | **Contenção de escrita** do SQLite com muitas atualizações CRDT. | Média | Mitigado | Escrita em lote, estado ao vivo em memória, compactação, teste de carga. | ADR-002 |
| R-T1 | **Provedor próprio do Yjs** sobre SignalR exige manutenção. | Média | Mitigado | Só o necessário de `y-protocols`, testes de convergência. Plano B: dois canais. | ADR-003 |
| R-T2 | **Vazamento por evento** de tempo real que esquece o filtro de papel. | Alta | Mitigado | Filtro centralizado por destinatário e teste obrigatório por tipo de evento (RNF-23). | ADR-003 |
| R-P1 | **API de plugins** mal desenhada, difícil de mudar com plugins da comunidade. | Média | Mitigado | Publicar como instável (0.x) até depois da Parte C. | ADR-004 |
| R-MP1 | **Aparelhos sem WebGL** ou com GPU fraca deixam o mapa inutilizável. | Média | Mitigado | Aviso claro, camada acessível, Konva como plano B. Reserva pós-1.0. | ADR-010 |
| R-MP5 | **Vazamento pela neblina de guerra** se for só visual. | Alta | Mitigado | O servidor decide o que enviar (RN-123). | ADR-010 |

### 1.3 Segurança, acesso e privacidade

| ID | Risco | Sev. | Situação | Mitigação resumida | Detalhe |
|---|---|:-:|---|---|---|
| R-01 | Sessões longas e **sem bloqueio de conta** facilitam adivinhação e uso de dispositivo perdido. | Média | Mitigado e aceito | Atraso progressivo, política de senha, sessões encerráveis, limite de 90 dias, dispositivo compartilhado. | Rodada 4, ADR-008 |
| R-05 | **Expor o servidor à internet** por usuário leigo (CGNAT, varreduras, ataques). | Alta | Mitigado | Modo público explícito, linha de base de segurança, HTTPS, painel do Administrador só local, guia com alertas. | ADR-006 |
| R-06 | **Wizard prometendo o que não consegue** (roteadores, provedores). | Média | Mitigado | No MVP o Wizard cobre só o modo local e a rede local. | ADR-006 |
| R-07 | **Espectador lê o canal dos jogadores** e revela planos. | Baixa | Mitigado | O Mestre desliga a leitura por sessão (RN-96). | Personas |
| R-X1 | **Exposição insegura** ao seguir um tutorial. | Alta | Mitigado | Modo público explícito, alertas permanentes, HTTPS tentado, testes de segurança no CI. | ADR-006 |
| R-X4 | **Senha em HTTP na rede local.** | Média | Aceito | Aviso claro e uso em redes confiáveis. | ADR-006 |
| R-U1 | **Comprometimento do pipeline de releases** distribui código malicioso. | Alta | Mitigado | Assinatura com chave fora do GitHub, `SHA256SUMS`, verificação manual no MVP. | ADR-005 |
| R-U3 | **SmartScreen e antivírus** alertam sobre o executável não assinado. | Média | Aceito | Assinatura gratuita para código aberto pós-MVP, se existir. Documentar o aviso. | ADR-005 |
| R-04 | O resgate do Administrador depende de **acesso ao servidor**. | Baixa | Aceito | Comando local documentado. | Rodada 4 |
| R-T3 | A **revogação de permissão** não "desentrega" o que já foi enviado. | Média | Aceito | Aviso ao Mestre ao liberar conteúdo. | ADR-003 |

### 1.4 Conteúdo, licenças e dados

| ID | Risco | Sev. | Situação | Mitigação resumida | Detalhe |
|---|---|:-:|---|---|---|
| R-L1 | **Erro de licenciamento** (mistura de conteúdo CC BY ou OGL com código GPL). | Alta | Mitigado | Repositórios separados, licença por pacote, validador de manifesto, **consulta jurídica**, análise de licenças no CI. | ADR-007 |
| R-L4 | **Uso indevido de marca** (nome, logotipo, "compatível com…"). | Média | Aberto | Nome neutro do plugin, política de marca, revisão. | ADR-007 |
| R-L6 | **Tradução** com cópia de material de terceiros sem licença. | Média | Mitigado | Traduzir do texto oficial, não copiar traduções existentes. | ADR-007 |
| R-02 | "**Último a escrever vence**" sobrescreve trabalho em campos simples. | Baixa | Aceito | Aviso a quem foi sobrescrito e histórico. | Rodada 4 |
| R-03 | **Mesclagem offline** gera resultado semanticamente estranho. | Baixa | Aceito | Janela curta (10 min) e histórico. | Rodada 4 |
| R-M3 | **Envio doméstico (upload)** como gargalo na mesa. | Média | Mitigado | Imagens por HTTP com cache, WebP, pré-carga, versões reduzidas. | ADR-008 |

## 2. Pendências

**Tipos:** **PoC** (prova de conceito com critérios), **Doc** (documento ou texto a escrever), **Jur** (consulta jurídica), **ADR** (decisão futura) e **Dec** (decisão a tomar).

### 2.1 Antes de começar a construir

| ID | Pendência | Tipo | Origem |
|---|---|---|---|
| P-01 | **Roadmap em marcos**: [roadmap](roadmap.md), **validado** em 29/11/2026. | Doc | Engenharia de Software |
| P-02 | **Organização dos repositórios**: [organização dos repositórios](repositorios.md), **validada** (conta pessoal, assinatura adiada). | Doc | ADR-007, RNF-29 |
| P-03 | **PoC de CRDT**: servidor .NET (YDotNet) + TipTap + Yjs em Angular, com permissão por documento, compactação, executável único e latência. | PoC | ADR-001, ADR-003, ADR-009 |
| P-04 | **Confirmar licenças** de YDotNet, `yrs`, SignalR, Angular e TipTap (sem recursos pagos). | Jur | ADR-001, ADR-007 |

### 2.2 Durante o desenvolvimento

| ID | Pendência | Tipo | Origem |
|---|---|---|---|
| P-05 | **Especificar o formato do manifesto**, o **catálogo de componentes de ficha** e a **linguagem de expressões** (API de plugins 0.x), com testes de conformidade C# e TypeScript. | Doc | ADR-004 |
| P-06 | **Plugin de referência SRD 5.1** (repositório próprio) e **plugin genérico original**. **Tradução PT-BR** do SRD, com revisão. | Doc | ADR-007 |
| P-07 | **PoC do mapa** (PixiJS) no início da Parte C, com os sete critérios do ADR-010. Plano B: Konva. | PoC | ADR-010 |
| P-08 | **Pipeline de imagens do servidor** (formatos, reduções, limites por dispositivo) e avaliação da **compressão no cliente** (RN-121). | ADR | ADR-008, ADR-010 |
| P-09 | **Guia de acesso fora da rede local** (portas e VPS, CGNAT, IP dinâmico, HTTPS por ACME). | Doc | ADR-006 |
| P-10 | **Documentação da atualização manual** e da verificação de checksum e assinatura. | Doc | ADR-005 |
| P-11 | **Máquina de referência fixa** para os testes de carga. | Dec | ADR-008 |
| P-12 | **Medições iniciais** das metas na PoC e revisão nos marcos do ADR-008. | PoC | ADR-008 |
| P-31 | **Origem de verdade dos tokens de design**: **resolvida** em 31/12/2026, um arquivo versionado no código ([ADR-011](../adr/ADR-011-estilizacao-do-cliente-web.md)). | Dec | ADR-011, identidade visual |
| P-32 | **Traduzir `Documentation/` para o inglês** (arquivos `.en.md`), de preferência depois que os documentos estabilizarem no M0 e M1. Os arquivos da raiz já têm as duas versões. | Doc | ADR-012 |

### 2.3 Antes do primeiro lançamento público

| ID | Pendência | Tipo | Origem |
|---|---|---|---|
| P-13 | **Consulta jurídica** com a lista de perguntas já preparada pelo dev (licenças, atribuição, marca, DCO ou CLA, LGPD). **Iniciar assim que possível** (em paralelo ao M0) e concluir antes do Beta. | Jur | ADR-007, Roadmap |
| P-14 | **Política de marca** do nome "RPGFree" e do logotipo. | Jur | ADR-007 |
| P-15 | **`SECURITY.md`** com canal de divulgação de vulnerabilidades. | Doc | ADR-006 |
| P-16 | **Política de privacidade da instância** (modelo para o Mestre), com a retenção dos registros de segurança. | Doc | ADR-006, RN-115 |
| P-17 | **Tela e dados de "Licenças e atribuições"**, e texto de atribuição exato do SRD. | Doc | ADR-007 |
| P-28 | **Assinatura dos releases e guarda da chave** (D10 adiada): retomar **antes do Beta**, por causa do RN-66. | Dec | Organização dos repositórios, ADR-005 |

### 2.4 Depois do MVP

| ID | Pendência | Tipo | Origem |
|---|---|---|---|
| P-18 | **Atualização dentro do aplicativo** ("Desejo Atualizar"): mecanismo (Velopack ou atualizador próprio), assinatura Windows gratuita. | ADR | ADR-005 |
| P-19 | **Camada 2 de plugins** (script): JavaScript (inclinação) ou WebAssembly. | ADR | ADR-004 |
| P-20 | **Renderizador de reserva sem WebGL**, a reavaliar depois da 1.0. | ADR | ADR-010 |
| P-21 | **Acesso à internet pelo Wizard**, túnel de terceiros e rede em malha. | ADR | ADR-006 |
| P-22 | **Grade hexagonal**, mosaicos de imagem, régua e linha de visão. | ADR | ADR-010 |
| P-23 | **Linux ARM64 e macOS** e execução como **serviço** do sistema. | Dec | ADR-008, ADR-005 |
| P-24 | **Catálogo ou loja de plugins**, depois de versões estáveis. | ADR | ADR-004 |
| P-25 | **PostgreSQL** como evolução para nuvem em escala e **criptografia em repouso**. | ADR | ADR-002 |
| P-26 | **AOT** do .NET (arranque rápido, restrições de bibliotecas). | ADR | ADR-001 |
| P-27 | **Convites e conta de convidado**, **importação de outras ferramentas** e **IA**. | Dec | RN-33, RN-92, RN-91, RN-28 |
| P-29 | **Fonte para leitura acessível (dislexia)**, entre as livres sugeridas na identidade visual (Atkinson Hyperlegible, Lexend, OpenDyslexic). Could. | Dec | Identidade visual |
| P-30 | **Tokens de design em plugins de interface própria** (camada 3, em iframe): como repassar as variáveis e manter as cores do Mestre fora do alcance do plugin. | ADR | ADR-004, ADR-011 |
