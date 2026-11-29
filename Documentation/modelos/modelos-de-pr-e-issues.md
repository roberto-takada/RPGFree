# Modelo: pull request e issues

> Rascunhos de `.github/PULL_REQUEST_TEMPLATE.md` e dos formulários de issue em `.github/ISSUE_TEMPLATE/`. Os formulários são em **YAML**.

## Pull request

**Destino:** `.github/PULL_REQUEST_TEMPLATE.md`

````markdown
## O que muda e por quê

<!-- Descreva em poucas linhas o que o PR faz e o motivo. -->

## Itens afetados

<!-- IDs dos documentos: RN-, RF-, RNF-, UC-, ADR-. Marque "n/a" se não houver. -->

- Regras (RN): 
- Requisitos (RF/RNF): 
- Casos de uso (UC): 
- ADR: 

## Tipo de mudança

- [ ] Funcionalidade
- [ ] Correção de defeito
- [ ] Documentação
- [ ] Refatoração
- [ ] Testes
- [ ] CI e ferramentas

## Definição de Pronto

- [ ] Tem **regra e requisito de origem** (ou é correção de defeito)
- [ ] **Testes automatizados** das camadas aplicáveis, CI verde
- [ ] **Permissões testadas** (nenhum papel acessa o que não deve, nem por eventos de tempo real)
- [ ] **Acessibilidade verificada** (automática e, em telas novas, teclado e leitor de tela)
- [ ] Textos novos em **PT-BR e EN**
- [ ] Metas de **desempenho** aplicáveis no nível mínimo ou melhor
- [ ] **Licenças e atribuições** em dia (sem dependência incompatível com a GPL)
- [ ] **Documentação atualizada** (regra, requisito, caso de uso, ADR) e **registro de alterações** no README correspondente
- [ ] Todos os commits têm **`Signed-off-by`** (DCO)

## Como testar

<!-- Passos para revisar e validar. Inclua capturas de tela para mudanças de interface. -->

## Observações

<!-- Riscos, decisões, pendências, o que ficou de fora. -->
````

## Configuração dos formulários

**Destino:** `.github/ISSUE_TEMPLATE/config.yml`

```yaml
blank_issues_enabled: false
contact_links:
  - name: Vulnerabilidade de segurança
    url: https://github.com/[SEU-USUARIO]/RPGFree/security/advisories/new
    about: Não abra issue pública. Use o relato privado de vulnerabilidade.
  - name: Dúvidas e conversas
    url: https://github.com/[SEU-USUARIO]/RPGFree/discussions
    about: Para perguntas e ideias, use as Discussions.
```

## Defeito

**Destino:** `.github/ISSUE_TEMPLATE/defeito.yml`

```yaml
name: Defeito
description: Algo não funciona como esperado
title: "[Defeito] "
labels: ["tipo:bug"]
body:
  - type: markdown
    attributes:
      value: |
        Obrigado por reportar. **Não inclua senhas, códigos de recuperação nem dados pessoais.**
        Para problemas de **segurança**, use o relato privado (aba Security).
  - type: textarea
    id: descricao
    attributes:
      label: O que aconteceu
      description: Descreva o problema e o que você esperava.
    validations:
      required: true
  - type: textarea
    id: passos
    attributes:
      label: Passos para reproduzir
      placeholder: |
        1. ...
        2. ...
    validations:
      required: true
  - type: input
    id: versao
    attributes:
      label: Versão do RPGFree
    validations:
      required: true
  - type: dropdown
    id: instalacao
    attributes:
      label: Como você usa
      options:
        - Só neste computador
        - Rede local
        - Abertura de portas
        - VPS
        - Outro
  - type: dropdown
    id: so
    attributes:
      label: Sistema do servidor
      options:
        - Windows
        - Linux
  - type: input
    id: navegador
    attributes:
      label: Navegador e dispositivo
      placeholder: "Ex.: Firefox 130, Android 14"
  - type: dropdown
    id: papel
    attributes:
      label: Seu papel quando ocorreu
      options:
        - Administrador
        - Mestre
        - Jogador
        - Espectador
  - type: checkboxes
    id: acessibilidade
    attributes:
      label: Acessibilidade
      options:
        - label: O problema envolve leitor de tela, teclado, zoom ou contraste
  - type: textarea
    id: logs
    attributes:
      label: Mensagens de erro ou capturas de tela
      description: Remova qualquer informação sensível.
```

## Funcionalidade

**Destino:** `.github/ISSUE_TEMPLATE/funcionalidade.yml`

```yaml
name: Funcionalidade
description: Sugerir uma funcionalidade ou melhoria
title: "[Funcionalidade] "
labels: ["tipo:feature"]
body:
  - type: textarea
    id: problema
    attributes:
      label: Qual problema isto resolve
      description: Descreva a necessidade e quem é afetado (Mestre, Jogador, Espectador, Administrador).
    validations:
      required: true
  - type: textarea
    id: proposta
    attributes:
      label: Proposta
    validations:
      required: true
  - type: input
    id: itens
    attributes:
      label: Regras, requisitos ou casos de uso relacionados
      placeholder: "RN-14, RF-61, UC-33..."
  - type: textarea
    id: alternativas
    attributes:
      label: Alternativas consideradas
  - type: checkboxes
    id: impactos
    attributes:
      label: Esta funcionalidade pode afetar
      options:
        - label: Permissões ou visibilidade de conteúdo
        - label: Dados pessoais (LGPD)
        - label: Acessibilidade
        - label: Desempenho da mesa
        - label: Plugins
```

## Proposta de plugin

**Destino:** `.github/ISSUE_TEMPLATE/proposta-de-plugin.yml`

```yaml
name: Proposta de plugin
description: Propor ou anunciar um plugin de sistema de regras
title: "[Plugin] "
labels: ["area:plugins"]
body:
  - type: input
    id: sistema
    attributes:
      label: Sistema de regras
    validations:
      required: true
  - type: textarea
    id: licenca
    attributes:
      label: Licença do conteúdo
      description: >
        Indique a licença do conteúdo (por exemplo, CC BY 4.0, OGL, ORC) e se você tem
        direito de distribuí-lo. Não envie conteúdo proprietário.
    validations:
      required: true
  - type: textarea
    id: escopo
    attributes:
      label: O que o plugin cobre
      description: Tipos de entidade, fichas, regras de dados, dados do sistema.
  - type: checkboxes
    id: confirmacoes
    attributes:
      label: Confirmações
      options:
        - label: O plugin não usa marcas ou conteúdo reservado sem permissão
          required: true
        - label: O manifesto declara licenças, atribuição e alterações
          required: true
```

## Notas

- **Dúvidas e conversas** ficam nas **Discussions**, para não poluir as issues.
- Os **rótulos** citados estão em [Rótulos e marcos](rotulos-e-marcos.md). Crie-os antes de ativar os formulários.
