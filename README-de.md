# dsh-doc-anchor

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Verwandelt PDF-, HTML-, LaTeX- und Markdown-Dokumente in lokalisierbare REP-v1-Nachweisflächen mit unveränderlichen Byte- und Text-Snapshots.**

- **Kompatibilität**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (angepasst an den PTC-Standardmodus von `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0

![dsh-doc-anchor Tool-Karte](docs/assets/dsh-doc-anchor-tool-card-2026-12-13.png)

## Überblick

`dsh-doc-anchor` ist die Dokument-zu-Nachweis-Schicht der DeepSeek-Harness-Research-Familie. Lokale PDF-, HTML-, LaTeX- und Markdown-Dateien werden in zwei unveränderliche SHA-256-Snapshots (Originalbytes und extrahierter Text) überführt, Seiten-, Abschnitts-, Tabellen- und Absatzanker mit exakten Zeichen-Offsets indexiert und als **REP-v1**-Datensatz gespeichert.

Nachgelagerte Plugins wie `dsh-claim-verify`, `dsh-cite-verify`, `dsh-statcheck` und `dsh-research-report` können so exakte Dokumentkoordinaten statt ungeprüfter Zusammenfassungen zitieren.

## Schnellstart

Installiere `dsh-research-core` und `dsh-doc-anchor` in dein Profil:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-doc-anchor
```

Führe `doc_anchor` auf `./paper.pdf` aus, suche wörtliche Zitate mit `doc_locate` oder lies strukturierte HTML-/LaTeX-Tabellen mit `doc_tables`.

## Kernfunktionen

- **Doppelte unveränderliche Snapshots (`doc_anchor`)**: Hasht und speichert Originalbytes sowie Textschicht und erzeugt Seiten-, Überschriften- (`h1..h6`), Tabellen- (`t.N`) und Absatzanker (`para.N`) mit `charStart`/`charEnd`.
- **Exakte Zitat-Ortung (`doc_locate`)**: Durchsucht gespeicherten Text wörtlich und ordnet Treffer PDF-Seiten und exakten Zeichenbereichen zu.
- **Strukturierter Tabellenleser (`doc_tables`)**: Parst HTML-`<table>` und LaTeX-`tabular`; warnt bei PDFs statt Raster zu raten.
- **Eigenständig oder gemeinsamer Speicher**: Schreibt in `ctx.researchEvidence` oder fällt auf einen lokalen `.doc-anchor`-Store zurück.

## Funktionsweise

![dsh-doc-anchor Extraktions- und Ankerablauf](docs/assets/dsh-doc-anchor-flow-v5-light.svg)

1. `doc_anchor` prüft `workspaceRoot`-Grenzen sowie Byte-/Seiten-/Zeichenlimits und extrahiert den Text.
2. Originalbytes und Text werden als unveränderliche Snapshots gehasht und Strukturanker in REP v1 indexiert.
3. `doc_locate` und `doc_tables` lesen direkt aus den Snapshots für deterministische Prüfbarkeit.

## Befehle, Tools & UI

| Tool | Zweck |
| :--- | :--- |
| `doc_anchor` | Extrahiert Text, speichert Byte-/Text-Snapshots und erstellt Seiten-/Abschnitts-/Tabellen-/Absatzanker samt REP v1 |
| `doc_locate` | Lokalisiert wörtliche Zitate mit exakten Zeichenbereichen und PDF-Seitenzahlen |
| `doc_tables` | Extrahiert strukturierte HTML-`<table>`- und LaTeX-`tabular`-Tabellen |

## Konfiguration

Limits, optionale externe PDF-Backends (`builtin`, `pdftotext`, `command`) und vollständige Schemas stehen in [docs/configuration.md](docs/configuration.md).

## Sicherheitsgrenzen, Berechtigungen & bekannte Einschränkungen

- **Strikte Pfadgrenzen & keine Archive**: Blockiert Pfad-Traversal, Symlink-Ausbrüche außerhalb von `workspaceRoot` sowie Archive (DOCX, ODT, EPUB, ZIP).
- **Keine Dokumentausführung**: Entfernt HTML `<script>`/`<style>`, expandiert keine LaTeX-Makros und folgt keinem `\input`.
- **Kein integriertes OCR oder PDF-Tabellenraten**: Gescannte PDFs liefern `PARSE_FAILED`; PDF-Tabellenextraktion gibt leer mit Warnung zurück.

## Kompatibilität

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (angepasst an den PTC-Standardmodus von `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0.

## Erweiterungen & fortgeschrittene Nutzung

- **Externe PDF-Extraktion**: Konfiguriere `pdf.backend: "pdftotext"` oder `"command"` mit `{input}`-argv-Vorlage (ohne Shell) über `ctx.subprocess`.
- **Nachgelagerte Prüfung**: Übergib `evidenceId` direkt an `dsh-claim-verify` (`claim_bind`) oder `dsh-statcheck`.

## Häufige Fragen (FAQ)

- **Fasst `doc_anchor` Dokumente zusammen oder übersetzt sie?** Nein, es extrahiert Rohtext und exakte Koordinaten für Byte-Reproduzierbarkeit.
- **Was passiert bei mehr als `maxPages` (Standard 500)?** Es meldet explizit `PAGE_LIMIT` statt still abzuschneiden.

## Ökosystem & Interoperabilität

Teil von `dsh-research-pack` als primäre Dokument-Aufnahmeschicht für `dsh-research-core` und Geschwister-Plugins. Siehe [docs/family.md](docs/family.md).

## Entwicklung & Lizenz

```bash
pnpm install
pnpm test
pnpm build
```

Lizenziert unter [Apache-2.0](LICENSE). Community-Plugin, nicht mit DeepSeek verbunden.
