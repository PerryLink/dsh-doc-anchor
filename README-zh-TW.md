# dsh-doc-anchor

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**將 PDF、HTML、LaTeX 與 Markdown 文件轉化為可定位的 REP v1 證據表面，留存原始位元組與擷取文字雙重不可變快照。**

- **相容性**：DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` PTC 預設模式）· Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0

![dsh-doc-anchor 工具卡片](docs/assets/dsh-doc-anchor-tool-card-2026-12-13.png)

## 概覽

`dsh-doc-anchor` 是 DeepSeek Harness 研究外掛家族的文件證據擷取層，將本機 PDF、HTML、LaTeX 與 Markdown 檔案轉為兩份不可變 SHA-256 快照（原始位元組與純文字層），建立頁、標題、表格與段落錨點及精確字元偏移，並寫入 **REP v1** 證據記錄。

下游外掛如 `dsh-claim-verify`、`dsh-cite-verify`、`dsh-statcheck` 與 `dsh-research-report` 可直接引用精確座標而非未驗證摘要。

## 快速開始

將 `dsh-research-core` 與 `dsh-doc-anchor` 安裝至設定檔：

```bash
dsh plugin --profile <name> add dsh-research-core dsh-doc-anchor
```

對 `./paper.pdf` 執行 `doc_anchor` 建立 REP v1 錨點，使用 `doc_locate` 逐字定位引文，或以 `doc_tables` 擷取結構化 HTML/LaTeX 表格。

## 核心能力

- **雙重不可變快照（`doc_anchor`）**：同時雜湊並儲存原始檔案位元組與擷取文字，產生頁、標題（`h1..h6`）、表格（`t.N`）與段落（`para.N`）錨點及 `charStart`/`charEnd` 偏移。
- **精確引文定位（`doc_locate`）**：在已存快照文字中逐字檢索並回傳 PDF 頁碼與字元範圍。
- **結構化表格解析（`doc_tables`）**：精準解析 HTML `<table>` 與 LaTeX `tabular`；面對 PDF 明確警示而不臆測重建。
- **獨立或共享儲存**：掛載 `ctx.researchEvidence` 時自動寫入，否則回退至本機 `.doc-anchor` 儲存庫。

## 工作原理

![dsh-doc-anchor 擷取與錨定流程圖](docs/assets/dsh-doc-anchor-flow-v5-light.svg)

1. `doc_anchor` 驗證 `workspaceRoot` 路徑邊界與大小／頁數／字元上限，再擷取文件純文字。
2. 原始位元組與擷取文字經雜湊存為不可變快照，結構錨點寫入 REP v1 記錄。
3. `doc_locate` 與 `doc_tables` 直接讀取快照，確保每次引文與表格參照皆可確定性複核。

## 命令、工具與介面

| 工具 | 用途 |
| :--- | :--- |
| `doc_anchor` | 擷取文字、保存位元組與文字快照並建立頁／節／表／段錨點與 REP v1 記錄 |
| `doc_locate` | 在已存快照中逐字定位引文並回傳精確字元範圍與 PDF 頁碼 |
| `doc_tables` | 從已錨定文件擷取 HTML `<table>` 與 LaTeX `tabular` 網格 |

## 設定

位元組／頁數／字元上限、選用外部 PDF 後端（`builtin`、`pdftotext`、`command`）與完整參數結構見 [docs/configuration.md](docs/configuration.md)。

## 安全邊界、權限與已知限制

- **嚴格路徑邊界與零封存解壓**：拒絕越界路徑、符號連結逃逸及壓縮格式（DOCX、ODT、EPUB、ZIP）。
- **不執行文件內容**：剝離 HTML `<script>`/`<style>`，不展開 LaTeX 巨集亦不追蹤 `\input`。
- **無內建 OCR 或 PDF 表格重建**：掃描版 PDF 回報 `PARSE_FAILED`；PDF 表格擷取回傳空值並附警告。

## 相容性

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` PTC 預設模式）· Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0。

## 擴充與進階用法

- **外部 PDF 擷取**：透過 `ctx.subprocess` 設定 `pdf.backend: "pdftotext"` 或 `"command"`（無 shell 顯式 `{input}` 參數範本）。
- **下游核驗**：將 `evidenceId` 直接傳入 `dsh-claim-verify`（`claim_bind`）或 `dsh-statcheck`。

## 常見問題

- **`doc_anchor` 會摘要或翻譯文件嗎？** 不會，僅擷取原始文字與精確座標以維持位元組級可重現性。
- **PDF 超過 `maxPages`（預設 500）會如何處理？** 明確回報 `PAGE_LIMIT` 錯誤，絕不靜默截斷。

## 生態與互通

收錄於 `dsh-research-pack`，作為 `dsh-research-core` 與研究家族外掛的文件入口層。詳見 [docs/family.md](docs/family.md)。

## 開發與授權

```bash
pnpm install
pnpm test
pnpm build
```

採用 [Apache-2.0 授權條款](LICENSE)。社群外掛，與 DeepSeek 無官方隸屬關係。
