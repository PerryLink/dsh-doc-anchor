# dsh-doc-anchor

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**PDF・HTML・LaTeX・Markdown 文書を、不変のバイト＆テキストスナップショット付きで位置特定可能な REP v1 証跡サーフェスへ変換します。**

- **互換性**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC デフォルトモード対応）· Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0

![dsh-doc-anchor ツールカード](docs/assets/dsh-doc-anchor-tool-card-2026-12-13.png)

## 概要

`dsh-doc-anchor` は DeepSeek Harness 研究プラグイン群の文書証跡抽出レイヤーです。ローカルの PDF・HTML・LaTeX・Markdown から元バイト列と抽出テキストの 2 つの不変 SHA-256 スナップショットを作成し、ページ・見出し・表・段落アンカーおよび正確な文字位置を **REP v1** レコードとして記録します。

これにより `dsh-claim-verify`・`dsh-cite-verify`・`dsh-statcheck`・`dsh-research-report` などが未検証の要約ではなく正確な文書座標を参照できます。

## クイックスタート

DeepSeek Harness プロファイルにインストールします：

```bash
dsh plugin --profile <name> add dsh-research-core dsh-doc-anchor
```

`doc_anchor` で `./paper.pdf` から REP v1 アンカーを生成し、`doc_locate` で逐語引用を検索、`doc_tables` で HTML/LaTeX 表を抽出します。

## 主な機能

- **二重不変スナップショット（`doc_anchor`）**: 元ファイルバイトと抽出テキストをハッシュ保存し、ページ・見出し（`h1..h6`）・表（`t.N`）・段落（`para.N`）のアンカーと `charStart`/`charEnd` を生成します。
- **正確な引用位置検索（`doc_locate`）**: 保存済みテキストを逐語検索し、PDF ページ番号と文字範囲を返します。
- **構造化表抽出（`doc_tables`）**: HTML `<table>` と LaTeX `tabular` を解析し、PDF については推測せず警告を返します。
- **単独／共有ストア対応**: `ctx.researchEvidence` があればそちらへ、なければローカル `.doc-anchor` ストアへ書き込みます。

## 動作の仕組み

![dsh-doc-anchor 抽出・アンカー化フロー](docs/assets/dsh-doc-anchor-flow-v5-light.svg)

1. `doc_anchor` が `workspaceRoot` 境界と容量・ページ・文字上限を検証しテキストを抽出します。
2. 元バイト列と抽出テキストを不変スナップショット化し、構造アンカーを REP v1 に索引付けします。
3. `doc_locate` と `doc_tables` がスナップショットを直接参照し、決定論的な検証を保証します。

## コマンド・ツール・UI

| ツール | 用途 |
| :--- | :--- |
| `doc_anchor` | テキスト抽出・バイト/テキストスナップショット保存・ページ/節/表/段落アンカーと REP v1 生成 |
| `doc_locate` | 保存済みテキストスナップショットから逐語引用の文字範囲と PDF ページ番号を特定 |
| `doc_tables` | アンカー済み文書から HTML `<table>`・LaTeX `tabular` 構造を抽出 |

## 設定

バイト・ページ・文字上限、外部 PDF バックエンド（`builtin`・`pdftotext`・`command`）、パラメータスキーマは [docs/configuration.md](docs/configuration.md) を参照してください。

## セキュリティ境界・権限・既知の制限

- **厳格なパス制限とアーカイブ拒否**: `workspaceRoot` 外へのトラバーサルやシンボリックリンク脱出、および DOCX/ODT/EPUB/ZIP などのアーカイブ展開を拒否します。
- **文書コード非実行**: HTML `<script>`/`<style>` を除去し、LaTeX マクロ展開や `\input` 追跡は行いません。
- **内蔵 OCR・PDF 表再構成なし**: スキャン PDF は `PARSE_FAILED` を返し、PDF 表抽出は推測せず警告付きで空を返します。

## 互換性

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC デフォルトモード対応）· Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0。

## 拡張と高度な使い方

- **外部 PDF 抽出**: `ctx.subprocess` 経由でシェル不使用の `pdf.backend: "pdftotext"` または `"command"`（`{input}` テンプレート）を設定可能です。
- **後段検証連携**: 返却された `evidenceId` を `dsh-claim-verify`（`claim_bind`）や `dsh-statcheck` に直接渡せます。

## よくある質問

- **`doc_anchor` は文書を要約・翻訳しますか？** いいえ。バイト再現性を保つため生テキストと正確な座標のみを抽出します。
- **PDF が `maxPages`（既定 500）を超えるとどうなりますか？** 静かに切り捨てず `PAGE_LIMIT` エラーを明示的に返します。

## エコシステムと相互運用性

`dsh-research-pack` に同梱され、`dsh-research-core` および研究プラグイン群の文書取り込み基盤を担います。一覧は [docs/family.md](docs/family.md) を参照してください。

## 開発とライセンス

```bash
pnpm install
pnpm test
pnpm build
```

[Apache-2.0 ライセンス](LICENSE)で提供されます。コミュニティプラグインであり DeepSeek 公式ではありません。
