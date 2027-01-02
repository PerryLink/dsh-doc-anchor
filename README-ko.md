# dsh-doc-anchor

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**PDF, HTML, LaTeX, Markdown 문서를 불변 바이트·텍스트 스냅샷과 위치 추적 가능한 REP v1 증거 표면으로 변환합니다.**

- **호환성**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC 기본 모드 지원) · Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0

![dsh-doc-anchor 도구 카드](docs/assets/dsh-doc-anchor-tool-card-2026-12-13.png)

## 개요

`dsh-doc-anchor`는 DeepSeek Harness 연구 플러그인 제품군의 문서-증거 추출 계층입니다. 로컬 PDF, HTML, LaTeX, Markdown 파일을 두 개의 불변 SHA-256 스냅샷(원본 바이트와 추출 텍스트)으로 저장하고, 페이지·제목·표·문단 앵커와 정확한 문자 오프셋을 **REP v1** 레코드로 기록합니다.

이후 `dsh-claim-verify`, `dsh-cite-verify`, `dsh-statcheck`, `dsh-research-report` 등이 미검증 요약 대신 정확한 문서 좌표를 인용할 수 있습니다.

## 빠른 시작

DeepSeek Harness 프로필에 설치합니다:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-doc-anchor
```

`./paper.pdf`에 `doc_anchor`를 실행해 REP v1 앵커를 생성하고, `doc_locate`로 축어 인용을 찾거나 `doc_tables`로 HTML/LaTeX 표를 추출하세요.

## 핵심 기능

- **이중 불변 스냅샷(`doc_anchor`)**: 원본 바이트와 추출 텍스트를 해시 저장하고 페이지·제목(`h1..h6`)·표(`t.N`)·문단(`para.N`) 앵커와 `charStart`/`charEnd`를 생성합니다.
- **정확한 인용 위치 탐색(`doc_locate`)**: 저장된 텍스트를 축어 검색하여 PDF 페이지 번호와 문자 범위를 매핑합니다.
- **구조화 표 파서(`doc_tables`)**: HTML `<table>` 및 LaTeX `tabular`를 파싱하며 PDF는 추측 재구성 대신 경고를 반환합니다.
- **단독 또는 공유 저장소**: `ctx.researchEvidence`가 있으면 기록하고 없으면 로컬 `.doc-anchor` 저장소로 폴백합니다.

## 작동 방식

![dsh-doc-anchor 추출 및 앵커링 흐름](docs/assets/dsh-doc-anchor-flow-v5-light.svg)

1. `doc_anchor`가 `workspaceRoot` 경계 및 바이트·페이지·문자 상한을 확인한 뒤 텍스트를 추출합니다.
2. 원본 바이트와 추출 텍스트를 불변 스냅샷으로 해시 저장하고 구조 앵커를 REP v1에 색인합니다.
3. `doc_locate`와 `doc_tables`가 스냅샷에서 직접 읽어 결정론적 검증을 유지합니다.

## 명령, 도구 및 UI

| 도구 | 용도 |
| :--- | :--- |
| `doc_anchor` | 텍스트 추출, 바이트·텍스트 스냅샷 저장 및 페이지·절·표·문단 앵커와 REP v1 레코드 생성 |
| `doc_locate` | 저장된 텍스트 스냅샷에서 축어 인용의 정확한 문자 범위와 PDF 페이지 번호 조회 |
| `doc_tables` | 앵커링된 문서에서 HTML `<table>` 및 LaTeX `tabular` 그리드 추출 |

## 설정

바이트·페이지·문자 상한, 외부 PDF 백엔드(`builtin`, `pdftotext`, `command`) 및 전체 스키마는 [docs/configuration.md](docs/configuration.md)를 참고하세요.

## 보안 경계, 권한 및 알려진 제한 사항

- **엄격한 경로 경계 및 압축 해제 금지**: `workspaceRoot` 밖 경로 이탈·심볼릭 링크 탈출 및 아카이브(DOCX, ODT, EPUB, ZIP)를 거부합니다.
- **문서 실행 금지**: HTML `<script>`/`<style>`을 제거하고 LaTeX 매크로 확장이나 `\input` 추적을 수행하지 않습니다.
- **내장 OCR·PDF 표 재구성 없음**: 스캔 PDF는 `PARSE_FAILED`를 반환하고 PDF 표 추출은 경고와 함께 빈 결과를 반환합니다.

## 호환성

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC 기본 모드 지원) · Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0.

## 확장 및 고급 사용법

- **외부 PDF 추출**: `ctx.subprocess`로 셸 없이 `pdf.backend: "pdftotext"` 또는 `"command"`(`{input}` 템플릿)를 설정할 수 있습니다.
- **후속 검증 연계**: 반환된 `evidenceId`를 `dsh-claim-verify`(`claim_bind`) 또는 `dsh-statcheck`에 바로 전달합니다.

## 자주 묻는 질문

- **`doc_anchor`가 문서를 요약하거나 번역하나요?** 아니요. 바이트 재현성을 유지하기 위해 원문 텍스트와 정확한 좌표만 추출합니다.
- **PDF가 `maxPages`(기본 500)를 초과하면 어떻게 되나요?** 임의로 잘라내지 않고 `PAGE_LIMIT` 오류를 명확히 반환합니다.

## 생태계 및 상호 운용성

`dsh-research-pack`에 포함되며 `dsh-research-core` 및 형제 연구 플러그인의 문서 수집 계층으로 동작합니다. 목록은 [docs/family.md](docs/family.md)를 참고하세요.

## 개발 및 라이선스

```bash
pnpm install
pnpm test
pnpm build
```

[Apache-2.0 라이선스](LICENSE)로 배포됩니다. 커뮤니티 플러그인이며 DeepSeek 공식 프로젝트가 아닙니다.
