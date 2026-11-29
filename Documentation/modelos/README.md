# Modelos para o repositório (rascunhos)

> **Rascunhos** (2026-11-29) dos arquivos de comunidade, de configuração e de automação previstos na [organização dos repositórios](../01-engenharia-de-software/repositorios.md) (M0). Estão em Markdown dentro de `Documentation/` **para você copiar** para o repositório. **Nada aqui está ativo.** Os arquivos reais são criados e commitados **por você** ([CLAUDE.md](../../CLAUDE.md)).
>
> **Aviso:** os modelos foram escritos **sem código para testar**. Os fluxos do GitHub Actions e as configurações têm **caminhos e comandos propostos**, a **ajustar** quando existirem os projetos. As versões das ações (`@v4`, `@v5`) são as principais **conhecidas na data**: **confira as versões atuais** e considere **fixar por *hash*** do commit depois do M0.

## Índice

| Modelo | Vai para | Quando |
|---|---|---|
| [CONTRIBUTING](contributing.md) | `CONTRIBUTING.md` | M0 |
| [SECURITY](security.md) | `SECURITY.md` | Rascunho no M0, final no M8 (P-15) |
| [Código de conduta](codigo-de-conduta.md) | `CODE_OF_CONDUCT.md` | M0 |
| [Pull request e issues](modelos-de-pr-e-issues.md) | `.github/PULL_REQUEST_TEMPLATE.md`, `.github/ISSUE_TEMPLATE/*` | M0 |
| [Fluxos do GitHub Actions](workflows.md) | `.github/workflows/*.yml`, `dependabot.yml`, `CODEOWNERS` | M0 |
| [Arquivos de configuração](arquivos-de-configuracao.md) | `.editorconfig`, `.gitattributes`, `global.json`, `.nvmrc`, `Directory.Packages.props`, REUSE | M0 |
| [Rótulos e marcos](rotulos-e-marcos.md) | Configuração de *labels* e *milestones* do GitHub | M0 |

## Como usar

1. Copie o conteúdo do bloco indicado para o arquivo de destino.
2. Troque os **marcadores** `[ENTRE COLCHETES]` e os `@SEU-USUARIO` pelos valores reais.
3. Rode o CI num pull request de teste e **ajuste** o que falhar.
4. Quando um modelo for usado, **registre a alteração** nos README (regra do [CLAUDE.md](../../CLAUDE.md)).

## Ordem sugerida no M0

1. Arquivos de configuração e licenças.
2. `CONTRIBUTING`, código de conduta, `SECURITY` (rascunho), modelos de PR e issues, `CODEOWNERS`.
3. `ci.yml` (com o esqueleto de testes), depois `dependabot.yml` e `codeql.yml`.
4. `release.yml` de teste e `nightly.yml` esqueleto.
5. Rótulos e marcos.
