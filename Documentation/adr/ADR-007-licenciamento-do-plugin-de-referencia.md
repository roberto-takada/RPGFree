# ADR-007: Licenciamento do plugin de referência (OGL e GPL)

- **Estado:** **Aceito** (2026-11-29), sujeito à verificação jurídica antes do lançamento público
- **Relacionado:** RN-21, RN-26, RN-57, RN-58, RN-118, RN-119, RN-125, RF-96, RF-100, RF-101, RNF-15, RNF-16, RNF-17. Parte dos [ADR-001](ADR-001-stack-e-empacotamento.md) e [ADR-004](ADR-004-plugins-e-sandbox.md).

> **Aviso:** este ADR é um **estudo técnico de opções**, **não é aconselhamento jurídico**. As informações sobre licenças refletem o entendimento do autor e **precisam ser verificadas** nos **textos oficiais vigentes** e com **profissional especializado** antes de qualquer lançamento público. Itens **(a verificar)** são sensíveis.

## Contexto

O projeto é **GPL ≥ 3**. O **plugin de referência** valida a arquitetura de plugins, dá algo **jogável** na primeira execução e serve de exemplo à comunidade. O conteúdo de um SRD (regras, magias, monstros) é **material de terceiros**, com licença própria, e **não pode** ser tratado como parte da GPL. A questão é **como incluí-lo e distribuí-lo respeitando as duas licenças**.

"SRD d20" é ambíguo (licenças a verificar nas fontes oficiais, que mudaram nos últimos anos):

| Material | Licença (a verificar) |
|---|---|
| d20 SRD 3.5 | **OGL 1.0a** |
| **D&D SRD 5.1** | **OGL 1.0a** e também **CC BY 4.0** |
| D&D SRD 5.2 | **CC BY 4.0** |
| Pathfinder 1e / 2e | OGL, ORC e política de uso comunitário da editora |
| Sistemas abertos independentes | CC BY ou CC BY-SA |

## Decisão

1. **Conteúdo:** **D&D SRD 5.1**, pela via **CC BY 4.0** (não pela OGL). O d20 SRD 3.5 sob OGL fica para um plugin posterior da comunidade.
2. **Plugins separados do núcleo:** **repositórios próprios**, um para o **plugin SRD 5.1** e outro para o **plugin genérico original**. O núcleo mantém só **dados de teste originais, sob GPL, dentro da pasta de testes**, para testar a API de plugins, sem publicá-los como plugin.
3. **Distribuição:** repositório separado desde o início. **Agregar o plugin ao instalador** (desativado por padrão, com tela de "Licenças e atribuições") fica para **depois** da verificação jurídica.
4. **Políticas de licença do projeto:**
   - núcleo em **`GPL-3.0-or-later`**, com cabeçalho SPDX;
   - **esquemas JSON** da API de plugins sob licença **permissiva** (MIT ou CC0);
   - **documentação** sob licença de conteúdo livre (CC BY-SA 4.0, a confirmar);
   - **DCO** nas contribuições, sem CLA;
   - dependências **só com licenças compatíveis** com a GPLv3 e **sem recursos pagos**, com verificação **automática no CI**;
   - plugins da comunidade com **licença escolhida pelo autor** (a GPL não se estende a plugins declarativos, que são dados).
5. **Verificação jurídica antes do lançamento público** (pendência P-13): licença do conteúdo, atribuição exata, marcas, agregação no instalador e as políticas acima.
6. **Regras novas:** o **manifesto** declara licenças, atribuição e alterações, e o **validador** recusa o plugin sem esses campos (RN-118). O aplicativo tem a tela **"Licenças e atribuições"** (RN-119).

## Análise (resumo, a verificar)

- **OGL 1.0a:** exige incluir a licença, atualizar a **Seção 15**, marcar o que é **Open Game Content**, **não usar Product Identity nem marcas**, e os derivados do OGC **permanecem sob a OGL**. Há **debate público** sobre a possibilidade de a titular revogar ou "desautorizar" versões (controvérsia de 2023), embora ela tenha afirmado depois manter a OGL 1.0a.
- **GPL:** uma obra baseada em software GPL deve ser **inteiramente GPL, sem restrições adicionais**.
- **Conflito:** a OGL impõe **restrições adicionais**, então OGC e código GPL **não podem ser fundidos em uma única obra** sob uma licença só. Os dois **podem coexistir** como **componentes separados de uma coletânea** ("mera agregação"): o núcleo **não contém** OGC e **não deriva dele**, e o plugin é **dado carregado em execução**. Por isso as **fronteiras são claras**: núcleo só GPL, conteúdo do SRD em pacote próprio com a licença do SRD, e partes originais do plugin rotuladas à parte.
- **CC BY 4.0:** permissiva (exige **atribuição**, indicação de **alterações** e link da licença), **sem *share-alike***, geralmente tratada como **compatível** com projetos GPL para conteúdo, e **estável**: concessões feitas **não podem ser revogadas**. Reduz muito o risco em relação à OGL.
- **Marca:** não usar nomes, logotipos ou frases de compatibilidade sem seguir as regras da titular. O plugin tem **nome neutro** (por exemplo, "Sistema d20 Aberto (SRD)").
- **Tradução PT-BR (RNF-15):** é **trabalho derivado**. Sob CC BY 4.0 é permitida com atribuição e indicação de alterações, e pode ser licenciada igual. **Traduções de terceiros existentes** têm licenças próprias e **não devem ser copiadas** sem verificação.

### Obrigações práticas
1. Arquivo de licença do plugin com o **texto da licença do conteúdo** (e, na OGL, a Seção 15).
2. **Campo de licenças no manifesto** com identificador SPDX (`CC-BY-4.0`; na OGL, `LicenseRef-OGL-1.0a`), **atribuição exata**, origem e alterações.
3. **Licença por pacote de dados**: dados originais e do SRD **não se misturam** no mesmo arquivo.
4. **Tela "Licenças e atribuições"** listando núcleo, dependências e plugins ativos.
5. **Texto de atribuição** exatamente como exigido, no plugin e na tela.
6. **Nomes neutros**, sem sugerir endosso. **Traduções** identificadas como tais, com autor e licença.
7. O conteúdo **criado pelo Mestre** (mundos, campanhas) **pertence a ele**, qualquer que seja o plugin.

## Alternativas consideradas

| Opção | Resumo | Soma* | Situação |
|---|---|:-:|---|
| A. D&D SRD 5.2 (CC BY) | Edição de 2024 | 32 | Alternativa; menos material em PT-BR |
| **B. D&D SRD 5.1 (CC BY)** | Mais material de comunidade e referências em PT-BR | 33 | **Escolhida** |
| C. d20 SRD 3.5 (OGL) | Conteúdo amplo | 21 | OGL com obrigações pesadas, incompatível com a GPL no mesmo pacote. Plugin posterior |
| D. Pathfinder | Comunidade ativa | 20 | Condições da editora e licença ORC recente |
| E. Sistema aberto simples | Licença simples | 27 | Menor apelo |
| **F. Sistema genérico original** | Sem risco jurídico | 34 | **Complemento**: plugin genérico original, sob GPL |

\*Notas 1 a 5 em oito critérios (segurança jurídica, compatibilidade com a GPL, facilidade de cumprir, adoção, tradução, risco de marca, simplicidade para a comunidade, esforço). F pontua alto mas não entrega valor de produto sozinha.

| Distribuição | Situação |
|---|---|
| Dentro do repositório do núcleo | **Rejeitada**: mistura licenças e aumenta o risco de erro |
| **Repositório separado**, pacote à parte | **Escolhida** |
| Repositório separado **agregado ao instalador**, desativado por padrão | **Evolução**, depois da verificação jurídica |

## Consequências e riscos

| Risco | Mitigação |
|---|---|
| **Erro de licenciamento** (mistura de licenças) | Repositórios separados, licença por pacote, validador, **consulta jurídica**, análise de licenças no CI |
| **Mudança de política da titular** | Preferir licenças **irrevogáveis** (CC BY 4.0); guardar cópia datada do SRD e da licença |
| **Atribuição incorreta** | Texto fixo no manifesto, validação automática, checklist de release |
| **Uso de marca** por engano | Nome neutro, revisão de textos, política de marca |
| **Plugin de comunidade** com conteúdo sem licença | Aviso no guia, responsabilidade do autor e do Mestre, o projeto não distribui plugins de terceiros no MVP |
| **Tradução** com cópia sem licença | Traduzir do texto oficial |
| **Dependência incompatível** descoberta tarde | Política e verificação automática no CI |

## Pendências

1. **Consulta jurídica (P-13)** antes do primeiro lançamento público.
2. **Edição do SRD:** anotar **versão e data** e arquivar **cópia da licença** no momento da inclusão.
3. **Tradução PT-BR do SRD 5.1:** quem traduz, revisão e licença (CC BY 4.0 com atribuição).
4. **Política de marca** do nome "RPGFree" e do logotipo.
5. **Agregação ao instalador:** decidir depois da verificação jurídica e do MVP.
