# dsh-doc-anchor

**将 PDF、HTML、LaTeX 与 Markdown 文档转化为可定位的 REP v1 证据表面，生成原始字节与提取文本双重不可变快照。**

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]() [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[English](README-en.md)

![dsh-doc-anchor 在 DeepSeek Harness Web UI 中的真实工具结果卡片](docs/assets/dsh-doc-anchor-tool-card-2026-12-13.png)

<!-- automd:npm-downloads -->
> npm 累计下载量：**4,771**（2026-11-08 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-doc-anchor)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

## 简介

`dsh-doc-anchor` 是 DeepSeek Harness 科研插件家族的文档证据化底座。它将本地 PDF、HTML、LaTeX 与 Markdown 文档转化为两份不可变 SHA-256 快照（原始字节与提取文本），为页、章节、表格与段落建立精确字符偏移锚点，并生成标准 **REP v1** 证据记录。

下游的 `dsh-claim-verify`、`dsh-cite-verify`、`dsh-statcheck` 与 `dsh-research-report` 均可直接引用这些可复算坐标，而无需轻信模型摘要。

## 快速上手

在 DeepSeek Harness 配置中同时安装核心协议与本插件：

```bash
dsh plugin --profile <name> add dsh-research-core dsh-doc-anchor
```

安装后在对话中直接试一句：`用 doc_anchor 为 ./paper.pdf 建立 REP v1 证据锚点，再用 doc_locate 定位原文“实验方法”`。需要读取 HTML/LaTeX 表格网格时可继续调用 `doc_tables`。

## 核心能力

- **双重不可变快照（`doc_anchor`）**：对原始文件字节与提取文本层分别计算 SHA-256 快照，生成页（`page`）、标题（`h1..h6`）、表格（`t.N`）与段落（`para.N`）的精确 `charStart`/`charEnd` 锚点。
- **原文逐字定位（`doc_locate`）**：在已存文本快照中精确匹配引述片段，并自动映射回 PDF 页码与字符区间。
- **结构化表格读取（`doc_tables`）**：直接解析 HTML `<table>` 与 LaTeX `tabular` 网格；面对 PDF 时明确告警，绝不虚构还原表格。
- **共享或独立运行**：宿主挂载 `ctx.researchEvidence` 时自动写入共享证据库，独立安装时则在 `.doc-anchor` 下建立本地 `EvidenceStore`。

## 工作原理

![dsh-doc-anchor 提取与锚定流程图](docs/assets/dsh-doc-anchor-flow-v5-light.svg)

1. `doc_anchor` 校验目标路径是否严格位于 `workspaceRoot` 内并检查字节/页数/字符上限，随后提取文档文本层。
2. 系统将原始字节与提取文本存入内容寻址快照，并把所有结构锚点写入 REP v1 记录。
3. `doc_locate` 与 `doc_tables` 直接回读快照数据，保证每次引述或表格引用都可确定性复核。

## 命令、工具与界面

| 工具名 | 用途 |
| --- | --- |
| `doc_anchor` | 提取文档文本、生成双重快照并输出页/节/表/段锚点与 REP v1 记录 |
| `doc_locate` | 在文本快照中精确检索原文片段并返回字符范围及 PDF 页码 |
| `doc_tables` | 解析已锚定文档中的 HTML `<table>` 与 LaTeX `tabular` 表格结构 |

## 配置

字节/页数/字符上限、可选外部 PDF 提取后端（`builtin`、`pdftotext`、`command`）及全部工具参数说明，请参阅 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **严格路径隔离与拒绝压缩包**：使用 `realpath` 拦截路径穿越与符号链接逃逸，直接拒绝 DOCX/ODT/EPUB/ZIP 等压缩容器，杜绝解压炸弹风险。
- **零文档代码执行**：剥离 HTML `<script>`/`<style>`，不展开 LaTeX 宏，不跟随 `\input` 外部文件。
- **无内置 OCR 与 PDF 表格重建**：纯扫描版 PDF 会明确返回 `PARSE_FAILED`（可按需配置外部 `pdftotext` 或命令后端）；PDF 表格返回空数组并给出告警。

## 兼容性

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1` · Node.js `>=24.9.0 <25 || >=26.13.1` · 系统：Windows / macOS / Linux · 许可证：Apache-2.0
<!-- automd:compat -->

## 扩展与进阶

- **接入外部 PDF 提取器**：在配置中启用 `pdf.backend: "pdftotext"` 或 `command`（通过 `ctx.subprocess` 无 shell 参数数组调用）处理复杂排版 PDF。
- **串联下游核验**：将返回的 `evidenceId` 直接交给 `dsh-claim-verify`（`claim_bind`）或 `dsh-statcheck`。

## FAQ

**`doc_anchor` 会对文档进行翻译或总结吗？**
不会。它只提取原始文本层与精确坐标，确保下游核验具备字节级可复算性。

**PDF 超过 `maxPages`（默认 500 页）时会截断吗？**
不会。工具会直接返回明确的 `PAGE_LIMIT` 错误，绝不静默截断。

## 生态与互操作

`dsh-doc-anchor` 已内置于 `dsh-research-pack` 合集包，是 `dsh-research-core` 与各科研核验插件的统一文档接入层。完整 99 个插件目录请参阅 [docs/family.md](docs/family.md)。

## 开发与许可证

```bash
pnpm install
pnpm test
pnpm build
```

基于 [Apache-2.0 许可证](LICENSE) 开源。社区插件，与 DeepSeek 官方无关。

<!-- automd:footer -->
