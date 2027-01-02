# dsh-doc-anchor

**Convierte documentos PDF, HTML, LaTeX y Markdown en superficies de evidencia REP v1 localizables con instantáneas inmutables de bytes y texto.**

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]() [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

![dsh-doc-anchor real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-doc-anchor-tool-card-2026-12-13.png)

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **4,771** (2026-11-08 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-doc-anchor); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

## Descripción general

`dsh-doc-anchor` es la capa de extracción de documento a evidencia de la familia de complementos de investigación de DeepSeek Harness. Convierte archivos locales PDF, HTML, LaTeX y Markdown en dos instantáneas SHA-256 inmutables (bytes originales y texto extraído), indexa anclas de página, sección, tabla y párrafo con desplazamientos exactos de caracteres y escribe un registro de evidencia **REP v1**.

Los complementos posteriores como `dsh-claim-verify`, `dsh-cite-verify`, `dsh-statcheck` y `dsh-research-report` pueden así citar coordenadas exactas del documento en lugar de depender de resúmenes no verificados.

## Inicio rápido

Instala `dsh-research-core` y `dsh-doc-anchor` en tu perfil de DeepSeek Harness:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-doc-anchor
```

Ejecuta `doc_anchor` sobre un archivo local PDF, HTML, LaTeX o Markdown, luego llama a `doc_locate` para hallar desplazamientos exactos de carácter/página para citas literales o a `doc_tables` para inspeccionar tablas estructuradas HTML/LaTeX.

## Capacidades principales

- **Instantáneas duales inmutables (`doc_anchor`)**: Calcula el hash y almacena tanto los bytes del archivo original como la capa de texto extraída, generando anclas de página, encabezado (`h1..h6`), tabla (`t.N`) y párrafo (`para.N`) con desplazamientos exactos `charStart`/`charEnd`.
- **Localizador de citas exactas (`doc_locate`)**: Busca citas literales en el texto extraído almacenado y asigna cada coincidencia a números de página PDF y rangos exactos de caracteres.
- **Lector de tablas estructuradas (`doc_tables`)**: Analiza limpiamente estructuras HTML `<table>` y LaTeX `tabular`; advierte explícitamente en PDF en lugar de inventar cuadrículas reconstruidas.
- **Almacén independiente o compartido**: Escribe automáticamente en `ctx.researchEvidence` cuando está montado, o recurre a un `EvidenceStore` local `.doc-anchor`.

## Cómo funciona

![dsh-doc-anchor extraction and anchoring flow](docs/assets/dsh-doc-anchor-flow-v5-light.svg)

1. `doc_anchor` valida la contención de rutas dentro de `workspaceRoot`, comprueba límites de bytes/páginas/caracteres y extrae texto sin formato de PDF, HTML, LaTeX o Markdown.
2. Los bytes originales y el texto extraído se hashean en instantáneas inmutables, y las anclas estructurales se indexan en un registro REP v1.
3. `doc_locate` y `doc_tables` leen directamente desde las instantáneas almacenadas para que cada cita o referencia de tabla siga siendo verificable de forma determinista.

## Comandos, herramientas e interfaz

| Herramienta | Propósito |
| --- | --- |
| `doc_anchor` | Extrae texto, guarda instantáneas de bytes y texto y construye anclas de página/sección/tabla/párrafo con registros REP v1 |
| `doc_locate` | Localiza citas literales en instantáneas de texto almacenadas con rangos exactos de caracteres y números de página PDF |
| `doc_tables` | Extrae cuadrículas estructuradas HTML `<table>` y LaTeX `tabular` de documentos anclados |

## Configuración

Los límites de bytes/páginas/caracteres, backends PDF externos opcionales (`builtin`, `pdftotext`, `command`) y esquemas completos de parámetros están documentados en [docs/configuration.md](docs/configuration.md).

## Límites de seguridad, permisos y limitaciones conocidas

- **Contención estricta de rutas y cero archivos comprimidos**: Rechaza recorridos de rutas y escapes por enlaces simbólicos fuera de `workspaceRoot`; rechaza formatos de archivo comprimido (DOCX, ODT, EPUB, ZIP) por nombre para no descomprimir nada.
- **Sin ejecución de documentos**: Elimina `<script>`/`<style>` en HTML, nunca expande macros LaTeX y nunca sigue directivas `\input`.
- **Sin OCR integrado ni reconstrucción de tablas PDF**: Los PDF escaneados devuelven explícitamente `PARSE_FAILED` (se admite backend externo opcional `pdftotext`/`command`); la extracción de tablas PDF devuelve vacío con advertencia en lugar de adivinar.

## Compatibilidad

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1` · Node.js `>=24.9.0 <25 || >=26.13.1` · OS: Windows / macOS / Linux · License: Apache-2.0
<!-- automd:compat -->

## Extensiones y uso avanzado

- **Extracción externa de PDF**: Configura `pdf.backend: "pdftotext"` o `pdf.backend: "command"` con una plantilla argv explícita `{input}` (sin shell) vía `ctx.subprocess` para PDFs complejos.
- **Verificación posterior**: Pasa el `evidenceId` devuelto directamente a `dsh-claim-verify` (`claim_bind`) o `dsh-statcheck`.

## Preguntas frecuentes

**¿`doc_anchor` resume o traduce documentos?**
No. Extrae la capa de texto sin formato y coordenadas exactas para que la verificación posterior sea reproducible a nivel de bytes.

**¿Qué ocurre si un PDF supera `maxPages` (predeterminado 500)?**
La herramienta falla explícitamente con `PAGE_LIMIT` en lugar de truncar el documento en silencio.

## Ecosistema e interoperabilidad

`dsh-doc-anchor` está incluido en `dsh-research-pack` y actúa como la capa principal de ingesta documental para `dsh-research-core` y complementos de investigación relacionados. Consulta los 99 complementos en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```bash
pnpm install
pnpm test
pnpm build
```

Con licencia [Apache-2.0](LICENSE). Complemento comunitario, no afiliado a DeepSeek.

<!-- automd:footer -->
