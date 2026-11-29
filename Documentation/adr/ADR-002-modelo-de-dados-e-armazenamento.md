# ADR-002: Modelo de dados e armazenamento

- **Estado:** **Aceito** (2026-11-29)
- **Data:** 2026-11-29
- **Relacionado:** ADR-001 (C#/.NET), RN-23, RN-30, RN-38 a RN-42, RN-50, RN-59, RN-77, RN-98, RN-103, RN-106, RNF-04, RNF-08, RNF-11, RNF-12, RNF-25. Influencia ADR-003 (CRDT), ADR-004 (plugins) e ADR-005 (atualizador).

## 1. Contexto e problema

É preciso decidir **onde e como persistir** o domínio descrito em [Modelo de domínio](../05-modelo-de-dominio.md), respeitando:

- **Instalação simples** para leigos, sem exigir servidor de banco (RN-45, RN-23).
- **Isolamento do `textoMestre`** (RN-30): `conteudo` e `textoMestre` são documentos colaborativos separados, e nada do segundo pode vazar por busca, histórico ou exportação.
- **Documentos CRDT** (Yjs): sequências de atualizações binárias, com compactação periódica (ADR-003).
- **Histórico, versões e snapshots** baratos, de mundos e campanhas (RN-41, RN-42), com **publicação como snapshot independente** (RN-12).
- **Importação que substitui só o objeto-alvo**, com snapshots antes e depois (RN-38 a RN-40).
- **Mídia** (imagens, mapas, handouts) com deduplicação por hash.
- **Armazenamento frio comprimido** do chat e das rolagens, com prazo definido pelo Mestre (padrão 90 dias) (RN-103, RN-106).
- **Anonimização** de usuários sem quebrar o histórico (RN-98).
- **Migrações seguras** entre versões, com snapshot prévio (RN-68, RNF-12).
- **Deploy em nuvem** opcional pelo Mestre (RN-23).
- Escala de referência: **dezenas de usuários** por instância (RNF-19).

## 2. Critérios de decisão

| # | Critério | Peso |
|---|---|:-:|
| D1 | **Zero instalação** (banco embarcado, sem serviço separado) | Alto |
| D2 | **Integridade e transações** (ACID, chaves estrangeiras) | Alto |
| D3 | **Backup, importação e snapshots** simples e seguros | Alto |
| D4 | **Desempenho** para o perfil (muitas escritas pequenas de CRDT, leituras de histórico) | Médio |
| D5 | **Busca** de texto respeitando permissões (por papel) | Médio |
| D6 | **Migrações** versionadas e testáveis no CI | Alto |
| D7 | **Maturidade e suporte em .NET** | Alto |
| D8 | **Caminho de evolução** (nuvem, mais usuários) | Médio |
| D9 | **Segurança dos dados** (criptografia em repouso opcional, LGPD) | Médio |
| D10 | **Compatibilidade de licença** com a GPL | Alto (eliminatório) |

## 3. Princípios de modelagem (valem para qualquer opção)

1. **Versões imutáveis.** Cada versão de uma entidade é uma linha **imutável**. Editar cria uma versão nova (agrupada por intervalo de edição, RN-77). Isso torna **snapshots baratos**: um snapshot é uma **lista de referências** (entidade → versão), não uma cópia de dados.
2. **Publicação com copy-on-write.** Publicar um mundo cria a campanha **apontando para as mesmas versões imutáveis**. A campanha só passa a ter versões próprias quando edita (RN-12, RN-55). Isso evita duplicar o conteúdo e poupa espaço com várias campanhas por mundo.
3. **Documentos CRDT em duas camadas:** um **log de atualizações** (append-only) por documento e **estados compactados** periódicos. As versões legíveis do histórico são geradas a partir do estado.
4. **`conteudo` e `textoMestre` em registros e índices separados.** O acesso é por documento. A busca textual mantém **índices distintos**: o do `textoMestre` só é consultado por Mestres (RN-30).
5. **Texto derivado para busca.** O texto simples extraído do CRDT é guardado em campos derivados, usados por busca e vínculos, e atualizado quando o documento é compactado.
6. **Mídia endereçada por conteúdo.** Arquivos em disco nomeados pelo hash (SHA-256), com tabela de metadados e contagem de referências. Mídia órfã é removida por coleta periódica.
7. **Armazenamento frio por sessão de jogo.** Ao fechar uma sessão (ou ao ser substituída pela seguinte), chat e rolagens são gravados em **um arquivo comprimido por sessão**, com um registro de índice no banco, e apagados do banco principal (RN-103). Passado o prazo (padrão 90 dias), o arquivo é removido (RN-106).
8. **Anonimização por separação.** Dados pessoais ficam em tabela própria, ligada ao usuário. A exclusão apaga essa tabela e deixa o `apelido` como rótulo (RN-98, RN-100).
9. **Identidade estável.** Os identificadores das entidades são globais e não mudam entre mundo e campanha (domínio, seção 4.2).

## 4. Opções consideradas

### Opção A: SQLite único (modo WAL) + arquivos para mídia e armazenamento frio

Um banco SQLite por instância, com mídia e arquivos frios no sistema de arquivos.

**Vantagens**
- **Zero instalação**, arquivo único, portátil entre Windows e Linux (D1).
- **ACID e chaves estrangeiras**, FTS5 para busca (D2, D5), `VACUUM INTO` e a API de backup online (D3).
- Excelente suporte em .NET (`Microsoft.Data.Sqlite`, EF Core) (D7). Domínio público, sem problemas de licença (D10).
- Bom para centenas de milhares de linhas, com leituras muito rápidas.
- A **cópia do arquivo** é um backup completo da instância (RN-51).

**Desvantagens**
- **Um único escritor por vez.** Com várias atualizações CRDT por segundo, exige **agrupar escritas em lote** e manter o estado ao vivo em memória (D4). Aceitável para dezenas de usuários.
- Operação em rede ou volume compartilhado é arriscada (não usar sobre NFS).
- **Criptografia em repouso** exige extensão (SQLCipher) (D9).
- Não escala a muitos usuários simultâneos sem trocar de banco (D8).

### Opção B: um SQLite por objeto (sistema + um arquivo por mundo e por campanha)

`sistema.db` (usuários, configurações, plugins) e **um arquivo por mundo e por campanha**.

**Vantagens**
- **Backup e importação** de um objeto viram **copiar ou trocar um arquivo**, com troca atômica (RN-38, RN-50).
- **Isolamento** de falhas e menor contenção de escrita (cada campanha com seu escritor) (D4).
- Um mundo ou campanha pode ser removido apagando o arquivo.

**Desvantagens**
- O **copy-on-write** entre mundo e campanha (princípio 2) **não funciona entre arquivos diferentes**: a campanha precisaria **copiar** as versões (D4, espaço).
- **Migrações** precisam rodar em N arquivos (D6), com mais pontos de falha.
- **Consultas e transações entre objetos** (permissões, usuários, sincronização mundo → campanha) exigem `ATTACH` ou lógica no código (D2).
- Mais arquivos para gerir e mais cenários de teste.

### Opção C: SQLite por padrão + PostgreSQL opcional (mesmo código)

Camada de acesso abstrata, com **dois provedores**: SQLite (padrão) e PostgreSQL (nuvem).

**Vantagens**
- Caminho de evolução para muitos usuários e hospedagem profissional (D8).
- PostgreSQL oferece concorrência, JSONB, busca e criptografia gerenciada.

**Desvantagens**
- **Dobra a matriz de testes e migrações** (D6), e as diferenças de SQL, tipos e FTS tendem a vazar.
- O benefício só aparece para um público que o projeto ainda não tem. Contra "fazer apenas o que parece necessário agora".
- Pode ser adicionada **depois**, se o acesso aos dados for bem isolado desde o início.

### Opção D: LiteDB (banco de documentos embarcado em .NET)

**Vantagens:** zero instalação, modelo de documentos, API simples em C#.
**Desvantagens:** sem FTS robusto, sem integridade relacional, **concorrência e escala limitadas**, projeto com **poucos mantenedores** (D7, D9), e migrações menos padronizadas. **Não recomendada** pela maturidade e pela integridade.

### Opção E: PostgreSQL como único banco

**Vantagens:** robusto, concorrente, excelente para nuvem e crescimento.
**Desvantagens:** **exige instalar e manter um servidor de banco**, o que **contraria** RN-45 e a instalação para leigos (D1). Descartada como padrão, mas possível como Opção C.

### Opção F: armazenamento chave-valor embarcado (RocksDB, LMDB) ou event store dedicado

**Vantagens:** desempenho excelente para logs de atualizações CRDT.
**Desvantagens:** exige **construir à mão** integridade, índices, busca e migrações. Custo alto para o MVP (D2, D6).

## 5. Comparação

Notas de 1 (ruim) a 5 (ótimo). Todas passam em D10.

| Critério | A SQLite único | B SQLite por objeto | C SQLite + PostgreSQL | D LiteDB | E PostgreSQL | F KV |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| D1 Zero instalação | 5 | 5 | 5 | 5 | 1 | 5 |
| D2 Integridade | 5 | 3 | 5 | 2 | 5 | 2 |
| D3 Backup e importação | 4 | 5 | 4 | 3 | 3 | 3 |
| D4 Desempenho (escritas) | 3 | 4 | 4 | 3 | 5 | 5 |
| D5 Busca com permissões | 4 | 4 | 5 | 2 | 5 | 1 |
| D6 Migrações | 5 | 2 | 3 | 3 | 5 | 2 |
| D7 Maturidade em .NET | 5 | 5 | 5 | 3 | 5 | 3 |
| D8 Evolução | 2 | 2 | 5 | 2 | 5 | 3 |
| D9 Segurança | 3 | 3 | 4 | 2 | 5 | 3 |
| **Soma** | **36** | **33** | **40** | **25** | **34** | **27** |

A opção **C** pontua mais por dois critérios (D8 e D5/D9) que **não são requisitos do MVP**, e seu custo (dois provedores, testes dobrados) aparece em D6 e na complexidade, que a nota não captura bem.

## 6. Recomendação

**Opção A: SQLite único (modo WAL)**, com mídia e armazenamento frio no sistema de arquivos, **mais um acesso a dados isolado por interface**, para permitir PostgreSQL no futuro sem reescrever o domínio (sem implementar agora).

Motivos:
1. Atende **zero instalação** e **integridade** juntos, com a melhor integração em .NET.
2. O **modelo de versões imutáveis com copy-on-write** (princípios 1 e 2) resolve snapshots, publicação e histórico **dentro do mesmo banco**, de forma barata. A Opção B perde exatamente essa vantagem.
3. A principal fraqueza, o **escritor único**, é tratável: o **estado ao vivo** (tokens, presença, rolagens) fica **em memória no servidor** (servidor autoritativo, RN-73) e é **persistido em lote**. As atualizações CRDT são gravadas em lotes pequenos. Para dezenas de usuários, isso é suficiente.
4. A importação de um objeto (RN-38) é uma **transação**: snapshot "antes", remoção e inserção do conteúdo do pacote, snapshot "depois". Em caso de falha, **rollback**.
5. PostgreSQL fica como **evolução** (Opção C) quando houver demanda real de nuvem em escala.

### Decisões associadas à recomendação
- **Acesso a dados:** **EF Core** (provedor SQLite) para o domínio e migrações, e **SQL direto (Dapper ou comandos ADO.NET)** nos caminhos críticos (log de atualizações CRDT, histórico). *(pendente de confirmação, ver seção 9)*
- **Migrações:** versionadas, aplicadas na partida, com **backup automático antes** (`VACUUM INTO`) e **recusa de iniciar** se falharem (RN-68). Testadas no CI com bancos de versões anteriores (RNF-25).
- **Busca:** **FTS5** com **índices separados** para `conteudo` e para `textoMestre`. Consultas filtradas por papel no servidor (RN-30).
- **Modo WAL** e **backups online**. Aviso na documentação: não colocar o arquivo em volume de rede.
- **Criptografia em repouso:** não no MVP. Avaliar SQLCipher depois, junto com a LGPD (RNF-08). Senhas e códigos já são guardados só como hash (RNF-04).

## 7. Esboço do modelo lógico

Simplificado e **conceitual**, só para orientar. As tabelas finais saem da implementação.

| Grupo | Tabelas |
|---|---|
| **Identidade** | `usuario`, `usuario_dados_pessoais`, `sessao_login`, `credencial_recuperacao` |
| **Conteúdo** | `mundo`, `mundo_dono`, `entidade` (identidade e tipo), `entidade_versao` (imutável), `documento_crdt` (um por campo de texto), `documento_atualizacao` (log), `documento_estado` (compactado), `vinculo`, `relacao`, `evento_linha_tempo`, `calendario`, `pasta`, `tag`, `entidade_tag` |
| **Campanha** | `campanha`, `campanha_mestre`, `participante`, `participante_personagem`, `permissao`, `campanha_entidade` (aponta para versão) |
| **Versionamento** | `snapshot`, `snapshot_item` (entidade → versão) |
| **Plugins** | `plugin`, `plugin_autorizacao`, `plugin_ativacao`, `plugin_dados` |
| **Mesa** | `sessao_jogo`, `mapa`, `estado_tokens`, `token`, `handout`, `ficha` (como entidade), `mensagem` e `rolagem` (sessão atual), `sessao_arquivo_frio` (índice) |
| **Mídia** | `midia` (hash, tamanho, texto alternativo, referências) |
| **Sistema** | `configuracao`, `versao_esquema`, `atualizacao_registro` |

**Armazenamento em disco** (pasta de dados do usuário):

```
dados/
  rpgfree.db              (SQLite, modo WAL)
  midia/ab/cd/<sha256>    (mídia endereçada por conteúdo)
  frio/<campanha>/<sessao>.zst   (chat e rolagens comprimidos)
  plugins/                (plugins instalados)
  backups/                (backups automáticos de migração e atualização)
```

## 8. Riscos e consequências

| ID | Risco | Mitigação |
|---|---|---|
| R-D1 | **Contenção de escrita** do SQLite com muitas atualizações CRDT. | Escrita em **lote**, estado ao vivo em memória, compactação periódica. Medir na PoC e no teste de carga (RNF-26). Plano: Opção C. |
| R-D2 | **Crescimento do log CRDT** sem compactação. | Compactar por limiar de tamanho ou tempo. Testes automáticos de compactação e restauração (gatilho 2 do ADR-001). |
| R-D3 | **Corrupção de arquivo** por queda de energia. | Modo WAL, `synchronous` adequado, backups automáticos, `PRAGMA integrity_check` na partida. |
| R-D4 | **Mídia órfã** ou perdida. | Contagem de referências, coleta periódica e verificação na importação. |
| R-D5 | **Vazamento do `textoMestre` pela busca ou exportação.** | Índices separados, testes de autorização (RNF-23), exportação filtrada por papel. |
| R-D6 | **Backup de instância grande.** | Pacote em `.zip` com manifesto e mídia por hash, deduplicada. |
| **Consequência** | O **modelo de versões imutáveis** é central e orienta o ADR-003 (compactação e geração de versões legíveis a partir do CRDT). | n/a |

## 9. Decisão

**Opção A: SQLite único (modo WAL)**, com mídia e armazenamento frio no sistema de arquivos. **PostgreSQL** fica como **evolução futura possível**, sem implementação no MVP.

Decisões associadas:
1. **Acesso a dados:** **EF Core** (provedor SQLite) para o domínio e as migrações, e **SQL direto** nos caminhos críticos (log de atualizações CRDT, histórico). O acesso é isolado por interface, para permitir outro provedor no futuro.
2. **Criptografia:** toda criptografia **não essencial** é adiada para **depois do MVP** (inclui criptografia em repouso do banco). Permanecem no MVP as proteções essenciais: senhas e códigos de recuperação só em hash (RNF-04), cookies e sessões seguras e verificação de assinatura nas atualizações.
3. **Retenção de versões (RN-108):**
   - A **versão mais recente** de cada entidade é mantida por **tempo indeterminado**.
   - As **versões antigas** são mantidas por **até X tempo** ou **até Y versões** serem criadas, o que ocorrer primeiro. As **mais antigas são apagadas primeiro**.
   - **X** (idade) e **Y** (quantidade) são **configurados pelo Administrador do sistema**. Os valores padrão são definidos no ADR-008.
   - **Versões referenciadas por snapshots** (manuais ou ainda vigentes) **não são apagadas** pela poda enquanto o snapshot existir, para não corromper o snapshot (ver pendência 1). Isso também vale para versões compartilhadas por copy-on-write com campanhas.
4. **Backup automático da instância (RN-109):** é **escolha do Administrador** (opt-in), com **pasta e frequência configuráveis**. Os backups obrigatórios antes de migração e de atualização continuam existindo, independentemente dessa opção.

## 10. Pendências

1. **Poda de versões e snapshots: RESOLVIDA (2026-11-29).** As regras abaixo foram **aceitas**:  (a) versões referenciadas por **snapshot manual** ficam protegidas enquanto o snapshot existir; (b) **snapshots automáticos** (antes de importação, atualização ou restauração) têm **retenção própria**, também definida pelo Administrador (padrão sugerido: curta, por exemplo 30 dias ou os 10 mais recentes); (c) ao apagar um snapshot, as versões que só ele referenciava passam a seguir a poda normal; (d) antes de uma poda grande, o sistema mostra quantas versões serão apagadas e pede confirmação (RN-108).
2. **Valores padrão de X e Y** e dos limites dos snapshots automáticos: definidos no **ADR-008**.
3. **Aviso ao Administrador** antes de uma poda grande (por exemplo, ao reduzir X ou Y): sugerido mostrar quantas versões serão apagadas e pedir confirmação.
4. **Poda e backups:** a poda não altera backups (`.zip`) já gerados.

### Perguntas originais (arquivadas)

1. **Confirma SQLite único** (Opção A) como armazenamento padrão, com PostgreSQL só como evolução futura?
2. **Acesso a dados:** aceita **EF Core + SQL direto nos caminhos críticos**, ou prefere só **Dapper/SQL** (mais controle, mais código) ou só EF Core?
3. **Criptografia em repouso:** adiar para depois do MVP, como proposto?
4. **Retenção de versões:** manter **todas** as versões para sempre ou limitar (por quantidade ou idade)? Isso entra nas metas do ADR-008.
5. **Backup automático da instância:** o sistema deve gerar backups automáticos periódicos (além dos pré-migração e pré-atualização)? Sugiro **opt-in**, com pasta configurável.
