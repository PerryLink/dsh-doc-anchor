<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-doc-anchor/main/docs/assets/dsh-doc-anchor-tool-card-2026-12-13.png" width="100%" alt="dsh-doc-anchor 真实工具结果卡片：DeepSeek Harness Web UI 中 doc_anchor 工具调用展开后的输入参数与工具真实返回的PDF 锚定结果（2 页 / 74 字符 / 2 个页锚点；原始字节与提取文本两份不可变快照的 sha256、REP 证据 id 与记录路径，另含内置提取器对字体的两条警告；同一轮 doc_locate 把 fatigue 定位到第 2 页字符 53–60）">

<sub>真实截图（2026-12-13，DSH <code>dsh-v0.3.0-rc.1</code>）：Web UI 对 <code>doc_anchor</code> 工具结果的真实渲染——输入为仓内 `test/fixtures/two-pages.pdf`，输出是工具真实返回的PDF 锚定结果（2 页 / 74 字符 / 2 个页锚点；原始字节与提取文本两份不可变快照的 sha256、REP 证据 id 与记录路径，另含内置提取器对字体的两条警告；同一轮 doc_locate 把 fatigue 定位到第 2 页字符 53–60）。会话由真实工具输出构造成 fixture 再交给宿主读取并渲染，非示意图。</sub>

# dsh-doc-anchor

当前版本 `0.2.27`。

**把 PDF / HTML / LaTeX / Markdown 文档变成 DeepSeek Harness 里可定位的证据。**

*它不做阅读器，不做渲染，也不做翻译 —— 只提供坐标、不可变快照，以及一份任何人都能复核的证据记录。*

[English](README.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]()
[![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

</div>

---

## 它做什么

`dsh-doc-anchor` 是科研插件家族中 **PDF/HTML/LaTeX → 证据** 的那一步。它只回答一个问题：*这段文字究竟位于这份文档的哪个位置？*

- 每份文档保留两份不可变快照：**原始字节**与**抽取文本**。
- 对抽取文本提供这些定位方式：**页码区间**（PDF）、**章节**（标题）、**表格**、**段落**，以及精确的字符偏移。
- 生成一条 **REP v1 证据记录**（`@perrylink/dsh-research-core`），使 `claim-check`、`cite-verify`、`statcheck` 与 `research-report` 能够在不信任摘要的前提下引用该文档。
- 可选的辅助工具：`doc_locate`（查找逐字引文）与 `doc_tables`（读回表格网格）。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-doc-anchor/main/docs/assets/dsh-doc-anchor-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-doc-anchor/main/docs/assets/dsh-doc-anchor-flow-v5-light.svg" width="100%" alt="dsh-doc-anchor 结构图：PDF / HTML / LaTeX / Markdown 文档先抽取成文本与块，再落成带精确字符偏移的页码、章节、表格、段落锚点，最后封存为一条 REP v1 证据记录，由 doc_locate 与 doc_tables 回读快照">
</picture>

*结构：抽取 → 锚定 → 记录；`doc_anchor` 返回定位器，`doc_locate` 与 `doc_tables` 回读已存的快照。图内只有抽取器、运行时与工具的真实名称，五语共用同一张结构图。*

README 的 hero 已换成**真实工具结果截图** `docs/assets/dsh-doc-anchor-tool-card-2026-12-13.png`：`doc_anchor` 在仓内 `test/fixtures/two-pages.pdf`上真实运行（本地执行 `tool.execute()` + `tool.output.render()`；输入与 provider 回答取自仓内测试夹具或内置资源，构造说明记在同目录 `capture.json`），其输出经 `make-session.mjs` 构造成宿主校验通过的 v4 会话 fixture，再由隔离 `DSH_HOME` 中的 DSH dsh-v0.3.0-rc.1 Web UI 渲染并用 Playwright 截图（2026-12-13；采集管线见 [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)）。程序生成的旧 hero、流程图与演示图保留在 `docs/assets/` 供外链使用，均为示意图。

## 它不做什么

- **不内置 OCR。** 扫描版 PDF 默认以明确的 `parse_failed` 失败；可选外部后端（`pdf.backend: pdftotext | command`）可以跑调用方提供的抽取器，但不捆绑任何二进制，失败仍然显式。
- **不重建 PDF 表格。** `doc_tables` 会直说做不到，而不是凭空编造一张表格。
- **不渲染、不阅读、不翻译，也不总结。** 抽取文本就是原始文本层，只对空白做规范化处理。
- **不执行文档。** `<script>`/`<style>` 会被丢弃，LaTeX 宏永不展开，`\input` 指向的文件不会被跟进。
- **不解包归档文件。** DOCX/ODT/EPUB/ZIP 按扩展名直接拒绝 —— 不解包，zip 炸弹就没有可乘之机。

## 兼容性

| | |
|---|---|
| DeepSeek Harness | `dsh-v0.3.0-rc.4`（最近核验 2026-12-18）；`engines.dsh`：`>=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0`；DSH peer 包范围见 `package.json`。 |
| Node | `^22.19.0 \|\| >=24.9.0`（实测 `24.22.1`），仅 ESM |
| Peer | `@perrylink/dsh-research-core ^0.1.0`（共享协议）、`@deepseek-ai/cordis ^4.0.5-alpha.1 || ~4.2.0-alpha.4`、`@deepseek-ai/dsh-tools`、`@deepseek-ai/schemastery ^3.18.5-alpha.1 || ~3.20.0-alpha.4` |
| 运行时依赖 | **零** |

REP core 包是**必需的 peer**（它是共享协议，而不是同级的另一个功能插件）。两个包需要一起安装：

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-doc-anchor
dsh --profile <name> --dump-config | grep -E "dsh-research-core|dsh-doc-anchor"
dsh plugin --profile <name> remove dsh-doc-anchor
```

挂载了 `ctx.researchEvidence` 时，证据写入该存储；否则插件会在 `root` 下自建一个 `EvidenceStore`，因此它单独使用也能工作。

## 工具

### `doc_anchor`

接受 `path` **或** `content`。

| 参数 | 类型 | 说明 |
|---|---|---|
| `path` | string | 工作区相对路径或绝对路径；必须位于 `workspaceRoot` 内（拒绝路径穿越与符号链接逃逸） |
| `content` | string | 内联文档文本（与 `path` 互斥） |
| `name` | string | 使用内联内容时用于判定媒体类型的文件名 |
| `mediaType` | enum | `application/pdf` · `text/html` · `text/x-latex` · `text/markdown` · `text/plain` |
| `title` | string | 证据标题（默认为文件名） |
| `persist` | boolean | `false` = 试运行，不写快照，也不写记录 |
| `maxAnchors` | integer | 单次调用上限（硬上限 500，REP v1） |

返回 `{ ok, evidenceId, snapshotId, textSnapshotId, mediaType, pages, chars, anchorCount, truncated, anchors[], tableCount, warnings[], injectionSuspected, recordPath }`。

**锚点索引的是 `textSnapshotId`。** `kind` 可以是 `page`（带 `page`）、`section`（带 `label: h1..h6`）、`table`（带 `value: t.N`）或 `paragraph`（带 `value: para.N`）；每个锚点都带有 `charStart`/`charEnd`。

### `doc_locate`

`{ query, evidenceId?, textSnapshotId?, maxResults?, ignoreCase? }` → `{ ok, count, hits[{charStart, charEnd, quote, page?}] }`。
对抽取文本做精确匹配；给出 `evidenceId` 时还会把命中位置映射到 PDF 页码。零命中也是一个正常答案。

### `doc_tables`

`{ evidenceId, maxRows? }` 或 `{ path, maxRows? }` → `{ ok, count, tables[{index, source, header?, rows, rowsTruncated, charStart, charEnd}], warnings[] }`。
HTML 的 `<table>` 与 LaTeX 的 `tabular` 会被结构化解析；PDF 表格则返回空结果并附一条警告。

### 错误码

`INVALID_INPUT` · `NOT_FOUND` · `NOT_A_FILE` · `PATH_ESCAPE` · `TOO_LARGE` · `PAGE_LIMIT` · `UNSUPPORTED_TYPE` · `PARSE_FAILED` · `EMPTY_DOCUMENT` · `STORE_ERROR` · `EVIDENCE_UNKNOWN`

所有失败都会被规范化为 `{ ok: false, error: { code, message } }` —— 不会有任何异常抛给模型。

## 配置

| 键 | 默认 | 含义 |
|---|---|---|
| `enabled` | `true` | `false` 时不挂载任何工具 |
| `root` | `.doc-anchor` | 存储与记录的根目录（工作区相对路径） |
| `workspaceRoot` | `process.cwd()` | 文档路径必须解析到该目录内 |
| `maxBytes` | `104857600` | 单文档字节上限（100 MiB） |
| `maxPages` | `500` | PDF 页数上限 —— 超出即失败，绝不截断 |
| `maxChars` | `5000000` | 抽取字符数上限 —— 超出即失败 |
| `maxAnchors` | `500` | 单文档锚点上限（schema 硬上限 500） |
| `pdf.backend` | `builtin` | `builtin`（文本层）、`pdftotext`、`command`（外部，经 `ctx.subprocess`） |
| `pdf.command` | — | `command` 的 argv，必须含 `{input}`（不走 shell） |
| `pdf.timeoutMs` / `pdf.maxOutputBytes` | `30000` / `20971520` | 外部调用上限 |
| `recordDir` | `anchors` | 每份文档的 REP 记录目录（位于 `<root>` 下） |
| `persist` | `true` | 写入快照与记录 |

非法取值会在挂载时直接报错（例如 `maxAnchors > 500`、`recordDir` 中含 `..`）。

## 安全边界

- **路径安全**：`path` 先相对工作区解析，再做 `realpath` 校验；`..`、工作区外的绝对路径、指向工作区外的符号链接一律以 `PATH_ESCAPE` 拒绝。
- **大小与时间**：字节、页数与字符上限在解析前或解析过程中强制执行；超限输入直接失败，而不是被截断。
- **不可信内容**：文档只是数据。脚本、样式与 iframe 会被丢弃，LaTeX 永不展开；出现类似指令的文本时，只会产生一条有界的、仅含元数据的 `prompt_injection_suspected` 警告，行为不变。
- **不联网**：插件从不抓取 URL。远程抓取由 `dsh-cite-verify` / `dsh-research-report` 负责。
- **不执行**：不运行 PDF JavaScript，不展开宏，不访问外部引用，也不解压归档。

## 已知限制（v0.1）

- **扫描版 PDF** 没有文本层 → 内置后端下 `PARSE_FAILED`。可选外部后端是显式逃生门；永不捆绑，失败会报告而不是静默降级。
- **PDF 对象流与增量更新**按文件顺序解析（支持 `/ObjStm`，后出现的对象定义胜出）；不支持的流过滤器、加密文件与畸形对象流会带诊断信息失败，而不是静默返回截断文本。外部 PDF 输出同样受 `maxPages` 与 `maxChars` 限制。
- **整份文档读入内存。** 文档（包括 PDF）在解析前整份读入内存，受 `maxBytes`（默认 100 MiB）约束；解析不是流式的。
- **不做完整 xref/Extends 遍历。** 对象流与增量更新按文件顺序读取；不重建完整交叉引用表或 `/Extends` 链，因此异常 PDF 可能以解析诊断失败。
- **已验证：** 2026-11-10，Ubuntu 24.04 + poppler `pdftotext` 24.02.0，`pdftotext` 与 `command` 两条外部路径，两页合成 PDF → `p.1`/`p.2` 页码锚点；无文本层 PDF 会 fail-closed。OCR 本身未测（本机未安装 OCR 二进制，也不捆绑）。
- **缺少 `ToUnicode` 的 CID 字体** 会渲染成替换字符；每页都会产生一条警告。
- **PDF 表格** 不做重建。
- **HTML** 采用标签扫描，而不是完整的 HTML5 解析器；畸形标记会优雅降级，但可能丢失嵌套结构。
- **LaTeX** 是一个结构化扫描器：不跟进 `\input`，不展开自定义宏，只扁平化常见的文本命令。
- **`.docx` / 归档文件** 按设计拒绝。

## 评测

![dsh-doc-anchor 评测：本检出里的真实测试运行 —— 抽取、运行时、工具面与包契约共 59 项通过，5 项外部 pdftotext 集成测试因本机未装该二进制而跳过](https://raw.githubusercontent.com/PerryLink/dsh-doc-anchor/main/docs/assets/dsh-doc-anchor-demo.gif)

*示意渲染（Illustrative mockup）：由真实命令输出渲染的示意帧，不是真实截图。*

*动图是本检出里 `pnpm test` 的真实输出（2026-11-21 复跑）。5 项外部 `pdftotext` 集成测试因本机未安装该二进制而跳过；其余用例覆盖的是内置路径。*

- **59 个测试 / 6 个文件**：抽取（文本、markdown、HTML、LaTeX、PDF，含 FlateDecode、ToUnicode CMap、多页偏移、加密、页数上限、扫描件，以及文档以块级标签开头时的 HTML 偏移）、运行时（路径逃逸、符号链接逃逸、大小上限、persist=false、记录写入、锚点上限的截断边界与校验、不产生证据冲突的重复锚定、Unicode 大小写不敏感的 locate 偏移）、工具（schema、成功/失败渲染、locate 与 tables 端到端、不支持的 `doc_tables` 输入）、包契约。
- **合成 PDF fixture** 在测试中构建（`test/fixtures/make-pdf.ts`）—— 仓库不提交任何受版权保护的 PDF；“真实世界 PDF 语料”是一个明示的缺口，而不是被声称的结果。
- 本插件**不声称 precision / recall 数字**；它是基础设施。检测器指标属于 `dsh-cite-verify` / `dsh-claim-check` / `dsh-statcheck`。

## 开发

```sh
pnpm install
pnpm run typecheck
pnpm test
pnpm run build
pnpm run verify:package
```

## 许可

Apache-2.0。运行时不含任何第三方代码。

## 家族与致谢

<details>
<summary>展开全部插件</summary>

| 插件 | 状态 |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 已退役 — 见仓库 README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 已冻结 — 见仓库 README |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 已冻结 — 见仓库 README |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 已退役 — 见仓库 README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 已退役 — 见仓库 README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
