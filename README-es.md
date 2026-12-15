<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-doc-anchor/main/docs/assets/dsh-doc-anchor-tool-card-2026-12-13.png" width="100%" alt="Tarjeta real del resultado de dsh-doc-anchor: la llamada doc_anchor expandida en la interfaz web de DeepSeek Harness, con sus argumentos de entrada y el resultado de anclaje PDF (2 páginas / 74 caracteres / 2 anclas de página; el sha256 de los dos snapshots inmutables —bytes originales y texto extraído—, el id de evidencia REP y la ruta del registro, más dos avisos de fuente del extractor integrado; el doc_locate del mismo turno sitúa fatigue en la página 2, caracteres 53–60)">

<sub>Captura real (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): representación de la interfaz web del resultado de <code>doc_anchor</code> — la entrada es el `test/fixtures/two-pages.pdf` del repositorio y la salida es resultado de anclaje PDF (2 páginas / 74 caracteres / 2 anclas de página; el sha256 de los dos snapshots inmutables —bytes originales y texto extraído—, el id de evidencia REP y la ruta del registro, más dos avisos de fuente del extractor integrado; el doc_locate del mismo turno sitúa fatigue en la página 2, caracteres 53–60). La sesión es un fixture construido a partir de la salida real de la herramienta y cargado por el host, no un mockup.</sub>

# dsh-doc-anchor

Versión actual `0.2.17`.

**Convierte documentos PDF / HTML / LaTeX / Markdown en superficies de evidencia localizables para DeepSeek Harness.**

*Sin lector, sin renderizador, sin traducción — solo coordenadas, snapshots inmutables y un registro de evidencia que cualquiera puede reverificar.*

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]()
[![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

</div>

---

## Qué hace

`dsh-doc-anchor` es el paso **PDF/HTML/LaTeX → evidencia** de la familia de plugins de investigación. Responde una pregunta: *¿dónde exactamente de este documento vive ese texto?*

- Dos snapshots inmutables por documento: los **bytes originales** y el **texto extraído**.
- Localizadores dentro del texto extraído: **rangos de página** (PDF), **secciones** (encabezados), **tablas**, **párrafos**, más offsets de carácter exactos.
- Un **registro de evidencia REP v1** (`@perrylink/dsh-research-core`) para que `claim-check`, `cite-verify`, `statcheck` y `research-report` puedan citar el documento sin confiar en un resumen.
- Ayudantes opcionales: `doc_locate` (encontrar una cita literal) y `doc_tables` (leer las rejillas de tabla de vuelta).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-doc-anchor/main/docs/assets/dsh-doc-anchor-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-doc-anchor/main/docs/assets/dsh-doc-anchor-flow-v5-light.svg" width="100%" alt="dsh-doc-anchor estructura: un documento PDF, HTML, LaTeX o Markdown se extrae en texto y bloques, se ancla como localizadores de página, sección, tabla y párrafo con offsets de carácter exactos, y se sella en un registro de evidencia REP v1 cuyos snapshots doc_locate y doc_tables leen de vuelta">
</picture>

*Estructura: extraer → anclar → registrar; `doc_anchor` devuelve los localizadores, y `doc_locate` / `doc_tables` leen de vuelta los snapshots almacenados. Las etiquetas de token dentro del diagrama son los nombres reales de los extractores, del runtime y de las herramientas, así que la misma imagen sirve para los cinco idiomas.*

El hero del README es ahora una **captura real de la tarjeta de resultado de la herramienta**, `docs/assets/dsh-doc-anchor-tool-card-2026-12-13.png`: `doc_anchor` se ejecutó de verdad sobre el `test/fixtures/two-pages.pdf` del repositorio (ejecución local de `tool.execute()` + `tool.output.render()`; las entradas y respuestas de los proveedores vienen de fixtures del repositorio o recursos incluidos, y la construcción de la entrada está registrada en el `capture.json` contiguo); su salida se convirtió con `make-session.mjs` en una sesión fixture v4 validada por el host, la renderizó la interfaz web de DSH dsh-v0.3.0-rc.1 en un `DSH_HOME` aislado y se capturó con Playwright (2026-12-13; tubería de captura: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)). Los banners hero antiguos generados, el diagrama de flujo y las imágenes de demostración permanecen en `docs/assets/` para enlaces externos y siguen siendo mockups ilustrativos.

## Qué no hace

- **Sin OCR incluido.** Un PDF escaneado falla con un `parse_failed` explícito; un backend externo opcional (`pdf.backend: pdftotext | command`) puede ejecutar un extractor provisto por quien llama, pero no se empaqueta ningún binario y los fallos siguen siendo explícitos.
- **Sin reconstrucción de tablas PDF.** `doc_tables` lo dice en lugar de inventar una rejilla.
- **Sin renderizar, leer, traducir ni resumir.** El texto extraído es la capa de texto cruda, normalizada solo en espacios.
- **Sin ejecución de documentos.** `<script>`/`<style>` se descartan, las macros de LaTeX nunca se expanden, los archivos `\input` no se siguen.
- **Sin archivos comprimidos.** DOCX/ODT/EPUB/ZIP se rechazan por nombre — nada se descomprime, así que las zip bombs no tienen superficie.

## Compatibilidad

| | |
|---|---|
| DeepSeek Harness | `dsh-v0.3.0-rc.1` (verificado 2026-12-12); `engines.dsh`: `>=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0`; los rangos de peers DSH están en `package.json`. |
| Node | `^22.19.0 \|\| >=24.9.0` (probado en `24.22.1`), solo ESM |
| Peers | `@perrylink/dsh-research-core ^0.1.0` (protocolo compartido), `@deepseek-ai/cordis ^4.0.5-alpha.1 || ~4.2.0-alpha.4`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 || ~3.20.0-alpha.4` |
| Dependencias de runtime | **cero** |

El paquete core REP es un **peer obligatorio** (es el protocolo compartido, no un plugin hermano de funcionalidad). Instala ambos:

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-doc-anchor
dsh --profile <name> --dump-config | grep -E "dsh-research-core|dsh-doc-anchor"
dsh plugin --profile <name> remove dsh-doc-anchor
```

Cuando `ctx.researchEvidence` está montado, la evidencia va a ese almacén; en caso contrario, el plugin crea su propio `EvidenceStore` bajo `root`, así que también funciona solo.

## Herramientas

### `doc_anchor`

Acepta `path` **o** `content`.

| Parámetro | Tipo | Notas |
|---|---|---|
| `path` | string | relativo al workspace o absoluto; debe quedar dentro de `workspaceRoot` (se rechazan traversal y escapes por symlink) |
| `content` | string | texto del documento en línea (mutuamente excluyente con `path`) |
| `name` | string | nombre de archivo para detectar el tipo con contenido en línea |
| `mediaType` | enum | `application/pdf` · `text/html` · `text/x-latex` · `text/markdown` · `text/plain` |
| `title` | string | título de la evidencia (por defecto el nombre del archivo) |
| `persist` | boolean | `false` = dry run, sin snapshots ni registro |
| `maxAnchors` | integer | límite por llamada (tope duro 500, REP v1) |

Devuelve `{ ok, evidenceId, snapshotId, textSnapshotId, mediaType, pages, chars, anchorCount, truncated, anchors[], tableCount, warnings[], injectionSuspected, recordPath }`.

**Las anclas indexan dentro de `textSnapshotId`.** `kind` es `page` (con `page`), `section` (con `label: h1..h6`), `table` (con `value: t.N`) o `paragraph` (con `value: para.N`); cada ancla lleva `charStart`/`charEnd`.

### `doc_locate`

`{ query, evidenceId?, textSnapshotId?, maxResults?, ignoreCase? }` → `{ ok, count, hits[{charStart, charEnd, quote, page?}] }`.
Coincidencia exacta contra el texto extraído; `evidenceId` además mapea los aciertos a páginas de PDF. Cero aciertos es una respuesta normal.

### `doc_tables`

`{ evidenceId, maxRows? }` o `{ path, maxRows? }` → `{ ok, count, tables[{index, source, header?, rows, rowsTruncated, charStart, charEnd}], warnings[] }`.
El `<table>` de HTML y el `tabular` de LaTeX se analizan estructuralmente; las tablas PDF se reportan vacías con una advertencia.

### Códigos de error

`INVALID_INPUT` · `NOT_FOUND` · `NOT_A_FILE` · `PATH_ESCAPE` · `TOO_LARGE` · `PAGE_LIMIT` · `UNSUPPORTED_TYPE` · `PARSE_FAILED` · `EMPTY_DOCUMENT` · `STORE_ERROR` · `EVIDENCE_UNKNOWN`

Cada fallo es un `{ ok: false, error: { code, message } }` normalizado — ninguna excepción llega al modelo.

## Configuración

| Clave | Predeterminado | Significado |
|---|---|---|
| `enabled` | `true` | `false` no monta ninguna herramienta |
| `root` | `.doc-anchor` | raíz del almacén y de los registros (relativa al workspace) |
| `workspaceRoot` | `process.cwd()` | los caminos de los documentos deben resolverse dentro de ella |
| `maxBytes` | `104857600` | límite de bytes por documento (100 MiB) |
| `maxPages` | `500` | límite de páginas PDF — excederlo falla, nunca truncar |
| `maxChars` | `5000000` | límite de caracteres extraídos — excederlo falla |
| `maxAnchors` | `500` | límite de anclas por documento (tope duro del esquema 500) |
| `pdf.backend` | `builtin` | `builtin` (capa de texto), `pdftotext` o `command` (externo, vía `ctx.subprocess`) |
| `pdf.command` | — | argv para `command`; debe contener `{input}` (sin shell) |
| `pdf.timeoutMs` / `pdf.maxOutputBytes` | `30000` / `20971520` | límites de la invocación externa |
| `recordDir` | `anchors` | registros REP por documento bajo `<root>` |
| `persist` | `true` | escribe snapshots + registros |

Los valores inválidos fallan de forma explícita al montar (p. ej. `maxAnchors > 500`, `recordDir` con `..`).

## Límites de seguridad

- **Seguridad de rutas**: `path` se resuelve contra el workspace y luego se comprueba con `realpath`; `..`, rutas absolutas fuera y symlinks que apuntan fuera se rechazan con `PATH_ESCAPE`.
- **Tamaño/tiempo**: los límites de bytes, páginas y caracteres se aplican antes o durante el análisis; la entrada por encima del límite falla en lugar de truncarse.
- **Contenido no confiable**: los documentos son datos. Los scripts/estilos/iframes se descartan, LaTeX nunca se expande, y el texto con forma de instrucción levanta `prompt_injection_suspected` (advertencia acotada, solo metadatos) sin cambiar el comportamiento.
- **Sin red**: el plugin nunca descarga una URL. La captura remota pertenece a `dsh-cite-verify` / `dsh-research-report`.
- **Sin ejecución**: sin JavaScript de PDF, sin macros, sin referencias externas, sin extracción de archivos.

## Limitaciones conocidas (v0.1)

- **Los PDF escaneados** no tienen capa de texto → `PARSE_FAILED` con el backend integrado. El backend externo opcional es la vía de escape explícita; nunca se empaqueta y sus fallos se reportan, no se degradan en silencio.
- **Flujos de objetos PDF y actualizaciones incrementales** se leen en orden de archivo (se admite `/ObjStm` y gana la redefinición posterior); filtros de flujo no admitidos, archivos cifrados y flujos de objetos mal formados fallan con un diagnóstico en lugar de devolver texto truncado en silencio. La salida PDF externa también respeta `maxPages` y `maxChars`.
- **Documento completo en memoria.** Un documento (incluido un PDF) se lee en memoria antes de analizarlo, acotado por `maxBytes` (100 MiB por defecto); el análisis no es en streaming.
- **Sin recorrido completo de xref/Extends.** Los flujos de objetos y las actualizaciones incrementales se leen en orden de archivo; no se reconstruye una tabla de referencias cruzadas completa ni una cadena `/Extends`, así que los PDF inusuales pueden fallar con un diagnóstico de análisis.
- **Verificado:** 2026-11-10, poppler `pdftotext` 24.02.0 en Ubuntu 24.04, ambos backends `pdftotext` y `command`, un PDF sintético de dos páginas → anclas de página `p.1`/`p.2`, y un PDF sin texto falla de forma cerrada. El OCR en sí no se probó (no se instaló ningún binario de OCR; ninguno se empaqueta).
- **Fuentes CID sin `ToUnicode`** se renderizan como caracteres de reemplazo; se emite una advertencia por página.
- **Las tablas PDF** no se reconstruyen.
- **HTML** se escanea por etiquetas, no es un parser HTML5 completo; el marcado mal formado degrada con gracia pero puede perder estructura anidada.
- **LaTeX** es un escáner estructural: no se siguen los `\input`, las macros personalizadas no se expanden y solo se aplanan los comandos de texto comunes.
- **`.docx` / archivos comprimidos** se rechazan por diseño.

## Evaluación

![dsh-doc-anchor evaluación: la suite de pruebas real en este checkout — 59 pruebas pasan en extracción, runtime, superficie de herramientas y contrato del paquete, con las cinco pruebas de integración de pdftotext externo omitidas](https://raw.githubusercontent.com/PerryLink/dsh-doc-anchor/main/docs/assets/dsh-doc-anchor-demo.gif)

*Animado: la mockup ilustrativo (salida real renderizada) de `pnpm test` en este checkout (reejecutada el 2026-11-21). Las cinco pruebas de integración de `pdftotext` externo se omiten porque ese binario no está instalado aquí; la ruta integrada es lo que cubre el resto de la suite.*

- **59 pruebas / 6 archivos**: extracción (texto, markdown, HTML, LaTeX, PDF incl. FlateDecode, ToUnicode CMap, offsets multipágina, cifrado, límite de páginas, escaneos, offsets HTML cuando un documento empieza con una etiqueta de bloque), runtime (escapes de ruta, escape por symlink, límite de tamaño, persist=false, registros, borde de truncado por límite de anclas y validación, reanclaje sin conflicto de evidencia, offsets de locate insensibles a mayúsculas con Unicode), herramientas (esquemas, renders de éxito/fallo, locate/tables de extremo a extremo, entrada no soportada de `doc_tables`), contrato del paquete.
- **Los fixtures PDF sintéticos** se construyen en las pruebas (`test/fixtures/make-pdf.ts`) — no se versiona ningún PDF con derechos de autor, y "corpus de PDF del mundo real" es un hueco explícito en lugar de un resultado declarado.
- **No se declaran números de precision/recall** para este plugin; es infraestructura. Las métricas de detector pertenecen a `dsh-cite-verify` / `dsh-claim-check` / `dsh-statcheck`.

## Desarrollo

```sh
pnpm install
pnpm run typecheck
pnpm test
pnpm run build
pnpm run verify:package
```

## Licencia

Apache-2.0. Sin código de terceros en runtime.

## Familia y agradecimientos

<details>
<summary>Desplegar todos los plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver el README del repositorio |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver el README del repo |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
