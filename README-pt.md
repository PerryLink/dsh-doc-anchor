# dsh-doc-anchor

**Transforme documentos PDF, HTML, LaTeX e Markdown em superfícies de evidência REP v1 localizáveis com snapshots imutáveis de bytes e texto.**

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]() [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

![dsh-doc-anchor real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-doc-anchor-tool-card-2026-12-13.png)

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **4,771** (2026-11-08 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-doc-anchor); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

## Visão geral

`dsh-doc-anchor` é a camada de extração de documento para evidência da família de plugins de pesquisa do DeepSeek Harness. Transforma arquivos locais PDF, HTML, LaTeX e Markdown em dois snapshots SHA-256 imutáveis (bytes originais e texto extraído), indexa âncoras de página, seção, tabela e parágrafo com deslocamentos exatos de caracteres e grava um registro de evidência **REP v1**.

Plugins posteriores como `dsh-claim-verify`, `dsh-cite-verify`, `dsh-statcheck` e `dsh-research-report` podem então citar coordenadas exatas do documento em vez de depender de resumos não verificados.

## Início rápido

Instale `dsh-research-core` e `dsh-doc-anchor` no seu perfil do DeepSeek Harness:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-doc-anchor
```

Execute `doc_anchor` em um arquivo local PDF, HTML, LaTeX ou Markdown, depois chame `doc_locate` para encontrar deslocamentos exatos de caractere/página para citações literais ou `doc_tables` para inspecionar tabelas estruturadas HTML/LaTeX.

## Recursos principais

- **Snapshots duplos imutáveis (`doc_anchor`)**: Calcula hash e armazena tanto os bytes originais do arquivo quanto a camada de texto extraída, gerando âncoras de página, título (`h1..h6`), tabela (`t.N`) e parágrafo (`para.N`) com deslocamentos exatos `charStart`/`charEnd`.
- **Localizador de citações exatas (`doc_locate`)**: Busca trechos literais no texto extraído salvo e mapeia ocorrências de volta para números de página PDF e intervalos exatos de caracteres.
- **Leitor de tabelas estruturadas (`doc_tables`)**: Analisa estruturas HTML `<table>` e LaTeX `tabular` com precisão; avisa explicitamente em PDFs em vez de inventar grades reconstruídas.
- **Armazenamento autônomo ou compartilhado**: Grava automaticamente em `ctx.researchEvidence` quando montado, ou recorre a um `EvidenceStore` local `.doc-anchor`.

## Como funciona

![dsh-doc-anchor extraction and anchoring flow](docs/assets/dsh-doc-anchor-flow-v5-light.svg)

1. `doc_anchor` valida a contenção de caminho dentro de `workspaceRoot`, verifica limites de bytes/páginas/caracteres e extrai texto bruto de PDF, HTML, LaTeX ou Markdown.
2. Os bytes originais e o texto extraído recebem hash em snapshots imutáveis, e as âncoras estruturais são indexadas em um registro REP v1.
3. `doc_locate` e `doc_tables` leem diretamente dos snapshots salvos para que toda citação ou referência de tabela permaneça verificável deterministicamente.

## Comandos, ferramentas e interface

| Ferramenta | Finalidade |
| --- | --- |
| `doc_anchor` | Extrai texto, armazena snapshots de bytes e texto e cria âncoras de página/seção/tabela/parágrafo com registros REP v1 |
| `doc_locate` | Localiza citações literais em snapshots de texto salvos com intervalos exatos de caracteres e páginas PDF |
| `doc_tables` | Extrai grades estruturadas HTML `<table>` e LaTeX `tabular` de documentos ancorados |

## Configuração

Limites de bytes/páginas/caracteres, backends PDF externos opcionais (`builtin`, `pdftotext`, `command`) e esquemas completos de parâmetros estão documentados em [docs/configuration.md](docs/configuration.md).

## Limites de segurança, permissões e limitações conhecidas

- **Contenção estrita de caminho e zero arquivos compactados**: Rejeita traversal de caminhos e escapes por symlink fora de `workspaceRoot`; rejeita formatos compactados (DOCX, ODT, EPUB, ZIP) pelo nome para não descompactar nada.
- **Sem execução de documentos**: Remove `<script>`/`<style>` em HTML, nunca expande macros LaTeX e nunca segue diretivas `\input`.
- **Sem OCR integrado nem reconstrução de tabelas PDF**: PDFs digitalizados retornam `PARSE_FAILED` explícito (há suporte opcional a backend externo `pdftotext`/`command`); extração de tabelas PDF retorna vazio com aviso em vez de adivinhar.

## Compatibilidade

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1` · Node.js `>=24.9.0 <25 || >=26.13.1` · OS: Windows / macOS / Linux · License: Apache-2.0
<!-- automd:compat -->

## Extensões e uso avançado

- **Extração externa de PDF**: Configure `pdf.backend: "pdftotext"` ou `pdf.backend: "command"` com um modelo argv explícito `{input}` (sem shell) via `ctx.subprocess` para PDFs complexos.
- **Verificação posterior**: Passe o `evidenceId` retornado diretamente para `dsh-claim-verify` (`claim_bind`) ou `dsh-statcheck`.

## Perguntas frequentes

**O `doc_anchor` resume ou traduz documentos?**
Não. Ele extrai a camada de texto bruto e coordenadas exatas para que a verificação posterior continue reproduzível em nível de byte.

**O que acontece se um PDF exceder `maxPages` (padrão 500)?**
A ferramenta falha explicitamente com `PAGE_LIMIT` em vez de truncar o documento silenciosamente.

## Ecossistema e interoperabilidade

`dsh-doc-anchor` faz parte do `dsh-research-pack` e atua como camada principal de ingestão documental para `dsh-research-core` e plugins de pesquisa irmãos. Veja todos os 99 plugins em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```bash
pnpm install
pnpm test
pnpm build
```

Licenciado sob a [Licença Apache-2.0](LICENSE). Plugin comunitário, não afiliado à DeepSeek.

<!-- automd:footer -->
