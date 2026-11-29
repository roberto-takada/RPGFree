# ADR-004: Plugins e sandbox

- **Estado:** **Aceito** (2026-11-29)
- **Relacionado:** RN-21, RN-22, RN-44, RN-57 a RN-59, RN-88, RN-104, RN-111, RN-118, RN-119, RF-70 a RF-75, RF-114, RNF-06, RNF-17. Parte dos [ADR-002](ADR-002-modelo-de-dados-e-armazenamento.md), [ADR-003](ADR-003-tempo-real-e-colaboracao.md), [ADR-007](ADR-007-licenciamento-do-plugin-de-referencia.md) e [ADR-009](ADR-009-framework-do-cliente-web.md).

## Contexto

O núcleo é **agnóstico de sistema**. Fichas, tipos de entidade, regras de dados e elementos de interface vêm de **plugins da comunidade** (RN-21), que são **copiados para uma pasta**, **autorizados pelo Administrador** e **ativados pelo Mestre por campanha**. Eles são **código de terceiros** no **servidor** e no **navegador** de todos, **declaram permissões**, não acessam o `textoMestre` (RN-44) e guardam dados próprios que ficam **ocultos** (não apagados) se forem desativados (RN-59). A API precisa ser **versionada e estável** (RNF-17).

A maior parte do que um plugin faz é **dado e regra**, não código: tipos de entidade, fichas com campos calculados, regras de dados, pacotes de magias e monstros. Só **automação** e **interface totalmente livre** exigem código.

## Decisão

**Plugins em camadas.** No **MVP**, só a **Camada 1 (declarativa)**.

| Camada | Escopo | Quando |
|---|---|---|
| **1. Declarativa** | Pacote de dados: manifesto, esquemas, layout em componentes padrão, fórmulas, regras de dados, pacotes de dados. **Nenhum código de terceiros executa.** | **MVP** |
| 2. Script | Automação por script. A escolha entre **JavaScript embutido** (inclinação, ex.: Jint) e **WebAssembly** fica para **ADR próprio**, quando houver demanda concreta | Pós-MVP |
| 3. Interface livre | Só em `iframe` isolado (CSP, `postMessage`), com a acessibilidade a cargo do autor | Depois |

### Camada 1 (MVP)
- **Manifesto JSON** (`plugin.json`, com **JSON Schema** publicado, licença permissiva): `id`, nome, versão, `apiVersion`, autor, **licenças, atribuição, alterações** (RN-118), permissões, dependências, idiomas.
- **Tipos de entidade** e esquemas de campos, com **visibilidade por campo** (`mestre` ou `todos`), aplicada pelo núcleo no servidor (RN-111). Todo tipo de plugin tem **Texto do mestre obrigatório**, gerido pelo núcleo (RN-104).
- **Fichas:** layout em componentes padrão (seção, abas, campo, tabela, barra de recurso, botão de rolagem, imagem) e **campos calculados** por **linguagem de expressões** pequena, **determinística e sem efeitos colaterais**.
- **Regras de dados:** gramática de rolagens (`NdM`, vantagem, manter maiores, explosão, referências como `@forca.mod`).
- **Avaliador de fórmulas em C# e em TypeScript**, com **testes de conformidade compartilhados** no CI (a ficha responde na hora no cliente).
- **Acessibilidade garantida:** o núcleo renderiza os componentes.
- **Ferramenta de validação** (`rpgfree plugin validate`).

### Segurança (todas as camadas)
1. **Permissões declaradas** e autorizadas pelo Administrador, em linguagem simples. O **hash do pacote** é registrado: se os arquivos mudarem, a autorização é perdida.
2. **Sem rede, arquivos nem banco.** O plugin só vê o que a API entrega, **já filtrado** por papel e permissão.
3. **Dados isolados** por plugin e campanha. Desativado ou removido: dados **preservados e ocultos**, visíveis só ao Administrador.
4. **Limites** de tamanho, número de campos e custo das expressões.
5. **Validação na instalação** (esquema, versão da API, arquivos permitidos).
6. Na Camada 1, **nada do plugin executa no navegador dos outros**.

### Ciclo de vida
Instalar (copiar para a pasta) → detectar e validar → **autorizar** ou bloquear (Administrador) → **ativar na campanha** (Mestre) → atualizar (dados antigos **preservados e sinalizados** se o esquema mudar de forma incompatível) → desativar ou remover (dados ocultos). Backups registram `id` e versão dos plugins; se faltar um na importação, os dados ficam preservados, ocultos, com aviso.

### API e entrega
- **`apiVersion` em semver**, publicada como **instável (0.x)** até depois da Parte C, congelando a 1.0 quando o plugin SRD e a mesa estiverem estáveis. O núcleo suporta a versão maior atual e a anterior.
- **Entrega somente manual** (copiar para a pasta). **Catálogo ou loja** só depois de versões estáveis (RN-27).
- **Modo desenvolvedor** (recarga a quente, logs, validação detalhada), Should (RN-88).

## Alternativas consideradas

| Opção | Resumo | Soma* | Por que não (ou quando) |
|---|---|:-:|---|
| **A. Declarativa** (escolhida) | Pacote de dados, sem execução de código | 37 | n/a |
| B. + JavaScript embutido | Barreira média, poder alto | 28 | Pós-MVP. **Inclinação** para a Camada 2 |
| C. + WebAssembly | Isolamento forte, qualquer linguagem | 31 | Barreira alta para autores e esforço alto |
| D. Processo separado | Qualquer linguagem | 28 | Isolamento depende do sistema operacional. **Fora** |
| E. Assembly .NET no processo | Poder total | 27 | Sem isolamento (leria o `textoMestre`). **Rejeitada** |

\*Notas 1 a 5 em nove critérios (segurança, acessibilidade, barreira de entrada, poder, desempenho, liberdade de linguagem, esforço, manutenção da API, testes). Segurança era eliminatória: D e E ficam fora para plugins de terceiros.

## Consequências e riscos

| Risco | Mitigação |
|---|---|
| **API mal desenhada**, difícil de mudar | API 0.x instável, o SRD como único plugin real no início |
| **Expressividade insuficiente** | Pontos de extensão reservados para script (Camada 2) |
| **Avaliador divergente** entre C# e TypeScript | Especificação única e testes de conformidade no CI |
| **Negação de serviço** por expressões caras | Limites de custo e tamanho |
| **Vazamento do `textoMestre`** | O plugin nunca o recebe (RN-104) |
| **Autorização sem leitura** (engenharia social) | Poucas permissões legíveis, hash, nenhum código na Camada 1 |
| **Licenças** misturadas | Plugins declarativos são dados ([ADR-007](ADR-007-licenciamento-do-plugin-de-referencia.md)) |

O **plugin SRD declarativo** é o teste da arquitetura no MVP, e o **catálogo de componentes de ficha** vira parte da API.

## Pendências

1. Especificar **manifesto, catálogo de componentes e linguagem de expressões** (API 0.x), com os testes de conformidade.
2. **Plugin de referência** e **plugin genérico** (repositórios próprios).
3. **ADR da Camada 2** (JavaScript ou WebAssembly), pós-MVP.
4. **Catálogo ou loja** de plugins, depois de versões estáveis.
