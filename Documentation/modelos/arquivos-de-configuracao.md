# Modelo: arquivos de configuração do repositório

> Rascunhos dos arquivos de raiz da [organização dos repositórios](../01-engenharia-de-software/repositorios.md) (D8 e D9). **Ajuste as versões** (SDK, Node, pacotes) para as **vigentes** quando criar o projeto.

## .editorconfig

```ini
root = true

[*]
charset = utf-8
end_of_line = lf
insert_final_newline = true
trim_trailing_whitespace = true
indent_style = space
indent_size = 2

[*.{cs,csproj,props,targets,sln}]
indent_size = 4

[*.md]
trim_trailing_whitespace = false

# Regras do .NET (ajustar quando houver código)
[*.cs]
dotnet_sort_system_directives_first = true
csharp_style_namespace_declarations = file_scoped:warning
dotnet_diagnostic.IDE0005.severity = warning
```

## .gitattributes

```
* text=auto eol=lf
*.sln text eol=crlf
*.png binary
*.jpg binary
*.webp binary
*.zip binary
*.woff2 binary
```

## global.json

```json
{
  "sdk": {
    "version": "[VERSÃO DO .NET SDK VIGENTE, POR EXEMPLO 9.0.x]",
    "rollForward": "latestFeature"
  }
}
```

## .nvmrc

```
[VERSÃO LTS DO NODE VIGENTE]
```

## Directory.Packages.props (Central Package Management)

```xml
<Project>
  <PropertyGroup>
    <ManagePackageVersionsCentrally>true</ManagePackageVersionsCentrally>
    <RestorePackagesWithLockFile>true</RestorePackagesWithLockFile>
  </PropertyGroup>
  <ItemGroup>
    <!-- Versões fixadas aqui. Cada projeto referencia o pacote sem versão. -->
    <!-- <PackageVersion Include="NomeDoPacote" Version="x.y.z" /> -->
  </ItemGroup>
</Project>
```

## Directory.Build.props (comum aos projetos .NET)

```xml
<Project>
  <PropertyGroup>
    <Nullable>enable</Nullable>
    <ImplicitUsings>enable</ImplicitUsings>
    <TreatWarningsAsErrors>true</TreatWarningsAsErrors>
    <EnableNETAnalyzers>true</EnableNETAnalyzers>
    <AnalysisMode>Recommended</AnalysisMode>
    <Authors>Contribuidores do RPGFree</Authors>
    <Copyright>Contribuidores do RPGFree</Copyright>
    <PackageLicenseExpression>GPL-3.0-or-later</PackageLicenseExpression>
  </PropertyGroup>
</Project>
```

## .gitignore (pontos de atenção)

Use o modelo **.NET** e o do **Node** do GitHub como base, e acrescente:

```
# Dados locais do RPGFree em desenvolvimento
/data/
*.db
*.db-wal
*.db-shm

# Resultados de testes e cobertura
/coverage/
/tests/**/playwright-report/
/tests/Load/resultados/

# Segredos
.env
*.pfx
*.key
```

## Cabeçalhos SPDX (REUSE)

Todo arquivo de código leva o cabeçalho abaixo. Para arquivos que não aceitam comentário, use `REUSE.toml`.

**C#:**

```csharp
// SPDX-FileCopyrightText: 2026 Contribuidores do RPGFree
// SPDX-License-Identifier: GPL-3.0-or-later
```

**TypeScript:**

```ts
// SPDX-FileCopyrightText: 2026 Contribuidores do RPGFree
// SPDX-License-Identifier: GPL-3.0-or-later
```

**Markdown:**

```markdown
<!--
SPDX-FileCopyrightText: 2026 Contribuidores do RPGFree
SPDX-License-Identifier: CC-BY-SA-4.0
-->
```

### REUSE.toml (exceções e licenças por pasta)

```toml
version = 1

[[annotations]]
path = "schemas/**"
precedence = "aggregate"
SPDX-FileCopyrightText = "2026 Contribuidores do RPGFree"
SPDX-License-Identifier = "MIT"

[[annotations]]
path = ["Documentation/**", "README.md"]
precedence = "aggregate"
SPDX-FileCopyrightText = "2026 Contribuidores do RPGFree"
SPDX-License-Identifier = "CC-BY-SA-4.0"

[[annotations]]
path = ["package-lock.json", "**/package-lock.json", "**/packages.lock.json"]
precedence = "aggregate"
SPDX-FileCopyrightText = "2026 Contribuidores do RPGFree"
SPDX-License-Identifier = "CC0-1.0"
```

> **Atenção:** a **titularidade** do copyright ("Contribuidores do RPGFree" ou o seu nome) e as licenças da **documentação** e dos **esquemas** dependem da **consulta jurídica** (P-13, perguntas 11, 10 e 17). Use um texto **provisório** e revise depois. A sintaxe do `REUSE.toml` **muda entre versões** da ferramenta: confira a documentação atual em <https://reuse.software>.

## LICENSES/

Baixe os textos SPDX oficiais com a ferramenta REUSE (`reuse download --all`) para `LICENSES/`. Devem existir ao menos: `GPL-3.0-or-later.txt`, `MIT.txt`, `CC-BY-SA-4.0.txt`, `CC0-1.0.txt`. O arquivo `LICENSE` da raiz contém o texto da **GPL-3.0**.
