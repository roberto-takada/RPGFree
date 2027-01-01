# RPGFree — Documentação

> **Versão consolidada 1.0** (2026-11-29). Ponto de entrada da documentação do projeto. Tudo em Markdown, versionado junto do código.

## Estrutura

```
Documentation/
├── README.md                      este índice
├── glossario.md                   termos do projeto
├── 01-engenharia-de-software/     visão, arquitetura, roadmap, repositórios, riscos e pendências
├── 02-engenharia-de-requisitos/   regras, requisitos, rastreabilidade, personas, casos de uso
├── 03-modelo-de-dominio.md        entidades, relações, visibilidade, invariantes
├── 04-design/                     briefing, identidade visual, revisão do protótipo e componentes base
├── adr/                           decisões de arquitetura (ADR-001 a ADR-012)
└── modelos/                       rascunhos de arquivos do repositório (temporário, até o fim do M0)
```

## Mapa dos documentos

| Área | Documento | Para que serve |
|---|---|---|
| **Engenharia de Software** | [Visão e arquitetura](01-engenharia-de-software/README.md) | Visão, escopo do MVP, arquitetura, práticas, Definição de Pronto |
| | [Roadmap](01-engenharia-de-software/roadmap.md) | Plano de entrega em marcos (M0 a M9) |
| | [Organização dos repositórios](01-engenharia-de-software/repositorios.md) | Repositórios, pastas, fluxo de trabalho, automação do GitHub |
| | [Riscos e pendências](01-engenharia-de-software/riscos-e-pendencias.md) | Painel de riscos e do que falta fazer |
| **Engenharia de Requisitos** | [Índice](02-engenharia-de-requisitos/README.md) | Escopo, priorização e controle de mudanças |
| | [Regras de negócio](02-engenharia-de-requisitos/regras-de-negocio.md) | Catálogo único das 130 regras (RN) |
| | [Requisitos funcionais](02-engenharia-de-requisitos/requisitos-funcionais.md) | O que o sistema faz (RF) |
| | [Requisitos não funcionais](02-engenharia-de-requisitos/requisitos-nao-funcionais.md) | Qualidade, segurança, desempenho, testes (RNF) |
| | [Rastreabilidade](02-engenharia-de-requisitos/rastreabilidade.md) | RN → requisitos, casos de uso e ADRs |
| | [Personas](02-engenharia-de-requisitos/personas.md) | Quem usa o sistema e por quê |
| | [Casos de uso](02-engenharia-de-requisitos/casos-de-uso.md) | Como cada ator usa o sistema (UC) |
| **Modelo de domínio** | [Modelo de domínio](03-modelo-de-dominio.md) | Entidades, relações, visibilidade e invariantes |
| **Design** | [Briefing visual e telas](04-design/briefing-visual-e-telas.md) | Direções de identidade, telas principais e prompts para o Claude Design |
| | [Identidade visual modular](04-design/identidade-visual-modular.md) | Conceitos 01, 02 e 03 (temas intercambiáveis), tokens, paletas, navegação e mapa de telas |
| | [Revisão do protótipo (M1 e M2)](04-design/revisao-prototipo-m1-m2.md) | Falhas e lacunas das telas de editor, Wizard, login, contas e administração |
| | [Componentes base](04-design/componentes-base.md) | Estados e requisitos de acessibilidade dos componentes |
| **Decisões** | [ADRs](adr/README.md) | Decisões de arquitetura (ADR-001 a ADR-012) |
| **Dependências** | [Dependências e licenças](dependencias.md) | O que o projeto usa, licença e documentação |
| **Revisões** | [Revisão do esqueleto do M0](05-revisoes/revisao-esqueleto-m0.md) | Achados e análise arquivo por arquivo |
| **Apoio** | [Glossário](glossario.md) | Termos usados em todos os documentos |
| | [Modelos para o repositório](modelos/README.md) | **Rascunhos** de CONTRIBUTING, SECURITY, PR, issues, GitHub Actions e configurações |

## Por onde começar

| Se você quer… | Leia |
|---|---|
| Entender o projeto | [Engenharia de Software](01-engenharia-de-software/README.md), seções 1 a 3 |
| Saber o que o sistema faz | [Requisitos funcionais](02-engenharia-de-requisitos/requisitos-funcionais.md) e [Casos de uso](02-engenharia-de-requisitos/casos-de-uso.md) |
| Saber por que algo é assim | [Regras de negócio](02-engenharia-de-requisitos/regras-de-negocio.md) e o [ADR](adr/README.md) correspondente |
| Implementar uma funcionalidade | Regra → requisito → caso de uso → [Modelo de domínio](03-modelo-de-dominio.md) |
| Criar um plugin | [ADR-004](adr/ADR-004-plugins-e-sandbox.md) e [ADR-007](adr/ADR-007-licenciamento-do-plugin-de-referencia.md) |
| Ver o que falta | [Riscos e pendências](01-engenharia-de-software/riscos-e-pendencias.md) |
| Ver a ordem do trabalho | [Roadmap](01-engenharia-de-software/roadmap.md) |

## Convenções

| Sigla | Significado |
|---|---|
| **RN-nn** | Regra de negócio |
| **RF-nn / RNF-nn** | Requisito funcional / não funcional |
| **UC-nn** | Caso de uso |
| **ADR-nnn** | Decisão de arquitetura |
| **R-xx / P-nn** | Risco / pendência |
| **M / S / C** | Must / Should / Could (MoSCoW) |

- **Números nunca são reaproveitados.** Regras novas recebem o próximo número.
- **Cada documento tem um dono de assunto**: regras no catálogo, requisitos nos requisitos, tecnologia nos ADRs. Evite repetir: aponte com link.
- Regras revisadas ficam registradas em [Regras de negócio](02-engenharia-de-requisitos/regras-de-negocio.md#regras-revisadas-ao-longo-do-projeto).

## Como atualizar a documentação

1. **Regra mudou?** Edite o [catálogo](02-engenharia-de-requisitos/regras-de-negocio.md) e registre a revisão.
2. **Requisito mudou?** Ajuste os requisitos e a [rastreabilidade](02-engenharia-de-requisitos/rastreabilidade.md).
3. **Decisão técnica nova?** Crie um ADR (ou adendo) e atualize o [índice](adr/README.md).
4. **Risco ou pendência nova?** Registre em [Riscos e pendências](01-engenharia-de-software/riscos-e-pendencias.md).
5. **Registre a alteração** no README correspondente (seção "Registro de alterações"), com data, hora e dev. O README principal da raiz **não** recebe registros.
6. Faça tudo **na mesma pull request** da mudança de código. Os commits são feitos **somente pelo dev** (ver [CLAUDE.md](../CLAUDE.md)).

## Estado atual

**Código ativamente em desenvolvimento** (marco M0): a documentação está consolidada e os **doze ADRs estão aceitos**. Os próximos passos são a validação da **organização dos repositórios** (P-02), a **consulta jurídica** (P-13) e a **PoC de CRDT** (P-03), conforme o [roadmap](01-engenharia-de-software/roadmap.md).

## Registro de alterações

Entradas mais recentes no topo. Formato: `descrição, DD/MM/AAAA, HH:MM, dev`. Regras em [CLAUDE.md](../CLAUDE.md).

- Registradas as novas dependências de teste e a situação dos achados da revisão do M0, 31/12/2026, 16:58, roberto-takada
- Adicionado o relatório de [revisão do esqueleto do M0](05-revisoes/revisao-esqueleto-m0.md), 31/12/2026, 16:39, roberto-takada
- Adicionada a lista de [dependências e licenças](dependencias.md) do M0, 31/12/2026, 17:30, roberto-takada
- Projeto passou a código em desenvolvimento; documentação em PT-BR e inglês (P-32), 31/12/2026, 17:23, roberto-takada
- Corrigidos no protótipo os achados da revisão de M1 e M2 (estado de salvamento sem conexão, Wizard, recuperação, editor do Jogador, sair da conta, tema) e atualizada a revisão, 31/12/2026, 14:30, roberto-takada
- Criados a revisão do protótipo (M1 e M2) e o inventário dos componentes base (04-design/), 31/12/2026, 14:12, roberto-takada
- Criado o arquivo de tokens do Conceito 01 (src/Client/ui/design-tokens.json, --ok claro corrigido) e a identidade visual passou a apontar para ele, 31/12/2026, 14:12, roberto-takada
- Conceito 01 adotado como placeholder visual e P-31 resolvida (tokens no código), 31/12/2026, 14:01, roberto-takada
- Adicionados ao glossário os nomes no código e o ADR-012 à Engenharia de Software, 31/12/2026, 13:55, roberto-takada
- Adicionados os rascunhos dos modelos do repositório (modelos/) e o material para a consulta jurídica (juridico/), P-13 pronta para iniciar, 29/11/2026, 18:59, roberto-takada
- Reescrita a identidade visual modular: tokens novos (campo, foco, atenção, informação, presença), paletas ajustadas, navegação por papel, telas para celular e computador, mapa de telas ampliado e Conceito 03, sem dependência de ferramentas externas, 27/12/2026, 22:51, roberto-takada
- Adicionado o ADR-011 (estilização com Tailwind), glossário de design, atributos de aparência e landing page no modelo de domínio, marcos e trilha de aparência no roadmap, pendências P-29 a P-31, 27/12/2026, 22:51, roberto-takada
- Renomeado o documento de identidade visual para 04-design/identidade-visual-modular.md (padrão de nomes) e ligado ao índice, 27/12/2026, 21:41, roberto-takada
- Adicionado o briefing visual e das telas principais (04-design/), para exploração da identidade no Claude Design, 29/11/2026, 19:34, roberto-takada
- Reorganizada a pasta (docs por área), removidos o histórico e o anexo jurídico, condensados os ADRs, o roadmap e a organização dos repositórios, 29/11/2026, 19:27, roberto-takada
- Validada a organização dos repositórios (D4 conta pessoal, D10 assinatura adiada) e registrada a pendência P-28, 29/11/2026, 18:51, roberto-takada
- Adicionada a proposta de organização dos repositórios (09-organizacao-dos-repositorios.md), P-02 em validação, 29/11/2026, 18:43, roberto-takada
- Validado o roadmap (08-roadmap.md): sequência dos marcos, só Beta e MVP públicos, consulta jurídica (P-13) iniciada cedo, 29/11/2026, 18:40, roberto-takada
- Adicionado o roadmap em marcos (08-roadmap.md), proposto para validação, e ligado à Engenharia de Software e aos riscos e pendências (P-01), 29/11/2026, 11:09, roberto-takada
- Criadas as regras de manutenção da documentação (CLAUDE.md) e este registro de alterações, 29/11/2026, 11:02, roberto-takada
