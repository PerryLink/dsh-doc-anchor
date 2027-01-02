# dsh-doc-anchor（文档证据锚点）

面向 DeepSeek Harness 研究插件家族的文档证据提取层：将本地 PDF、HTML、LaTeX 与 Markdown 转化为原始字节与提取文本双重 SHA-256 不可变快照，构建页/节/表/段锚点与精确字符偏移，并写入 **REP v1** 证据记录。

![dsh-doc-anchor 工具卡片](assets/dsh-doc-anchor-tool-card-2026-12-13.png)

## 适用场景

- **论文与报告可追溯引用**：为 `dsh-claim-verify`、`dsh-statcheck`、`dsh-research-report` 提供字节级可复核的页码与字符坐标。
- **逐字引文检索与表格解析**：在不可变文本快照上精确查找原句，或无损解析 HTML `<table>` 与 LaTeX `tabular` 网格。

## 核心工具

- **`doc_anchor`**：校验工作区边界与容量/页数上限，提取文本、存双份不可变快照并建立结构锚点与 REP v1 记录。
- **`doc_locate`**：在快照文本中逐字定位引文，返回 PDF 页码与精确 `charStart`/`charEnd`。
- **`doc_tables`**：解析 HTML `<table>` 与 LaTeX `tabular` 结构化网格（对 PDF 明确告警而不臆测重建）。

## 工作流程

![dsh-doc-anchor 提取与锚定流程图](assets/dsh-doc-anchor-flow-v5-light.svg)

## 安装与配置

```bash
dsh plugin --profile <name> add dsh-research-core dsh-doc-anchor
```

容量/页数上限与外部 PDF 后端（`builtin` / `pdftotext` / `command`）配置详见 `docs/configuration.md`。

## 安全边界与兼容性

- **严格路径隔离与零压缩解包**：拒绝越界路径、符号链接逃逸与 DOCX/ODT/EPUB/ZIP 归档。
- **无文档代码执行**：剥离 HTML `<script>`/`<style>`，不展开 LaTeX 宏或 `\input`；不含内置 OCR，超页报 `PAGE_LIMIT`。
- **兼容环境**：DSH `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式）· Node `^24.22.3 || >=26.13.1` · Apache-2.0。
