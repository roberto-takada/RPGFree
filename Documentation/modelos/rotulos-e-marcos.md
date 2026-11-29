# Modelo: rótulos e marcos do GitHub

> Rascunho da configuração de *labels* e *milestones*, conforme a [organização dos repositórios](../01-engenharia-de-software/repositorios.md) (seção 6.4). Crie-os na interface do GitHub ou com a CLI `gh`.

## Rótulos

| Grupo | Rótulos |
|---|---|
| **Tipo** | `tipo:bug`, `tipo:feature`, `tipo:chore`, `tipo:docs`, `tipo:spike` |
| **Área** | `area:server`, `area:client`, `area:realtime`, `area:plugins`, `area:mapa`, `area:auth`, `area:docs`, `area:ci` |
| **Prioridade** | `prioridade:must`, `prioridade:should`, `prioridade:could` |
| **Marco** | `marco:M0` a `marco:M9` |
| **Fluxo** | `precisa-adr`, `precisa-teste-de-permissao`, `acessibilidade`, `seguranca`, `bloqueado` |
| **Comunidade** | `boa-primeira-issue`, `ajuda-wanted`, `pergunta` |

**Cores sugeridas:** um tom por grupo, para ler rápido (por exemplo, azul para área, verde para tipo, laranja para prioridade, roxo para marco, vermelho para segurança).

## Marcos (*milestones*)

Espelham os marcos do [Roadmap](../01-engenharia-de-software/roadmap.md).

| Marco | Título |
|---|---|
| M0 | Fundações |
| M1 | PoC de CRDT e editor |
| M2 | Contas e administração |
| M3 | Parte A: mundos |
| M4 | Parte B: campanhas |
| M5 | Plugins declarativos |
| M6 | Parte C: mesa |
| M7 | Plugin SRD 5.1 |
| M8 | Endurecimento e MVP |
| M9 | Estabilização e 1.0 |

## Exemplo com a CLI `gh` (rascunho)

```bash
gh label create "tipo:bug" --color D73A4A --description "Defeito"
gh label create "area:server" --color 0E8A16 --description "Servidor .NET"
gh label create "prioridade:must" --color B60205 --description "Must Have"
gh label create "precisa-adr" --color 5319E7 --description "Exige decisão de arquitetura"

gh api repos/[SEU-USUARIO]/RPGFree/milestones -f title="M0 Fundações" -f description="Repositórios, CI, esqueleto, executável único"
```

> Confira os parâmetros atuais da CLI antes de usar. Esse bloco é só um ponto de partida.

## Quadro de projeto

Um quadro simples com as colunas **Backlog**, **Em andamento**, **Em revisão** e **Pronto**, ligado aos marcos.
