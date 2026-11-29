# RPGFree — Resumo de Entendimento (Rodada 1)

> **ARQUIVADO** (2026-11-29). Documento de origem das rodadas de levantamento, mantido para consulta histórica. Foi **substituído** pela documentação consolidada: veja o [índice](../README.md). Os números de RN, RF, UC e as decisões aqui podem estar **desatualizados**.


> Status: **rascunho para validação**. Data: 2026-11-26.
> Este documento consolida o que foi entendido na primeira rodada de perguntas e respostas. Nada aqui é decisão final de arquitetura.

## 1. Visão

O RPGFree é um **ecossistema open source, self-hosted, para RPG de mesa**, extensível por **plugins da comunidade**. Ele cobre o ciclo completo de uma campanha, da ideia até a mesa de jogo online. Não é um conceito original. O diferencial pretendido é ser uma opção livre (GNU GPL v3 ou superior), simples de hospedar e com **foco em performance na Parte C (mesa)**.

- **Licença:** GNU GPL >= 3.
- **Custo:** gratuito, sem assinatura. No máximo, um sistema de doações.
- **Login:** obrigatório, para que cada conta mantenha seus dados.
- **Sistema de RPG:** agnóstico. Cada sistema (D&D, Tormenta, etc.) é suportado por plugin.
- **Idiomas:** português e inglês desenvolvidos em paralelo. Outros idiomas só depois de uma versão estável com A, B e C.
- **Conteúdo:** apenas conteúdo próprio e Open Game License (OGL) ou similares.

## 2. Estrutura em três partes

| Parte | Nome provisório | Descrição | Prioridade |
|---|---|---|---|
| **A** | Criador de Mundos | O mestre cria o mundo: personagens, locais, calendário, linha do tempo, bestiário, itens, árvores genealógicas. | Must Have (primeira entrega) |
| **B** | Gestor de Campanhas | O mundo é publicado como campanha. Jogadores entram com permissões e veem o que o mestre liberou. | Must Have (depois de A) |
| **C** | Mesa de RPG | Mesa online em tempo real: chat, dados, mapa de combate, tokens, handouts, fichas. | Depois de A e B estáveis |

Fluxo: **Mundo (A) → publicar → Campanha (B) → sessão agendada → Mesa (C)**.

## 3. Glossário provisório

- **Mundo (cenário):** conjunto de entidades criado na Parte A. É o "molde".
- **Entidade:** unidade de conteúdo do mundo (personagem, local, item, criatura, evento, família etc.).
- **Nome curto:** identificador textual de uma entidade, usado para vinculação rápida por digitação.
- **Campanha:** instância jogável, criada a partir de um Mundo, com jogadores e permissões.
- **Baixar:** exportar o mundo para `.zip` local (backup).
- **Publicar:** criar uma campanha a partir de um mundo, com jogadores e permissões.
- **Mestre / Jogador / Espectador:** papéis de usuário.
- **Sessão:** encontro de jogo agendado dentro de uma campanha, que é a ponte para a Parte C.
- **Plugin:** extensão da comunidade (sistema de regras, fichas etc.).

## 4. Regras de negócio (RN) identificadas

### Contas e papéis
- **RN-01** O acesso exige login. Cada conta mantém seus próprios dados.
- **RN-02** Existem três papéis: **Mestre**, **Jogador** e **Espectador**. Criador de conteúdo é Could Have.
- **RN-03** O papel é definido **por campanha**, não globalmente. Uma conta pode ser mestre em uma campanha e jogadora em outra. *(inferência, validar)*

### Mundos (Parte A)
- **RN-04** Um mundo pertence a um mestre e contém entidades: personagens, locais, calendário, linha do tempo, bestiário, itens e árvores genealógicas.
- **RN-05** O editor de texto é rich text, estilo "docs", com **salvamento em cache local** para não perder conteúdo.
- **RN-06** Toda entidade possui **nome completo** e **nome curto**.
- **RN-07** Digitar `tipo:nomecurto` (ex.: `localizacao:brasil`) cria um **vínculo** com a entidade. O texto exibe o nome curto da entidade referenciada e o vínculo é navegável.
- **RN-08** Os vínculos são **referências vivas**: alterar a entidade refletir-se onde ela é citada. *(inferência, validar)*
- **RN-09** Um mundo pode gerar **várias campanhas independentes** (1 mundo : N campanhas).

### Exportar, baixar e publicar
- **RN-10** **Baixar** gera um `.zip` local do mundo, com finalidade principal de backup.
- **RN-11** **Publicar** cria uma campanha a partir do mundo "X", adicionando os jogadores "Y e Z" com permissões definidas.
- **RN-12** Publicar não deve alterar o mundo de origem. Cada campanha evolui de forma independente. *(inferência, validar: é cópia/snapshot ou referência?)*

### Campanhas e permissões (Parte B)
- **RN-13** Uma campanha tem um ou mais jogadores e opcionalmente espectadores.
- **RN-14** **Visão parcial (Must Have):** o jogador só vê o que o mestre liberou. Conteúdo não liberado não pode vazar, nem pela interface nem pela API, nem em buscas ou vínculos.
- **RN-15** O mestre pode conceder, por jogador e por conteúdo, permissão de **visualizar** e opcionalmente de **alterar**.
- **RN-16** O espectador tem acesso somente leitura, limitado ao que o mestre liberar.
- **RN-17** Colaboração, com vários mestres no mesmo mundo, é **Should Have**.

### Mesa (Parte C)
- **RN-18** O mestre "puxa" o conteúdo da campanha para uma sessão agendada e o usa no contexto da mesa.
- **RN-19** A mesa é online e inclui chat de texto em tempo real, rolagem de dados, mapa de combate, tokens, handouts de imagem e fichas de personagens e NPCs.
- **RN-20** A performance da mesa é critério de qualidade prioritário.

### Plugins e extensibilidade
- **RN-21** Regras específicas de sistema (fichas, dados, mecânicas) vêm de plugins. O núcleo é agnóstico.
- **RN-22** Plugins são desenvolvidos pela comunidade. É necessário definir isolamento e segurança, já que rodam no servidor do mestre.

### Hospedagem, dados e conformidade
- **RN-23** O modelo padrão é **self-hosted com dados locais**. O mestre pode fazer deploy em nuvem.
- **RN-24** Web + servidor são o único **Must Have** de plataforma. Mobile e desktop são Should Have, mas a arquitetura deve considerá-los.
- **RN-25** A **LGPD** e a **acessibilidade** devem ser consideradas desde o início.
- **RN-26** O conteúdo é próprio ou OGL/similar. Não se distribui conteúdo proprietário.
- **RN-27** Sem comunidade/marketplace por ora (Could Have), para evitar a carga de segurança, LGPD e moderação.
- **RN-28** IA generativa é uma possibilidade futura e não faz parte do escopo atual.

## 5. Priorização (MoSCoW) — visão preliminar

| Prioridade | Itens |
|---|---|
| **Must** | Web + servidor · login · Parte A (MVP) · Parte B com visão parcial · self-hosted com dados locais · PT/EN · LGPD e acessibilidade · licença GPL |
| **Should** | Colaboração entre mestres · mobile · desktop · deploy em nuvem assistido · Parte C |
| **Could** | Perfil criador de conteúdo · comunidade/marketplace · doações · IA generativa · novos idiomas |
| **Won't (por ora)** | Conteúdo oficial licenciado de terceiros |

> Observação: a Parte C é de escopo posterior, mas o foco de performance do projeto está nela. Isso influencia as decisões de arquitetura desde já (tempo real, modelo de dados).

## 6. Escopo do MVP da Parte A

- Editor rich text com salvamento em cache.
- Vínculo entre entidades por digitação (`tipo:nomecurto`).
- Entidades: personagens, locais, itens, bestiário.
- Árvores genealógicas.
- Linha do tempo e calendário.
- Baixar (`.zip`) e Publicar.

## 7. Pontos em aberto / riscos

1. **Publicar: snapshot ou referência?** Isso define o modelo de dados (RN-12).
2. **Modelo de permissão:** por entidade, por campo ou por bloco de texto? Segredos do mestre dentro de uma mesma página exigem granularidade fina.
3. **Alteração por jogadores:** edição simultânea? Resolução de conflitos?
4. **Calendário:** fantasioso/customizável (meses, dias, eras próprios) ou apenas calendário real?
5. **Formato do `.zip`:** deve ser documentado e versionado para permitir importação e portabilidade.
6. **Plugins:** quais pontos de extensão (fichas, dados, tipos de entidade, UI)? Em qual linguagem rodam? Como isolá-los?
7. **Importar:** o `.zip` baixado também poderá ser importado de volta? (esperado, confirmar)
8. **Self-hosted fácil:** Docker, binário único ou ambos? Isso pesa na escolha de stack.
9. **Tempo real (Parte C):** impacta a escolha de stack, mesmo sendo uma fase posterior.
10. **LGPD:** quais dados pessoais (e-mail, nome)? Política de exclusão de conta e exportação de dados do titular.
11. **Autenticação:** local (e-mail/senha), OAuth ou ambos? Recuperação de senha em self-hosted sem servidor de e-mail?
12. **Nível de acessibilidade-alvo:** por exemplo WCAG 2.2 AA.
13. **Contato e versionamento:** histórico de versões das páginas do mundo é desejado?

## 8. Próximos passos sugeridos

1. Validar este resumo e responder aos pontos em aberto da seção 7 (rodada 2).
2. Documento de **Personas**.
3. **Requisitos funcionais e não funcionais** (com rastreio às RN).
4. **Casos de uso** da Parte A e B.
5. **Atributos de qualidade** (performance, acessibilidade, segurança, portabilidade) e **ADRs** (stack, banco, tempo real, plugins).
