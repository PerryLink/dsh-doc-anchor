# dsh-doc-anchor Screenshot Storyboard

Purpose: Guide real-environment UI captures for the DSH Plugin Market listing (`docs/MARKET-zh.md`, `docs/MARKET-en.md`) without fabricating tool results.

## Existing Verified Assets (Retained)

- `docs/assets/dsh-doc-anchor-tool-card-2026-12-13.png` — Real DSH Web UI tool-result card
- `docs/assets/dsh-doc-anchor-flow-v5-light.svg` — Dual-snapshot extraction and anchoring flow diagram
- `docs/social-preview.png` — Repository social preview banner

## Planned Real-Environment Shots (1440×900, Sanitized)

1. **Shot 1 — Dual Immutable Snapshots (`doc_anchor`)**
   - **Scene**: Run `doc_anchor` on a public/synthetic sample PDF, showing byte SHA-256, text SHA-256, anchor counts (`h1..h6`, `para.N`, `t.N`), and REP v1 `evidenceId`.
2. **Shot 2 — Verbatim Quote Lookup (`doc_locate`)**
   - **Scene**: Search for `"Methods"` or a numeric claim in the stored snapshot, displaying PDF page number and exact `charStart`/`charEnd` offsets.
3. **Shot 3 — Structured Table Extraction (`doc_tables`)**
   - **Scene**: Extract a clean HTML `<table>` or LaTeX `tabular` grid alongside the explicit warning returned for PDF table calls.
   - **Sanitization checklist**: Use only open-access or synthetic sample documents; no private PDFs, local usernames, or tokens visible.
