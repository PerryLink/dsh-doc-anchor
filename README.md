# dsh-doc-anchor

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Turn PDF, HTML, LaTeX, and Markdown documents into locatable REP v1 evidence surfaces with immutable byte and text snapshots.**

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E24.22.3%20%7C%7C%20%3E%3D26.13.1-339933?style=flat-square&labelColor=2B3245)](package.json) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

![dsh-doc-anchor real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-doc-anchor-tool-card-2026-12-13.png)

<!-- automd:npm-downloads -->
> npm 累计下载量：**4,771**（2026-11-08 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-doc-anchor)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->


### Try This First

> Run `doc_anchor` on `./paper.pdf` to build immutable REP v1 anchors, then locate quotes with `doc_locate`.

## Overview

`dsh-doc-anchor` is the document-to-evidence extraction layer of the DeepSeek Harness research plugin family. It turns local PDF, HTML, LaTeX, and Markdown files into two immutable SHA-256 snapshots (original bytes and extracted text), indexes page, section, table, and paragraph anchors with exact character offsets, and writes a **REP v1** evidence record.

Downstream plugins such as `dsh-claim-verify`, `dsh-cite-verify`, `dsh-statcheck`, and `dsh-research-report` can then cite exact document coordinates instead of relying on unverified summaries.

## Quick Start

Install `dsh-research-core` and `dsh-doc-anchor` into your DeepSeek Harness profile:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-doc-anchor
```

Try a first prompt in chat: `Use doc_anchor on ./paper.pdf to build REP v1 anchors, then run doc_locate for "Methods"`. You can also call `doc_tables` to inspect structured HTML or LaTeX tables.

## Core Capabilities

- **Dual Immutable Snapshots (`doc_anchor`)**: Hashes and stores both the original file bytes and the extracted text layer, generating page, heading (`h1..h6`), table (`t.N`), and paragraph (`para.N`) anchors with exact `charStart`/`charEnd` offsets.
- **Exact Quote Locator (`doc_locate`)**: Searches stored extracted text verbatim and maps hits back to PDF page numbers and exact character ranges.
- **Structured Table Reader (`doc_tables`)**: Parses HTML `<table>` and LaTeX `tabular` structures cleanly; explicitly warns on PDFs instead of inventing reconstructed grids.
- **Standalone or Shared Store**: Automatically writes to `ctx.researchEvidence` when mounted, or falls back to a local `.doc-anchor` `EvidenceStore`.

## How It Works

![dsh-doc-anchor extraction and anchoring flow](docs/assets/dsh-doc-anchor-flow-v5-light.svg)

1. `doc_anchor` validates path containment inside `workspaceRoot`, checks byte/page/character caps, and extracts raw text from PDF, HTML, LaTeX, or Markdown.
2. Original bytes and extracted text are hashed into immutable snapshots, and structural anchors are indexed into a REP v1 record.
3. `doc_locate` and `doc_tables` read directly from the stored snapshots so every quote or table reference remains deterministically verifiable.

## Commands, Tools & UI

| Tool | Purpose |
| --- | --- |
| `doc_anchor` | Extracts text, stores byte and text snapshots, and builds page/section/table/paragraph anchors with REP v1 records |
| `doc_locate` | Locates verbatim quotes in stored text snapshots with exact character ranges and PDF page numbers |
| `doc_tables` | Extracts structured HTML `<table>` and LaTeX `tabular` grids from anchored documents |

## Configuration

Byte/page/character caps, optional external PDF backends (`builtin`, `pdftotext`, `command`), and full tool parameter schemas are documented in [docs/configuration.md](docs/configuration.md).

## Security Boundaries, Permissions & Known Limitations

- **Strict path containment & zero archives**: Rejects path traversal and symlink escapes outside `workspaceRoot`; rejects archive formats (DOCX, ODT, EPUB, ZIP) by name so nothing is unpacked.
- **No document execution**: Strips HTML `<script>`/`<style>`, never expands LaTeX macros, and never follows `\input` directives.
- **No bundled OCR or PDF table reconstruction**: Scanned PDFs return an explicit `PARSE_FAILED` (optional external `pdftotext`/`command` backend supported); PDF table extraction returns empty with a warning rather than guessing.

## Compatibility

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node.js `^24.22.3 || >=26.13.1` · OS: Windows / macOS / Linux · License: Apache-2.0
<!-- /automd:compat -->

## Extensions & Advanced Usage

- **External PDF extraction**: Configure `pdf.backend: "pdftotext"` or `pdf.backend: "command"` with an explicit `{input}` argv template (no shell) via `ctx.subprocess` for complex PDFs.
- **Downstream verification**: Pass the returned `evidenceId` directly into `dsh-claim-verify` (`claim_bind`) or `dsh-statcheck`.

## FAQ

**Does `doc_anchor` summarize or translate documents?**
No. It extracts the raw text layer and exact coordinates so downstream verification stays byte-reproducible.

**What happens if a PDF exceeds `maxPages` (default 500)?**
The tool fails loudly with `PAGE_LIMIT` rather than silently truncating the document.

## Ecosystem & Interoperability

`dsh-doc-anchor` is bundled in `dsh-research-pack` and serves as the primary document ingestion layer for `dsh-research-core` and sibling research plugins. See all 99 plugins in [docs/family.md](docs/family.md).

## Development & License

```bash
pnpm install
pnpm test
pnpm build
```

Licensed under the [Apache-2.0 License](LICENSE). Community plugin, not affiliated with DeepSeek.

<!-- automd:footer -->

### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。
<!-- /automd:footer -->
