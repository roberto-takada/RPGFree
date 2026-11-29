# ADR-002: Modelo de dados e armazenamento

- **Estado:** **Aceito** (2026-11-29)
- **Relacionado:** RN-23, RN-30, RN-38 a RN-42, RN-50, RN-59, RN-77, RN-98, RN-103, RN-106 a RN-109, RNF-04, RNF-08, RNF-11, RNF-12, RNF-25. Parte do [ADR-001](ADR-001-stack-e-empacotamento.md); influencia os ADR-003, ADR-004 e ADR-005.

## Contexto

É preciso persistir o [modelo de domínio](../03-modelo-de-dominio.md) com: **zero instalação** (RN-45), isolamento do `textoMestre` (RN-30), **documentos CRDT** com compactação, **histórico e snapshots baratos**, **publicação como snapshot independente**, importação que substitui só o objeto-alvo, **mídia deduplicada**, **armazenamento frio** do chat, **anonimização**, **migrações seguras** e, opcionalmente, nuvem. Escala de referência: dezenas de usuários por instância.

## Decisão

**SQLite único (modo WAL)**, com mídia e armazenamento frio no sistema de arquivos. **PostgreSQL** fica como **evolução futura**, sem implementação no MVP.

1. **Acesso a dados:** **EF Core** (provedor SQLite) para o domínio e as migrações, e **SQL direto** nos caminhos críticos (log CRDT, histórico), atrás de uma **interface** que permita outro provedor no futuro.
2. **Criptografia:** tudo o que **não é essencial** fica para depois do MVP (inclui criptografia em repouso do banco). Permanecem no MVP: senhas e códigos só em hash (RNF-04), sessões e cookies seguros, assinatura das atualizações.
3. **Retenção de versões (RN-108):** a mais recente é sempre mantida. As antigas ficam até **X dias** ou **Y versões**, as mais antigas apagadas primeiro, configurável pelo Administrador (padrões no [ADR-008](ADR-008-metas-numericas.md)). Regras de convivência com snapshots:
   - versões referenciadas por **snapshot manual** são **protegidas** enquanto o snapshot existir, e também as compartilhadas com campanhas por copy-on-write;
   - **snapshots automáticos** (antes de importação, atualização ou restauração) têm **retenção própria** (30 dias);
   - ao apagar um snapshot, as versões que só ele referenciava voltam à poda normal;
   - **antes de uma poda grande**, o sistema mostra quantas versões serão apagadas e pede confirmação.
4. **Backup automático da instância (RN-109):** **opt-in** do Administrador, com pasta e frequência configuráveis. Os backups obrigatórios pré-migração e pré-atualização continuam.

### Princípios de modelagem

1. **Versões imutáveis:** editar cria versão nova (agrupada por intervalo de edição, RN-77). Um **snapshot** é uma **lista de referências** (entidade → versão), não uma cópia.
2. **Publicação com copy-on-write:** a campanha aponta para as mesmas versões do mundo e só ganha versões próprias ao editar (RN-12, RN-55).
3. **CRDT em duas camadas:** **log de atualizações** (append-only) por documento mais **estados compactados**. As versões legíveis do histórico saem do estado.
4. **`conteudo` e `textoMestre` em registros e índices separados.** A busca textual (FTS5) mantém **índices distintos**, e o do `textoMestre` só é consultado por Mestres.
5. **Texto derivado** (simples) guardado para busca e vínculos, atualizado ao compactar.
6. **Mídia endereçada por conteúdo** (SHA-256), com contagem de referências e coleta de órfãs.
7. **Armazenamento frio por sessão de jogo:** chat e rolagens em **um arquivo comprimido por sessão**, com índice no banco (RN-103, RN-106).
8. **Anonimização por separação:** dados pessoais em tabela própria. A exclusão apaga essa tabela e deixa o `apelido` (RN-98, RN-100).
9. **Identificadores globais e estáveis** de entidade, iguais no mundo e na campanha.

### Esboço lógico e pasta de dados

| Grupo | Tabelas (conceituais) |
|---|---|
| Identidade | `usuario`, `usuario_dados_pessoais`, `sessao_login`, `credencial_recuperacao` |
| Conteúdo | `mundo`, `mundo_dono`, `entidade`, `entidade_versao`, `documento_crdt`, `documento_atualizacao`, `documento_estado`, `vinculo`, `relacao`, `evento_linha_tempo`, `calendario`, `pasta`, `tag` |
| Campanha | `campanha`, `campanha_mestre`, `participante`, `participante_personagem`, `permissao`, `campanha_entidade` |
| Versionamento | `snapshot`, `snapshot_item` |
| Plugins | `plugin`, `plugin_autorizacao`, `plugin_ativacao`, `plugin_dados` |
| Mesa | `sessao_jogo`, `mapa`, `estado_tokens`, `token`, `handout`, `mensagem`, `rolagem`, `sessao_arquivo_frio` |
| Mídia e sistema | `midia`, `configuracao`, `versao_esquema`, `atualizacao_registro` |

```
dados/
  rpgfree.db              (SQLite, modo WAL)
  midia/ab/cd/<sha256>    (mídia endereçada por conteúdo)
  frio/<campanha>/<sessao>.zst   (chat e rolagens comprimidos)
  plugins/   backups/
```

## Alternativas consideradas

| Opção | Resumo | Soma* | Por que não |
|---|---|:-:|---|
| **A. SQLite único** (escolhida) | Zero instalação, integridade, FTS5, ótimo suporte em .NET | 36 | n/a |
| B. SQLite por objeto | Backup e importação viram trocar um arquivo | 33 | Perde o copy-on-write entre arquivos e multiplica as migrações |
| C. SQLite + PostgreSQL | Caminho para a nuvem em escala | 40 | Dobra testes e migrações para um benefício que não é do MVP. **É a evolução** |
| D. LiteDB | Embarcado em .NET | 25 | Integridade e busca fracas, poucos mantenedores |
| E. PostgreSQL único | Robusto e concorrente | 34 | Exige instalar um servidor de banco (contra RN-45) |
| F. Chave-valor (RocksDB, LMDB) | Ótimo para logs CRDT | 27 | Integridade, busca e migrações seriam feitas à mão |

\*Notas 1 a 5 em nove critérios (zero instalação, integridade, backup, escrita, busca, migrações, suporte .NET, evolução, segurança). A opção C pontua por critérios que não são do MVP.

## Consequências e riscos

| Risco | Mitigação |
|---|---|
| **Contenção de escrita** do SQLite com muitas atualizações CRDT | Escrita em **lote**, estado ao vivo em memória (servidor autoritativo), compactação, teste de carga. Plano: opção C |
| **Crescimento do log CRDT** | Compactação por limiar, testes de convergência pós-compactação |
| **Corrupção por queda de energia** | WAL, backups automáticos, `integrity_check` na partida |
| **Mídia órfã ou perdida** | Contagem de referências, coleta periódica |
| **Vazamento do `textoMestre` por busca ou exportação** | Índices separados e testes de autorização (RNF-23) |

## Pendências

1. **Aviso antes de poda grande** e valores padrão de X e Y: definidos no ADR-008.
2. A poda **não altera** backups `.zip` já gerados.
3. **Criptografia em repouso** e **PostgreSQL**: depois do MVP.
