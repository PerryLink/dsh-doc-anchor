# `dsh-doc-anchor` Configuration & Tool Reference

## Plugin Configuration

| Key | Default | Meaning |
| --- | --- | --- |
| `enabled` | `true` | Set to `false` to disable tool registration |
| `root` | `.doc-anchor` | Fallback evidence store and records root (workspace-relative) |
| `workspaceRoot` | `process.cwd()` | Security boundary; all document paths must resolve inside it |
| `maxBytes` | `104857600` | Per-document byte cap (100 MiB); exceeding fails with `TOO_LARGE` |
| `maxPages` | `500` | PDF page cap; exceeding fails with `PAGE_LIMIT` (never truncates) |
| `maxChars` | `5000000` | Extracted-character cap; exceeding fails |
| `maxAnchors` | `500` | Per-document anchor cap (REP v1 hard cap: 500) |
| `pdf.backend` | `builtin` | `builtin` (text layer), `pdftotext`, or `command` (external via `ctx.subprocess`) |
| `pdf.command` | — | Argv array for `command` backend; must include `{input}` (no shell) |
| `pdf.timeoutMs` | `30000` | External PDF extractor timeout in milliseconds |
| `pdf.maxOutputBytes` | `20971520` | External PDF extractor stdout cap (20 MiB) |
| `recordDir` | `anchors` | Subdirectory under `<root>` for per-document REP records |

## Tool Parameters

### `doc_anchor`

| Parameter | Type | Notes |
| --- | --- | --- |
| `path` | `string` | Workspace-relative or absolute path inside `workspaceRoot` (mutually exclusive with `content`) |
| `content` | `string` | Inline document text (mutually exclusive with `path`) |
| `name` | `string` | Filename hint for media-type detection when using `content` |
| `mediaType` | `enum` | `application/pdf`, `text/html`, `text/x-latex`, `text/markdown`, `text/plain` |
| `title` | `string` | Evidence title (defaults to filename) |
| `persist` | `boolean` | `false` runs a dry run without writing snapshots or records |
| `maxAnchors` | `integer` | Per-call anchor cap (hard cap 500) |

### `doc_locate`

`{ query, evidenceId?, textSnapshotId?, maxResults?, ignoreCase? }` — exact match against stored extracted text; when `evidenceId` is supplied, hits are also mapped to PDF page numbers.

### `doc_tables`

`{ evidenceId, maxRows? }` or `{ path, maxRows? }` — parses HTML `<table>` and LaTeX `tabular` structurally; PDF documents return an empty table list with an explicit warning.

## Error Codes

`INVALID_INPUT` · `NOT_FOUND` · `NOT_A_FILE` · `PATH_ESCAPE` · `TOO_LARGE` · `PAGE_LIMIT` · `UNSUPPORTED_TYPE` · `PARSE_FAILED` · `EMPTY_DOCUMENT` · `STORE_ERROR` · `EVIDENCE_UNKNOWN`
