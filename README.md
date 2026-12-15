<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-doc-anchor/main/docs/assets/dsh-doc-anchor-tool-card-2026-12-13.png" width="100%" alt="dsh-doc-anchor real tool-result card: the doc_anchor call expanded in the DeepSeek Harness Web UI, showing its input arguments and the tool's genuine PDF anchoring result (2 pages / 74 chars / 2 page anchors; the sha256 of the two immutable snapshots — original bytes and extracted text — the REP evidence id and record path, plus two font warnings from the built-in extractor; the same turn's doc_locate maps fatigue to page 2, chars 53–60)">

<sub>Real screenshot (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): the Web UI rendering of the <code>doc_anchor</code> tool result — the input is the repo's `test/fixtures/two-pages.pdf` and the output is the tool's genuine PDF anchoring result (2 pages / 74 chars / 2 page anchors; the sha256 of the two immutable snapshots — original bytes and extracted text — the REP evidence id and record path, plus two font warnings from the built-in extractor; the same turn's doc_locate maps fatigue to page 2, chars 53–60). The session is a fixture built from the real tool output and loaded by the host, not a mockup.</sub>

# dsh-doc-anchor

Current version `0.2.18`.

**Turn PDF / HTML / LaTeX / Markdown documents into locatable evidence surfaces for DeepSeek Harness.**

*No reader, no renderer, no translation — just coordinates, immutable snapshots, and an evidence record anyone can re-check.*

[简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]()
[![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

</div>

---

## What it does

`dsh-doc-anchor` is the **PDF/HTML/LaTeX → evidence** step of the research plugin family. It answers one question: *where exactly in this document does that text live?*

- Two immutable snapshots per document: the **original bytes** and the **extracted text**.
- Locators into the extracted text: **page ranges** (PDF), **sections** (headings), **tables**, **paragraphs**, plus exact char offsets.
- A **REP v1 evidence record** (`@perrylink/dsh-research-core`) so `claim-check`, `cite-verify`, `statcheck` and `research-report` can cite the document without trusting a summary.
- Optional helpers: `doc_locate` (find a verbatim quote), `doc_tables` (read table grids back).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-doc-anchor/main/docs/assets/dsh-doc-anchor-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-doc-anchor/main/docs/assets/dsh-doc-anchor-flow-v5-light.svg" width="100%" alt="dsh-doc-anchor structure: a PDF, HTML, LaTeX or Markdown document is extracted into text and blocks, anchored as page, section, table and paragraph locators with exact character offsets, and sealed into a REP v1 evidence record whose snapshots doc_locate and doc_tables read back">
</picture>

*Structure: extract → anchor → record; `doc_anchor` returns the locators, and `doc_locate` / `doc_tables` read the stored snapshots back. The token labels inside the diagram are the real extractor, runtime and tool names, so the same picture serves all five languages.*

The README hero is now a **real tool-result-card screenshot**, `docs/assets/dsh-doc-anchor-tool-card-2026-12-13.png`: `doc_anchor` was run for real on the repo's `test/fixtures/two-pages.pdf` (locally executing `tool.execute()` + `tool.output.render()`; inputs and provider answers come from the repo's test fixtures or bundled resources, and the input construction is recorded in the neighbouring `capture.json`); its output was turned by `make-session.mjs` into a host-validated v4 session fixture, rendered by the DSH dsh-v0.3.0-rc.1 Web UI in an isolated `DSH_HOME`, and captured with Playwright (2026-12-13; capture pipeline: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)). The generated older hero, flow and demo images stay in `docs/assets/` for external links and remain illustrative mockups.

## What it does not do

- **No bundled OCR.** A scanned PDF fails with an explicit `parse_failed`; an optional external backend (`pdf.backend: pdftotext | command`) can run a caller-provided extractor, but no binary is bundled and failures stay loud.
- **No PDF table reconstruction.** `doc_tables` says so instead of inventing a grid.
- **No rendering, reading, translating or summarising.** Extracted text is the raw text layer, normalized only in whitespace.
- **No document execution.** `<script>`/`<style>` are dropped, LaTeX macros are never expanded, `\input` files are not followed.
- **No archives.** DOCX/ODT/EPUB/ZIP are rejected by name — nothing is unpacked, so zip bombs have no surface.

## Compatibility

| | |
|---|---|
| DeepSeek Harness | `dsh-v0.3.0-rc.1` (verified 2026-12-12); `engines.dsh`: `>=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0`; DSH peer package ranges are in `package.json`. |
| Node | `^22.19.0 \|\| >=24.9.0` (tested on `24.22.1`), ESM only |
| Peers | `@perrylink/dsh-research-core ^0.1.0` (shared protocol), `@deepseek-ai/cordis ^4.0.5-alpha.1 || ~4.2.0-alpha.4`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 || ~3.20.0-alpha.4` |
| Runtime dependencies | **zero** |

The REP core package is a **required peer** (it is the shared protocol, not a sibling feature plugin). Install both:

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-doc-anchor
dsh --profile <name> --dump-config | grep -E "dsh-research-core|dsh-doc-anchor"
dsh plugin --profile <name> remove dsh-doc-anchor
```

When `ctx.researchEvidence` is mounted, evidence goes into that store; otherwise the plugin creates its own `EvidenceStore` under `root`, so it also works alone.

## Tools

### `doc_anchor`

Takes `path` **or** `content`.

| Parameter | Type | Notes |
|---|---|---|
| `path` | string | workspace-relative or absolute; must stay inside `workspaceRoot` (traversal + symlink escapes rejected) |
| `content` | string | inline document text (mutually exclusive with `path`) |
| `name` | string | file name for media-type detection with inline content |
| `mediaType` | enum | `application/pdf` · `text/html` · `text/x-latex` · `text/markdown` · `text/plain` |
| `title` | string | evidence title (defaults to the file name) |
| `persist` | boolean | `false` = dry run, no snapshots and no record |
| `maxAnchors` | integer | per-call cap (hard cap 500, REP v1) |

Returns `{ ok, evidenceId, snapshotId, textSnapshotId, mediaType, pages, chars, anchorCount, truncated, anchors[], tableCount, warnings[], injectionSuspected, recordPath }`.

**Anchors index into `textSnapshotId`.** `kind` is `page` (with `page`), `section` (with `label: h1..h6`), `table` (with `value: t.N`), or `paragraph` (with `value: para.N`); every anchor carries `charStart`/`charEnd`.

### `doc_locate`

`{ query, evidenceId?, textSnapshotId?, maxResults?, ignoreCase? }` → `{ ok, count, hits[{charStart, charEnd, quote, page?}] }`.
Exact match against the extracted text; `evidenceId` also maps hits to PDF pages. Zero hits is a normal answer.

### `doc_tables`

`{ evidenceId, maxRows? }` or `{ path, maxRows? }` → `{ ok, count, tables[{index, source, header?, rows, rowsTruncated, charStart, charEnd}], warnings[] }`.
HTML `<table>` and LaTeX `tabular` are parsed structurally; PDF tables report empty with a warning.

### Error codes

`INVALID_INPUT` · `NOT_FOUND` · `NOT_A_FILE` · `PATH_ESCAPE` · `TOO_LARGE` · `PAGE_LIMIT` · `UNSUPPORTED_TYPE` · `PARSE_FAILED` · `EMPTY_DOCUMENT` · `STORE_ERROR` · `EVIDENCE_UNKNOWN`

Every failure is a normalised `{ ok: false, error: { code, message } }` — no exception reaches the model.

## Configuration

| Key | Default | Meaning |
|---|---|---|
| `enabled` | `true` | `false` mounts no tools |
| `root` | `.doc-anchor` | store + records root (workspace-relative) |
| `workspaceRoot` | `process.cwd()` | document paths must resolve inside it |
| `maxBytes` | `104857600` | per-document byte cap (100 MiB) |
| `maxPages` | `500` | PDF page cap — exceeding fails, never truncates |
| `maxChars` | `5000000` | extracted-character cap — exceeding fails |
| `maxAnchors` | `500` | per-document anchor cap (schema hard cap 500) |
| `pdf.backend` | `builtin` | `builtin` (text layer), `pdftotext`, or `command` (external, via `ctx.subprocess`) |
| `pdf.command` | — | argv for `command`; must contain `{input}` (no shell) |
| `pdf.timeoutMs` / `pdf.maxOutputBytes` | `30000` / `20971520` | external invocation caps |
| `recordDir` | `anchors` | per-document REP records under `<root>` |
| `persist` | `true` | write snapshots + records |

Invalid values fail loud at mount (e.g. `maxAnchors > 500`, `recordDir` containing `..`).

## Security boundaries

- **Path safety**: `path` is resolved against the workspace, then `realpath`-checked; `..`, absolute paths outside, and symlinks pointing outside are rejected with `PATH_ESCAPE`.
- **Size/time**: byte, page and character caps are enforced before/while parsing; over-limit input fails instead of being truncated.
- **Untrusted content**: documents are data. Scripts/styles/iframes are dropped, LaTeX is never expanded, and instruction-like text raises `prompt_injection_suspected` (bounded, metadata-only warning) without changing behaviour.
- **No network**: the plugin never fetches a URL. Remote capture belongs to `dsh-cite-verify` / `dsh-research-report`.
- **No execution**: no PDF JavaScript, no macros, no external references, no archive extraction.

## Known limitations (v0.1)

- **Scanned PDFs** have no text layer → `PARSE_FAILED` with the built-in backend. The optional external backend is the explicit escape hatch; it is never bundled and its failures are reported, not silently degraded.
- **PDF object streams and incremental updates** are read in file order (`/ObjStm` is supported and a later redefinition wins); unsupported stream filters, encrypted files and malformed object streams fail with a diagnostic instead of silently returning truncated text. External PDF output is also subject to `maxPages` and `maxChars`.
- **Whole-document buffering.** A document (including a PDF) is read into memory before parsing, bounded by `maxBytes` (default 100 MiB); parsing is not streaming.
- **No full xref/Extends traversal.** Object streams and incremental updates are read in file order; a complete cross-reference table or `/Extends` chain is not reconstructed, so unusual PDFs may fail with a parse diagnostic.
- **Verified:** 2026-11-10, poppler `pdftotext` 24.02.0 on Ubuntu 24.04, both `pdftotext` and `command` backends, a two-page synthetic PDF → `p.1`/`p.2` page anchors, and a no-text PDF fails closed. OCR itself was not tested (no OCR binary was installed; none is bundled).
- **CID fonts without `ToUnicode`** render as replacement characters; a warning is emitted per page.
- **PDF tables** are not reconstructed.
- **HTML** is tag-scanned, not a full HTML5 parser; malformed markup degrades gracefully but may lose nested structure.
- **LaTeX** is a structural scanner: `\input` is not followed, custom macros are not expanded, and only common text commands are flattened.
- **`.docx` / archives** are rejected by design.

## Evaluation

![dsh-doc-anchor evaluation: the real test suite in this checkout — 59 tests passed across extraction, runtime, tool surface and package contract, with the five external pdftotext integration tests skipped](https://raw.githubusercontent.com/PerryLink/dsh-doc-anchor/main/docs/assets/dsh-doc-anchor-demo.gif)

*Illustrative mockup — frames rendered from the real command output; not a screenshot.*

*Animated: the real `pnpm test` run in this checkout (re-run 2026-11-21). The five external-`pdftotext` integration tests are skipped because that binary is not installed here; the built-in path is what the rest of the suite covers.*

- **59 tests / 6 files**: extraction (text, markdown, HTML, LaTeX, PDF incl. FlateDecode, ToUnicode CMap, multi-page offsets, encrypted, page cap, scans, HTML offsets when a document starts with a block tag), runtime (path escapes, symlink escape, size cap, persist=false, records, anchor-cap truncation boundary and validation, re-anchoring without an evidence conflict, Unicode case-insensitive locate offsets), tools (schemas, success/failure renders, end-to-end locate/tables, unsupported `doc_tables` input), package contract.
- **Synthetic PDF fixtures** are built in tests (`test/fixtures/make-pdf.ts`) — no copyrighted PDF is committed, and "real-world PDF corpus" is an explicit gap rather than a claimed result.
- **No precision/recall numbers** are claimed for this plugin; it is infrastructure. Detector metrics belong to `dsh-cite-verify` / `dsh-claim-check` / `dsh-statcheck`.

## Development

```sh
pnpm install
pnpm run typecheck
pnpm test
pnpm run build
pnpm run verify:package
```

## License

Apache-2.0. No third-party runtime code.

## Family & thanks

<details>
<summary>Expand all plugins</summary>

| Plugin | Status |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 FROZEN — see the repo README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRED — see the repo README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 FROZEN — see the repo README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 FROZEN — see the repo README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 FROZEN — see the repo README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 FROZEN — see the repo README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 FROZEN — see the repo README |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 FROZEN — see the repo README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 FROZEN — see the repo README |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 FROZEN — see the repo README |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 FROZEN — see the repo README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 FROZEN — see the repo README |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRED — see the repo README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRED — see the repo README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
