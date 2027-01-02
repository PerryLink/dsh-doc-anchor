# dsh-doc-anchor

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Turn PDF, HTML, LaTeX, and Markdown documents into locatable REP v1 evidence surfaces with immutable byte and text snapshots.**

- **Compatibility**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node.js `^24.22.3 || >=26.13.1` · OS: Windows / macOS / Linux · License: Apache-2.0

![dsh-doc-anchor real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-doc-anchor-tool-card-2026-12-13.png)

## Overview

`dsh-doc-anchor` is the document-to-evidence extraction layer of the DeepSeek Harness research plugin family. It turns local PDF, HTML, LaTeX, and Markdown files into two immutable SHA-256 snapshots (original bytes and extracted text), indexes page, section, table, and paragraph anchors with exact character offsets, and writes a **REP v1** evidence record.

Downstream plugins such as `dsh-claim-verify`, `dsh-cite-verify`, `dsh-statcheck`, and `dsh-research-report` can then cite exact document coordinates instead of relying on unverified summaries.

## Quick Start

Install `dsh-research-core` and `dsh-doc-anchor` into your DeepSeek Harness profile:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-doc-anchor
```

Run `doc_anchor` on `./paper.pdf` to build REP v1 anchors, locate verbatim quotes with `doc_locate`, or extract structured HTML/LaTeX grids with `doc_tables`.

## Core Capabilities

- **Dual Immutable Snapshots (`doc_anchor`)**: Hashes and stores original file bytes and extracted text, generating page, heading (`h1..h6`), table (`t.N`), and paragraph (`para.N`) anchors with exact `charStart`/`charEnd` offsets.
- **Exact Quote Locator (`doc_locate`)**: Searches stored extracted text verbatim and maps hits back to PDF page numbers and exact character ranges.
- **Structured Table Reader (`doc_tables`)**: Parses HTML `<table>` and LaTeX `tabular` structures cleanly; warns on PDFs rather than guessing reconstructed grids.
- **Standalone or Shared Store**: Writes to `ctx.researchEvidence` when mounted or falls back to a local `.doc-anchor` `EvidenceStore`.

## How It Works

![dsh-doc-anchor extraction and anchoring flow](docs/assets/dsh-doc-anchor-flow-v5-light.svg)

1. `doc_anchor` enforces `workspaceRoot` containment and byte/page/character caps, then extracts text from PDF, HTML, LaTeX, or Markdown.
2. Original bytes and extracted text are hashed into immutable snapshots, and structural anchors are indexed into a REP v1 record.
3. `doc_locate` and `doc_tables` read directly from stored snapshots so every quote or table reference stays deterministically verifiable.

## Commands, Tools & UI

| Tool | Purpose |
| :--- | :--- |
| `doc_anchor` | Extracts text, stores byte and text snapshots, and builds page/section/table/paragraph anchors with REP v1 records |
| `doc_locate` | Locates verbatim quotes in stored text snapshots with exact character ranges and PDF page numbers |
| `doc_tables` | Extracts structured HTML `<table>` and LaTeX `tabular` grids from anchored documents |

## Configuration

Byte/page/character caps, optional external PDF backends (`builtin`, `pdftotext`, `command`), and full tool schemas are documented in [docs/configuration.md](docs/configuration.md).

## Security Boundaries, Permissions & Known Limitations

- **Strict path containment & zero archives**: Rejects path traversal and symlink escapes outside `workspaceRoot`; rejects archive formats (DOCX, ODT, EPUB, ZIP) so nothing is unpacked.
- **No document execution**: Strips HTML `<script>`/`<style>`, never expands LaTeX macros, and never follows `\input` directives.
- **No bundled OCR or PDF table reconstruction**: Scanned PDFs return explicit `PARSE_FAILED`; PDF table extraction returns empty with a warning instead of guessing.

## Compatibility

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node.js `^24.22.3 || >=26.13.1` · OS: Windows / macOS / Linux · License: Apache-2.0.

## Extensions & Advanced Usage

- **External PDF extraction**: Configure `pdf.backend: "pdftotext"` or `"command"` with an explicit `{input}` argv template (no shell) via `ctx.subprocess`.
- **Downstream verification**: Pass the returned `evidenceId` directly into `dsh-claim-verify` (`claim_bind`) or `dsh-statcheck`.

## FAQ

- **Does `doc_anchor` summarize or translate documents?** No. It extracts raw text and exact coordinates so verification stays byte-reproducible.
- **What happens if a PDF exceeds `maxPages` (default 500)?** It fails loudly with `PAGE_LIMIT` rather than silently truncating.

## Ecosystem & Interoperability

`dsh-doc-anchor` is bundled in `dsh-research-pack` and serves as the primary document ingestion layer for `dsh-research-core` and sibling research plugins. See [docs/family.md](docs/family.md).

## Development & License

```bash
pnpm install
pnpm test
pnpm build
```

Licensed under the [Apache-2.0 License](LICENSE). Community plugin, not affiliated with DeepSeek.
