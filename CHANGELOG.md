# Changelog

## [Unreleased]

## [0.2.32] - 2027-01-02

- Docs: standardize the 11-language READMEs, market docs, and documentation gate.
- Release: patch version bump.

## [0.2.31] - 2026-12-27

- Compatibility: support DeepSeek Harness `0.4.0-rc.1` and Node `>=24.9.0 <25 || >=26.13.1`.

## [0.2.30] - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## [0.2.29] - 2026-12-23

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.2.28] - 2026-12-22

- Migrate peer/dev dependency from scoped `@perrylink/dsh-research-core` to bare `dsh-research-core`.

## [0.2.27] - 2026-12-21

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.2.26] - 2026-12-20

### Fixed

- **The token fallback now leaves the release run green.** Marked the OIDC publish step `continue-on-error: true`; when OIDC fails, the guarded NPM_TOKEN fallback runs and determines the job result. Primary OIDC publishing was already used by the preceding release; no runtime code or dependency changes.

## [0.2.25] - 2026-12-20

### Fixed

- **NPM_TOKEN fallback now runs after a failed OIDC step.** Added `failure()` to the fallback condition (`if: failure() && steps.publish-oidc.outcome == 'failure'`). Primary OIDC publishing was already used by the preceding release; no runtime code or dependency changes.

## [0.2.24] - 2026-12-20

### Fixed

- **Release workflow fallback for a package without a configured npm Trusted Publisher.** OIDC publishing remains the primary path; a guarded `NPM_TOKEN` step runs only if the OIDC exchange fails (ENEEDAUTH), so tag releases can still publish with provenance. The version carrier `src/version.ts` was bumped with `package.json`; no runtime behavior changes.

## [0.2.23] - 2026-12-20

- Add v2 modules, tests and main-entry wiring.


## [0.2.22] - 2026-12-19

- **Trusted Publishing 验证发布（修复版本载体）**：将 `src/version.ts` 的 VERSION 常量从 `0.2.19` 同步为 `0.2.22`（与 package.json/README 一致）；0.2.21/0.1.20 验证构建因该常量未同步导致 Gate 失败、未发布 npm；其余无代码/依赖变化。

## [0.2.21] - 2026-12-19

- **修复版本载体并重试 Trusted Publishing 验证发布**：同步 `src/version.ts` 的 VERSION 常量到 0.2.21（上一验证版 0.2.20 因 VERSION 常量与 package.json 不一致导致 Gate 失败、未发布 npm）；其余无代码/依赖变化。

## [0.2.20] - 2026-12-19

- **Trusted Publishing verification release**: 本版仅版本号/文档更新，无代码或依赖变更；用于验证 npm Trusted Publisher（OIDC）配置生效并生成 provenance。

## [0.2.19] - 2026-12-18

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.4 and refresh the README verification stamps; devDependencies/toolchain pins are aligned to 0.3.0-rc.4 (engines.dsh/peers only append >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.2.18] - 2026-12-15

### Fixed

- Docs: document whole-document buffering (maxBytes, non-streaming parsing) and the absence of full xref/Extends traversal in all five READMEs. No code/API change.

## [0.2.17] - 2026-12-15

### Fixed

- Security, correctness, documentation, and DSH 0.3.x compatibility fixes from the 2026-12-14 audit; peer dependencies aligned to the 0.3 line.

### Fixed

- Docs: restore the five-language `current version` line (`0.2.16`, matching `package.json`): translate the English README's Chinese line and add the missing line to README-zh/es/pt/hi.

## [0.2.16] - 2026-12-13

### Changed

- Docs: the five-language README hero is now a **real tool-result-card screenshot** instead of an illustrative banner — `docs/assets/dsh-doc-anchor-tool-card-2026-12-13.png`, captured with Playwright from the live DeepSeek Harness `dsh-v0.3.0-rc.1` Web UI rendering a fixture session whose tool results are this plugin's genuine `doc_anchor` + `doc_locate` output on the committed `test/fixtures/two-pages.pdf` fixture (2 pages / 74 chars / 2 page anchors; the sha256 of both immutable snapshots, the REP evidence id ev-8982b843f832 and the record path; doc_locate maps fatigue to page 2, chars 53–60). `capture.json` (new) and `screenshots.json` (new) record the capture as `real: true` together with the session fixture, generation command, selectors, assertions and sha256, plus how the input was constructed (committed PDF fixture; isolated evidence store). README version line synced to 0.2.16; `src/version.ts` bumped with `package.json`. Generated banner/flow/demo images stay in docs/assets as illustrative mockups. No code/API change.

## [0.2.15] - 2026-12-13

### Changed

- Docs structure: added the canonical PerryLink family table where missing, made relative image URLs absolute (raw.githubusercontent.com), and added a compatibility section where absent. No code/API change.

## [0.2.14] - 2026-12-13

### Changed

- Image assets are now labelled as **Illustrative mockup** (frames rendered from real command output, not screenshots): README captions/alt text were corrected, and `capture.json`/`screenshots.json` record the illustrative flag. No code/API change.

## [0.2.13] - 2026-12-13

### Changed

- README language filenames switched from `README.<lang>.md` to `README-<lang>.md` so the npm package page selects `README.md` (npm takes the alphabetically last `README*` file). Five-language switch links, `package.json#files`, and packaging checks were updated accordingly. No code/API change.

## [0.2.12] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-rc.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.2.11] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-alpha.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-alpha.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.2.10] - 2026-12-05

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.4 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## [0.2.9] - 2026-11-22

### Changed

- Marketplace display metadata: icon, localized title/description, author.

## [0.2.8] - 2026-11-22


## [0.2.7] - 2026-11-22


## [0.2.6] - 2026-11-22


## [0.2.5] - 2026-11-22


## [0.2.4] - 2026-11-22


## [0.2.3] - 2026-11-22


## [0.2.2] - 2026-11-22


## [0.2.1] - 2026-11-22

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.1 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.2.0] - 2026-11-10

### Added

- Real-backend verification for the external PDF path: poppler `pdftotext` 24.02.0
  on Ubuntu 24.04, both backends, a two-page synthetic PDF → page anchors
  `p.1`/`p.2` (5 integration tests, skipped when the binary is absent).
- Optional external PDF text backend: `pdf.backend: pdftotext | command`
  (default `builtin`). Runs one bounded argv command through `ctx.subprocess`,
  writes the already-read bytes to a private temp file, splits stdout on form
  feeds into pages, and deletes the temp file. Non-zero exit, timeout, over-cap
  output or a missing subprocess seam fail closed.
## [0.1.1] - 2026-11-08

### Changed

- Release-engineering refresh: CHANGELOG accuracy, package metadata and authors; no runtime changes.

## [0.1.0] - 2026-11-08

### Fixed

- HTML extraction prepended blank lines before the first block tag and then
  trimmed them, shifting every recorded offset; documents starting with
  `<h1>`/`<table>` lost the heading and stored table anchors pointed at the
  wrong text. Empty buffers no longer gain separators and ends are clamped to
  the final text.
- `doc_tables` let a `DocParseError` escape for an unsupported path (e.g.
  `.docx`) instead of returning the documented `{ok:false, error:{code,message}}`.
- `buildAnchors` reported `truncated:false` when page/section/table anchors
  exactly filled the cap and paragraphs were dropped; the drop is now reported.
- Re-anchoring unchanged bytes no longer fails with `STORE_ERROR`: identity
  includes the anchors and retrieval time comes from the immutable snapshot.
- A per-call `maxAnchors` was not validated and could exceed the REP v1 cap or
  be non-positive; it is now validated and clamped to the configured cap.
- `doc_locate` with `ignoreCase` lowercased both strings, so characters whose
  lowercase expands (e.g. `İ`) produced offsets that did not index the original
  text; when folding changes the length it now re-scans with a Unicode-aware
  case-insensitive regex and reports the real match span.

First release: the document → evidence step of the research plugin family.

### Added

- `doc_anchor`: dual content-addressed snapshots (original bytes + extracted
  text), page/section/table/paragraph anchors with exact char offsets, and a
  REP v1 evidence record per document.
- `doc_locate`: verbatim quote search in the extracted text, with PDF page
  mapping when the evidence carries page anchors.
- `doc_tables`: structural HTML `<table>` / LaTeX `tabular` extraction; PDF
  tables explicitly out of scope.
- Zero-dependency extractors: plain text / Markdown (headings, code, pipe
  tables), HTML (tag scanner, entity decoding, no script execution), LaTeX
  (sectioning, text commands, tabular, `\input` not followed), and a minimal PDF
  reader (object scan, FlateDecode, ASCIIHexDecode, ToUnicode CMaps, page tree).
- Path safety (realpath + workspace containment), byte/page/character caps,
  archive rejection, and prompt-injection *flagging* (never execution).
- Local core store fallback when `ctx.researchEvidence` is not mounted.
- 52 tests across extraction, runtime, tool surface and package contract.

### Known limitations

- No OCR (scanned PDFs fail explicitly), no PDF table reconstruction, no
  `\input` expansion, no DOCX/archive support.
- Real-world PDF corpus is not part of this release; tests use synthetic PDFs.
