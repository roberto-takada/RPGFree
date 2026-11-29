# Modelo: CONTRIBUTING.md

> Rascunho para `CONTRIBUTING.md` na raiz do repositório. Texto em português. Ajuste os comandos quando existir a solução .NET e o workspace Angular.

````markdown
# Como contribuir com o RPGFree

Obrigado pelo interesse! O RPGFree é um projeto **open source** (GNU GPL v3 ou posterior) para criar mundos de RPG, gerir campanhas e jogar online. Este guia explica como contribuir.

## Antes de começar

1. Leia o [README](README.md) e a [documentação](Documentation/README.md), principalmente as **regras de negócio**, os **requisitos** e os **ADRs** (decisões de arquitetura).
2. Procure uma **issue** existente ou abra uma nova **antes** de começar um trabalho grande, para alinharmos a ideia.
3. Leia o [Código de Conduta](CODE_OF_CONDUCT.md). Ele vale para todos os espaços do projeto.

## O que você pode fazer

- Reportar defeitos e sugerir funcionalidades.
- Melhorar a documentação e as traduções (**PT-BR** e **EN**).
- Corrigir defeitos e implementar funcionalidades.
- Criar **plugins** de sistemas de regras (em repositório próprio).
- Testar versões, principalmente com **leitor de tela**, **teclado** e em **dispositivos diferentes**.

## Licença e DCO

- O código é licenciado sob **GPL-3.0-or-later**. Ao contribuir, você concorda que sua contribuição será licenciada assim.
- Usamos o **DCO** (*Developer Certificate of Origin*). **Todo commit** precisa de uma linha `Signed-off-by` com seu nome e e-mail, que você adiciona com:

  ```bash
  git commit -s -m "feat(client): descrição curta"
  ```

  Ela declara que você tem o direito de enviar aquele código sob a licença do projeto. Texto do DCO: <https://developercertificate.org>.
- **Cabeçalho SPDX** em todo arquivo novo de código:
  ```
  // SPDX-License-Identifier: GPL-3.0-or-later
  ```
- **Conteúdo de terceiros** (textos de regras, imagens, fontes) **só entra com licença compatível** e atribuição. Em dúvida, pergunte antes.

## Preparando o ambiente

**Requisitos:** [.NET SDK na versão de `global.json`], [Node.js na versão de `.nvmrc`], Git.

```bash
git clone [URL-DO-REPOSITORIO]
cd RPGFree

# servidor
dotnet restore --locked-mode
dotnet build
dotnet test

# cliente
cd src/Client
npm ci
npm run lint
npm test
npm run build
```

> Os comandos exatos estão no CI (`.github/workflows/ci.yml`), que é a **referência oficial**.

## Fluxo de trabalho

1. Crie uma ramificação curta a partir da `main`: `tipo/descricao-curta` (`feat/`, `fix/`, `docs/`, `refactor/`, `test/`, `perf/`, `ci/`, `chore/`, `spike/`).
2. Faça commits no padrão **Conventional Commits**: `tipo(escopo): descrição`, com `Signed-off-by`.
3. Rode **testes, lint e formatação** localmente.
4. Abra um **pull request** para a `main`. O **título** segue o padrão dos commits (ele vira a mensagem do commit final, por *squash merge*).
5. Aguarde o **CI ficar verde** e responda aos comentários.

A `main` é **protegida**: não há push direto e o CI precisa passar.

## O que um bom pull request tem

- **Regra de origem:** cite os IDs afetados (**RN**, **RF**, **RNF**, **UC**, **ADR**). Se a mudança altera regras ou requisitos, **atualize a documentação** e o **registro de alterações** do README correspondente.
- **Testes** das camadas aplicáveis. Mudanças em permissões exigem **teste de autorização**.
- **Acessibilidade** verificada (teclado e leitor de tela) em telas novas, e textos em **PT-BR e EN**.
- **Decisão de arquitetura** nova: abra um **ADR** (ou adendo).
- Nenhuma dependência com licença incompatível com a GPL.

A lista completa é a **Definição de Pronto** em [Documentation/01-engenharia-de-software/README.md](Documentation/01-engenharia-de-software/README.md).

## Regras de ouro do projeto

- **O Texto do mestre nunca chega a quem não é Mestre**, por nenhum canal. Mudanças que mexem com permissões precisam de testes.
- **Sem telemetria.** Nada é enviado ao projeto sem ação explícita do usuário.
- **Simplicidade para o leigo:** padrões seguros, linguagem sem jargão.

## Segurança

**Não abra issue pública para vulnerabilidades.** Siga o [SECURITY.md](SECURITY.md).

## Dúvidas

Use as **Discussions** (ou o canal indicado no [SUPPORT.md](SUPPORT.md)).
````
