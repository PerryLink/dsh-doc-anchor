<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-doc-anchor/main/docs/assets/dsh-doc-anchor-tool-card-2026-12-13.png" width="100%" alt="Cartão real do resultado de dsh-doc-anchor: a chamada doc_anchor expandida na interface web do DeepSeek Harness, com os argumentos de entrada e o resultado de ancoragem PDF (2 páginas / 74 caracteres / 2 âncoras de página; o sha256 dos dois snapshots imutáveis — bytes originais e texto extraído —, o id de evidência REP e o caminho do registo, mais dois avisos de fonte do extrator integrado; o doc_locate do mesmo turno situa fatigue na página 2, caracteres 53–60)">

<sub>Captura real (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): renderização da interface web do resultado de <code>doc_anchor</code> — a entrada é o `test/fixtures/two-pages.pdf` do repositório e a saída é resultado de ancoragem PDF (2 páginas / 74 caracteres / 2 âncoras de página; o sha256 dos dois snapshots imutáveis — bytes originais e texto extraído —, o id de evidência REP e o caminho do registo, mais dois avisos de fonte do extrator integrado; o doc_locate do mesmo turno situa fatigue na página 2, caracteres 53–60). A sessão é um fixture construído a partir da saída real da ferramenta e carregado pelo host, não um mockup.</sub>

# dsh-doc-anchor

Versão atual `0.2.26`.

**Transforma documentos PDF / HTML / LaTeX / Markdown em superfícies de evidência localizáveis para o DeepSeek Harness.**

*Sem leitor, sem renderizador, sem tradução — apenas coordenadas, snapshots imutáveis e um registro de evidência que qualquer pessoa pode reverificar.*

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]()
[![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

</div>

---

## O que faz

`dsh-doc-anchor` é o passo **PDF/HTML/LaTeX → evidência** da família de plugins de pesquisa. Ele responde a uma pergunta: *onde exatamente neste documento esse texto está?*

- Dois snapshots imutáveis por documento: os **bytes originais** e o **texto extraído**.
- Localizadores no texto extraído: **intervalos de página** (PDF), **seções** (cabeçalhos), **tabelas**, **parágrafos**, além de offsets exatos de caractere.
- Um **registro de evidência REP v1** (`@perrylink/dsh-research-core`) para que `claim-check`, `cite-verify`, `statcheck` e `research-report` possam citar o documento sem confiar em um resumo.
- Ajudantes opcionais: `doc_locate` (encontrar uma citação literal) e `doc_tables` (ler as grades de tabela de volta).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-doc-anchor/main/docs/assets/dsh-doc-anchor-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-doc-anchor/main/docs/assets/dsh-doc-anchor-flow-v5-light.svg" width="100%" alt="dsh-doc-anchor estrutura: um documento PDF, HTML, LaTeX ou Markdown é extraído em texto e blocos, ancorado como localizadores de página, seção, tabela e parágrafo com offsets de caractere exatos, e selado em um registro de evidência REP v1 cujos snapshots doc_locate e doc_tables leem de volta">
</picture>

*Estrutura: extrair → ancorar → registrar; `doc_anchor` devolve os localizadores, e `doc_locate` / `doc_tables` leem de volta os snapshots armazenados. Os rótulos de token dentro do diagrama são os nomes reais dos extratores, do runtime e das ferramentas, então a mesma imagem serve aos cinco idiomas.*

O hero do README é agora uma **captura real do cartão de resultado da ferramenta**, `docs/assets/dsh-doc-anchor-tool-card-2026-12-13.png`: `doc_anchor` foi executada de verdade sobre o `test/fixtures/two-pages.pdf` do repositório (execução local de `tool.execute()` + `tool.output.render()`; as entradas e respostas dos fornecedores vêm de fixtures do repositório ou recursos incluídos, e a construção da entrada está registada no `capture.json` ao lado); a sua saída foi transformada por `make-session.mjs` numa sessão fixture v4 validada pelo host, renderizada pela interface web do DSH dsh-v0.3.0-rc.1 num `DSH_HOME` isolado e capturada com Playwright (2026-12-13; pipeline de captura: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)). Os banners hero antigos gerados, o diagrama de fluxo e as imagens de demonstração permanecem em `docs/assets/` para ligações externas e continuam a ser mockups ilustrativos.

## O que não faz

- **Sem OCR embutido.** Um PDF escaneado falha com um `parse_failed` explícito; um backend externo opcional (`pdf.backend: pdftotext | command`) pode executar um extrator fornecido por quem chama, mas nenhum binário é empacotado e as falhas continuam explícitas.
- **Sem reconstrução de tabelas PDF.** `doc_tables` diz isso em vez de inventar uma grade.
- **Sem renderizar, ler, traduzir ou resumir.** O texto extraído é a camada de texto bruta, normalizada apenas em espaços.
- **Sem execução de documentos.** `<script>`/`<style>` são descartados, macros de LaTeX nunca são expandidas, arquivos `\input` não são seguidos.
- **Sem arquivos compactados.** DOCX/ODT/EPUB/ZIP são rejeitados pelo nome — nada é descompactado, então zip bombs não têm superfície.

## Compatibilidade

| | |
|---|---|
| DeepSeek Harness | `dsh-v0.3.0-rc.4` (verificado em 2026-12-18); `engines.dsh`: `>=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0`; as faixas de peers DSH estão em `package.json`. |
| Node | `^22.19.0 \|\| >=24.9.0` (testado em `24.22.1`), somente ESM |
| Peers | `@perrylink/dsh-research-core ^0.1.0` (protocolo compartilhado), `@deepseek-ai/cordis ^4.0.5-alpha.1 || ~4.2.0-alpha.4`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 || ~3.20.0-alpha.4` |
| Dependências de runtime | **zero** |

O pacote core REP é um **peer obrigatório** (é o protocolo compartilhado, não um plugin irmão de funcionalidade). Instale os dois:

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-doc-anchor
dsh --profile <name> --dump-config | grep -E "dsh-research-core|dsh-doc-anchor"
dsh plugin --profile <name> remove dsh-doc-anchor
```

Quando `ctx.researchEvidence` está montado, a evidência vai para esse armazenamento; caso contrário, o plugin cria seu próprio `EvidenceStore` sob `root`, então também funciona sozinho.

## Ferramentas

### `doc_anchor`

Aceita `path` **ou** `content`.

| Parâmetro | Tipo | Notas |
|---|---|---|
| `path` | string | relativo ao workspace ou absoluto; deve ficar dentro de `workspaceRoot` (traversal e escapes por symlink rejeitados) |
| `content` | string | texto do documento em linha (mutuamente exclusivo com `path`) |
| `name` | string | nome de arquivo para detectar o tipo com conteúdo em linha |
| `mediaType` | enum | `application/pdf` · `text/html` · `text/x-latex` · `text/markdown` · `text/plain` |
| `title` | string | título da evidência (padrão: o nome do arquivo) |
| `persist` | boolean | `false` = dry run, sem snapshots e sem registro |
| `maxAnchors` | integer | limite por chamada (teto rígido 500, REP v1) |

Devolve `{ ok, evidenceId, snapshotId, textSnapshotId, mediaType, pages, chars, anchorCount, truncated, anchors[], tableCount, warnings[], injectionSuspected, recordPath }`.

**As âncoras indexam dentro de `textSnapshotId`.** `kind` é `page` (com `page`), `section` (com `label: h1..h6`), `table` (com `value: t.N`) ou `paragraph` (com `value: para.N`); toda âncora carrega `charStart`/`charEnd`.

### `doc_locate`

`{ query, evidenceId?, textSnapshotId?, maxResults?, ignoreCase? }` → `{ ok, count, hits[{charStart, charEnd, quote, page?}] }`.
Correspondência exata contra o texto extraído; `evidenceId` também mapeia acertos para páginas de PDF. Zero acertos é uma resposta normal.

### `doc_tables`

`{ evidenceId, maxRows? }` ou `{ path, maxRows? }` → `{ ok, count, tables[{index, source, header?, rows, rowsTruncated, charStart, charEnd}], warnings[] }`.
O `<table>` de HTML e o `tabular` de LaTeX são analisados estruturalmente; tabelas PDF são reportadas vazias com um aviso.

### Códigos de erro

`INVALID_INPUT` · `NOT_FOUND` · `NOT_A_FILE` · `PATH_ESCAPE` · `TOO_LARGE` · `PAGE_LIMIT` · `UNSUPPORTED_TYPE` · `PARSE_FAILED` · `EMPTY_DOCUMENT` · `STORE_ERROR` · `EVIDENCE_UNKNOWN`

Cada falha é um `{ ok: false, error: { code, message } }` normalizado — nenhuma exceção chega ao modelo.

## Configuração

| Chave | Padrão | Significado |
|---|---|---|
| `enabled` | `true` | `false` não monta nenhuma ferramenta |
| `root` | `.doc-anchor` | raiz do armazenamento e dos registros (relativa ao workspace) |
| `workspaceRoot` | `process.cwd()` | os caminhos dos documentos devem resolver dentro dela |
| `maxBytes` | `104857600` | limite de bytes por documento (100 MiB) |
| `maxPages` | `500` | limite de páginas PDF — exceder falha, nunca trunca |
| `maxChars` | `5000000` | limite de caracteres extraídos — exceder falha |
| `maxAnchors` | `500` | limite de âncoras por documento (teto rígido do esquema 500) |
| `pdf.backend` | `builtin` | `builtin` (camada de texto), `pdftotext` ou `command` (externo, via `ctx.subprocess`) |
| `pdf.command` | — | argv para `command`; deve conter `{input}` (sem shell) |
| `pdf.timeoutMs` / `pdf.maxOutputBytes` | `30000` / `20971520` | limites da invocação externa |
| `recordDir` | `anchors` | registros REP por documento sob `<root>` |
| `persist` | `true` | grava snapshots + registros |

Valores inválidos falham de forma explícita ao montar (p. ex. `maxAnchors > 500`, `recordDir` contendo `..`).

## Limites de segurança

- **Segurança de caminhos**: `path` é resolvido contra o workspace e então verificado com `realpath`; `..`, caminhos absolutos fora e symlinks apontando para fora são rejeitados com `PATH_ESCAPE`.
- **Tamanho/tempo**: limites de bytes, páginas e caracteres são aplicados antes/durante o parsing; entrada acima do limite falha em vez de ser truncada.
- **Conteúdo não confiável**: documentos são dados. Scripts/estilos/iframes são descartados, LaTeX nunca é expandido, e texto com aparência de instrução levanta `prompt_injection_suspected` (aviso limitado, apenas metadados) sem mudar o comportamento.
- **Sem rede**: o plugin nunca busca uma URL. A captura remota pertence a `dsh-cite-verify` / `dsh-research-report`.
- **Sem execução**: sem JavaScript de PDF, sem macros, sem referências externas, sem extração de arquivos.

## Limitações conhecidas (v0.1)

- **PDFs escaneados** não têm camada de texto → `PARSE_FAILED` com o backend embutido. O backend externo opcional é a válvula de escape explícita; nunca é empacotado e suas falhas são reportadas, não degradadas em silêncio.
- **Fluxos de objetos PDF e atualizações incrementais** são lidos na ordem do arquivo (`/ObjStm` é suportado e a redefinição posterior prevalece); filtros de fluxo não suportados, arquivos criptografados e fluxos de objetos malformados falham com diagnóstico em vez de retornar texto truncado silenciosamente. A saída PDF externa também respeita `maxPages` e `maxChars`.
- **Documento inteiro em memória.** Um documento (incluindo PDF) é lido para memória antes do parsing, limitado por `maxBytes` (100 MiB por padrão); o parsing não é em streaming.
- **Sem travessia completa de xref/Extends.** Fluxos de objetos e atualizações incrementais são lidos na ordem do arquivo; uma tabela de referências cruzadas completa ou cadeia `/Extends` não é reconstruída, então PDFs incomuns podem falhar com um diagnóstico de parsing.
- **Verificado:** 2026-11-10, poppler `pdftotext` 24.02.0 no Ubuntu 24.04, ambos os backends `pdftotext` e `command`, um PDF sintético de duas páginas → âncoras de página `p.1`/`p.2`, e um PDF sem texto falha de forma fechada. O OCR em si não foi testado (nenhum binário de OCR foi instalado; nenhum é empacotado).
- **Fontes CID sem `ToUnicode`** renderizam como caracteres de substituição; um aviso é emitido por página.
- **Tabelas PDF** não são reconstruídas.
- **HTML** é escaneado por tags, não é um parser HTML5 completo; marcação malformada degrada com elegância mas pode perder estrutura aninhada.
- **LaTeX** é um scanner estrutural: `\input` não é seguido, macros personalizadas não são expandidas, e apenas comandos de texto comuns são achatados.
- **`.docx` / arquivos compactados** são rejeitados por design.

## Avaliação

![dsh-doc-anchor avaliação: a suíte de testes real neste checkout — 59 testes passam em extração, runtime, superfície de ferramentas e contrato do pacote, com os cinco testes de integração de pdftotext externo ignorados](https://raw.githubusercontent.com/PerryLink/dsh-doc-anchor/main/docs/assets/dsh-doc-anchor-demo.gif)

*Animado: a mockup ilustrativo (saída real renderizada) de `pnpm test` neste checkout (reexecutada em 2026-11-21). Os cinco testes de integração de `pdftotext` externo são ignorados porque esse binário não está instalado aqui; o caminho embutido é o que o restante da suíte cobre.*

- **59 testes / 6 arquivos**: extração (texto, markdown, HTML, LaTeX, PDF incl. FlateDecode, ToUnicode CMap, offsets multipágina, criptografado, limite de páginas, scans, offsets HTML quando um documento começa com uma tag de bloco), runtime (escapes de caminho, escape por symlink, limite de tamanho, persist=false, registros, limite de truncamento por âncoras e validação, reancoragem sem conflito de evidência, offsets de locate insensíveis a maiúsculas com Unicode), ferramentas (esquemas, renders de sucesso/falha, locate/tables de ponta a ponta, entrada não suportada de `doc_tables`), contrato do pacote.
- **Fixtures PDF sintéticos** são construídos nos testes (`test/fixtures/make-pdf.ts`) — nenhum PDF com direitos autorais é versionado, e "corpus de PDF do mundo real" é uma lacuna explícita em vez de um resultado declarado.
- **Nenhum número de precision/recall** é declarado para este plugin; ele é infraestrutura. Métricas de detector pertencem a `dsh-cite-verify` / `dsh-claim-check` / `dsh-statcheck`.

## Desenvolvimento

```sh
pnpm install
pnpm run typecheck
pnpm test
pnpm run build
pnpm run verify:package
```

## Licença

Apache-2.0. Sem código de terceiros em runtime.

## Família e agradecimentos

<details>
<summary>Expandir todos os plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver o README do repositório |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver o README do repo |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
