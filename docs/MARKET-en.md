# dsh-doc-anchor (Document Evidence Anchors)

The document-to-evidence extraction layer for the DeepSeek Harness research plugin family: turns local PDF, HTML, LaTeX, and Markdown files into immutable SHA-256 byte and text snapshots with page, section, table, and paragraph anchors and **REP v1** evidence records.

![dsh-doc-anchor tool card](assets/dsh-doc-anchor-tool-card-2026-12-13.png)

## Who It Is For

- **Auditable research citations**: Supply exact PDF page numbers and character offsets to `dsh-claim-verify`, `dsh-statcheck`, and `dsh-research-report`.
- **Exact quote lookup & table extraction**: Search stored snapshots verbatim and extract structured HTML `<table>` and LaTeX `tabular` grids without guessing PDF tables.

## Key Tools

- **`doc_anchor`**: Validates `workspaceRoot` containment and byte/page/char caps, stores dual immutable snapshots, and builds structural anchors + REP v1 records.
- **`doc_locate`**: Locates verbatim quotes in stored text snapshots with exact character spans and PDF page numbers.
- **`doc_tables`**: Parses HTML `<table>` and LaTeX `tabular` grids cleanly (warns on PDFs rather than reconstructing grids).

## Workflow

![dsh-doc-anchor extraction and anchoring flow](assets/dsh-doc-anchor-flow-v5-light.svg)

## Installation & Configuration

```bash
dsh plugin --profile <name> add dsh-research-core dsh-doc-anchor
```

See `docs/configuration.md` for caps, optional external PDF backends (`builtin`, `pdftotext`, `command`), and full schemas.

## Security Boundary & Compatibility

- **Strict containment & zero archives**: Rejects path traversal, symlink escapes, and archive formats (DOCX, ODT, EPUB, ZIP).
- **No document execution**: Strips HTML `<script>`/`<style>`, never expands LaTeX macros or `\input`; fails loudly on scanned PDFs (`PARSE_FAILED`) or oversized PDFs (`PAGE_LIMIT`).
- **Compatibility**: DSH `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node `^24.22.3 || >=26.13.1` · Apache-2.0.
