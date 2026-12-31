# RPGFree — Engenharia de Requisitos

> **Versão consolidada 1.0** (2026-11-29). Ponto de entrada da engenharia de requisitos: escopo, priorização e como os documentos se relacionam.

## Documentos

| Documento | Conteúdo |
|---|---|
| [Regras de negócio](regras-de-negocio.md) | Catálogo único das **130 regras** (RN-01 a RN-130), na versão vigente |
| [Requisitos funcionais](requisitos-funcionais.md) | O que o sistema faz (RF), com prioridade, regras de origem e personas |
| [Requisitos não funcionais](requisitos-nao-funcionais.md) | Atributos de qualidade verificáveis (RNF) e testes automatizados |
| [Rastreabilidade](rastreabilidade.md) | RN → requisitos, casos de uso → requisitos, ADRs → o que afetam |

Documentos relacionados: [Personas](personas.md), [Casos de uso](casos-de-uso.md), [Modelo de domínio](../03-modelo-de-dominio.md), [ADRs](../adr/README.md), [Glossário](../glossario.md).

## Cadeia de derivação

```mermaid
flowchart LR
  P[Personas] --> RN[Regras de negócio]
  V[Visão e decisões] --> RN
  RN --> RF[Requisitos funcionais]
  RN --> RNF[Requisitos não funcionais]
  RF --> UC[Casos de uso]
  UC --> T[Testes de aceite]
  RNF --> T
  RN --> ADR[ADRs]
  ADR --> RNF
```

Regra de ouro: **nenhum requisito sem regra de origem, e nenhuma regra sem requisito** (ou sem justificativa de estar fora do escopo). A tabela de [rastreabilidade](rastreabilidade.md) mostra as exceções conhecidas.

## Escopo e premissas

- **Plataforma:** web + servidor é o único Must. Mobile e desktop são Should, e a arquitetura os considera (RN-24).
- **Hospedagem:** self-hosted com dados locais por padrão (RN-23). Executável para Windows x64 e pacote ou `.sh` para Linux x64 (RN-45).
- **Idiomas:** PT-BR e EN desde o início (RN-124).
- **Licença e conteúdo:** GPL ≥ 3 (RN-125). Conteúdo próprio ou de licença aberta compatível (RN-26).
- **Dentro do MVP:** Partes **A** (Criador de Mundos) e **B** (Gestor de Campanhas) completas e a **Parte C parcial**: mapa de combate com tokens, chat, rolagem de dados, fichas de personagens e NPCs e handouts de imagem. O desenvolvimento segue a ordem A → B → C, e o MVP só é entregue com a Parte C parcial funcionando.
- **Fora do MVP:** importação de outras ferramentas (RN-91), jogador sem conta (RN-92), acesso à internet configurado pelo Wizard (RN-94), atualização dentro do aplicativo (RN-62 a RN-65), túnel de terceiros e rede em malha (RN-114), comunidade e marketplace (RN-27), IA (RN-28), grade hexagonal e mosaicos de imagem (ADR-010), Linux ARM64 e macOS (ADR-008).
- **Qualidade de engenharia:** testes automatizados desde o início e execução obrigatória no GitHub a cada commit e pull request (RNF-21 a RNF-29).

## Priorização (MoSCoW)

| Prioridade | Itens |
|---|---|
| **Must** | Web + servidor · login e papéis · Parte A · Parte B com visão parcial · **Parte C parcial** · **edição colaborativa em tempo real** · self-hosted com dados locais · Setup Wizard · plugins declarativos e plugin de referência · backup, importação e snapshots · histórico de versões · PT-BR e EN · LGPD mínima e WCAG 2.2 AA · GPL · testes automatizados e CI · atualização manual guiada · modo local, guia de portas e de VPS com HTTPS |
| **Should** | Ajuda contextual · sincronização mundo → campanha por entidade · backup automático da instância · neblina de guerra e áreas ocultas · modo desenvolvedor · testes de carga periódicos |
| **Could** | Perfil criador de conteúdo · comunidade e marketplace · doações · IA generativa · novos idiomas · convites e conta de convidado · Wizard configurando acesso à internet · atualização dentro do aplicativo e canais de pré-lançamento · compressão de imagens no cliente · grade hexagonal |
| **Won't (por ora)** | Conteúdo proprietário de terceiros · importação de outras ferramentas |

## Legenda

| Item | Significado |
|---|---|
| **Pri.** | M Must, S Should, C Could |
| **Personas** | MA Marina (Mestre), CA Caio (Jogador), RA Rafael (Administrador), LU Dona Lúcia (Espectador), BR Bruno (Dev de plugin), HE Helena (acessibilidade), JO Joãozinho (guia passo a passo) |
| **Partes** | **A** Criador de Mundos, **B** Gestor de Campanhas, **C** Mesa |

## Controle de mudanças

1. Toda alteração começa na **regra de negócio** (nova RN com o próximo número, ou revisão da existente com registro em "Regras revisadas").
2. Em seguida, ajuste os **requisitos** e a **rastreabilidade**.
3. Decisões **de arquitetura** vão para um **ADR** (novo, ou adendo ao existente).
4. **Números de RN, RF, RNF e UC nunca são reaproveitados.** Os RF seguem faixas por tema (00 a 09 instalação, 10 a 29 contas, 30 a 49 Parte A, 50 a 59 backup, 60 a 69 Parte B, 70 a 79 plugins, 80 a 89 atualização e administração, 90 a 99 mesa, 100 em diante acréscimos), então **lacunas na numeração são intencionais**.
5. Pull requests que alteram regras ou requisitos devem **citar os IDs** afetados.

## Registro de alterações

Entradas mais recentes no topo. Formato: `descrição, DD/MM/AAAA, HH:MM, dev`. Regras em [CLAUDE.md](../../CLAUDE.md).

- Adicionado o ADR-012 à rastreabilidade, 31/12/2026, 13:55, roberto-takada
- Adicionados RF-115 a RF-121 (tema, navegação por papel, "Sair da mesa", marca do Texto do mestre, painel do Mestre, aparência e landing page), 27/12/2026, 22:51, roberto-takada
- Adicionados RNF-32 a RNF-35 (tokens e localização, contraste dos temas, classes de tela, fontes e ícones livres), 27/12/2026, 22:51, roberto-takada
- Adicionado UC-37 (painel da campanha do Mestre) e ligado à rastreabilidade, 27/12/2026, 22:51, roberto-takada
- Adicionadas RN-126 a RN-130 (aparência personalizável, tema do navegador, navegação por papel, landing page, marca do Texto do mestre), 27/12/2026, 22:51, roberto-takada
- Criado o registro de alterações dos requisitos. Regras de atualização definidas no CLAUDE.md, 29/11/2026, 11:02, roberto-takada
