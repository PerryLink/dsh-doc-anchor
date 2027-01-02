# dsh-doc-anchor

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Transformez vos documents PDF, HTML, LaTeX et Markdown en surfaces de preuve REP v1 localisables avec instantanés immuables d'octets et de texte.**

- **Compatibilité** : DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapté au mode par défaut PTC de `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0

![Carte outil dsh-doc-anchor](docs/assets/dsh-doc-anchor-tool-card-2026-12-13.png)

## Vue d'ensemble

`dsh-doc-anchor` est la couche d'extraction document-vers-preuve de la famille de plugins de recherche DeepSeek Harness. Il convertit des fichiers locaux PDF, HTML, LaTeX et Markdown en deux instantanés SHA-256 immuables (octets d'origine et texte extrait), indexe pages, sections, tableaux et paragraphes avec leurs positions exactes de caractères et écrit un enregistrement **REP v1**.

Les plugins aval (`dsh-claim-verify`, `dsh-cite-verify`, `dsh-statcheck`, `dsh-research-report`) citent ainsi des coordonnées vérifiables plutôt que des résumés non prouvés.

## Démarrage rapide

Installez `dsh-research-core` et `dsh-doc-anchor` dans votre profil :

```bash
dsh plugin --profile <name> add dsh-research-core dsh-doc-anchor
```

Exécutez `doc_anchor` sur `./paper.pdf` pour créer les ancres REP v1, `doc_locate` pour localiser des citations exactes et `doc_tables` pour inspecter les tableaux HTML/LaTeX.

## Capacités principales

- **Doubles instantanés immuables (`doc_anchor`)** : Hache et stocke octets originaux et texte extrait, en générant des ancres de page, titre (`h1..h6`), tableau (`t.N`) et paragraphe (`para.N`) avec `charStart`/`charEnd`.
- **Localisateur de citations exactes (`doc_locate`)** : Recherche mot pour mot dans le texte archivé et renvoie numéros de page PDF et plages de caractères.
- **Lecteur de tableaux structurés (`doc_tables`)** : Analyse HTML `<table>` et LaTeX `tabular` ; avertit sur les PDF sans deviner de grille.
- **Magasin autonome ou partagé** : Écrit dans `ctx.researchEvidence` si présent, sinon dans un magasin local `.doc-anchor`.

## Fonctionnement

![Flux d'extraction et d'ancrage dsh-doc-anchor](docs/assets/dsh-doc-anchor-flow-v5-light.svg)

1. `doc_anchor` vérifie le confinement dans `workspaceRoot` et les plafonds d'octets/pages/caractères, puis extrait le texte.
2. Les octets et le texte sont hachés en instantanés immuables et les ancres sont indexées en REP v1.
3. `doc_locate` et `doc_tables` lisent directement ces instantanés pour garantir une vérification déterministe.

## Commandes, outils et interface

| Outil | Rôle |
| :--- | :--- |
| `doc_anchor` | Extrait le texte, archive octets et texte, et construit les ancres REP v1 |
| `doc_locate` | Localise des citations exactes avec plages de caractères et pages PDF |
| `doc_tables` | Extrait les grilles structurées HTML `<table>` et LaTeX `tabular` |

## Configuration

Plafonds, backends PDF externes (`builtin`, `pdftotext`, `command`) et schémas complets sont décrits dans [docs/configuration.md](docs/configuration.md).

## Limites de sécurité, permissions et limitations connues

- **Confinement strict et zéro archive** : Rejette traversées de chemin, liens symboliques hors `workspaceRoot` et archives (DOCX, ODT, EPUB, ZIP).
- **Aucune exécution de document** : Supprime `<script>`/`<style>` HTML, ne développe jamais les macros LaTeX ni `\input`.
- **Pas d'OCR ni de reconstruction de tableaux PDF** : Les PDF scannés renvoient `PARSE_FAILED` ; l'extraction de tableaux PDF renvoie vide avec avertissement.

## Compatibilité

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapté au mode par défaut PTC de `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0.

## Extensions et utilisation avancée

- **Extraction PDF externe** : Configurez `pdf.backend: "pdftotext"` ou `"command"` avec modèle argv `{input}` sans shell via `ctx.subprocess`.
- **Vérification aval** : Transmettez `evidenceId` à `dsh-claim-verify` (`claim_bind`) ou `dsh-statcheck`.

## FAQ

- **`doc_anchor` résume-t-il ou traduit-il les documents ?** Non, il extrait le texte brut et les coordonnées exactes.
- **Que se passe-t-il au-delà de `maxPages` (500 par défaut) ?** Une erreur explicite `PAGE_LIMIT` est levée sans troncature silencieuse.

## Écosystème et interopérabilité

Inclus dans `dsh-research-pack` comme couche d'ingestion documentaire pour `dsh-research-core` et les plugins associés. Voir [docs/family.md](docs/family.md).

## Développement et licence

```bash
pnpm install
pnpm test
pnpm build
```

Licence [Apache-2.0](LICENSE). Plugin communautaire, non affilié à DeepSeek.
