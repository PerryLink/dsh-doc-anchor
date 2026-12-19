<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-doc-anchor/main/docs/assets/dsh-doc-anchor-tool-card-2026-12-13.png" width="100%" alt="dsh-doc-anchor का वास्तविक टूल-परिणाम कार्ड: DeepSeek Harness Web UI में doc_anchor कॉल खुला हुआ, उसके इनपुट आर्ग्युमेंट और PDF एंकरिंग परिणाम (2 पेज / 74 अक्षर / 2 पेज एंकर; दो अपरिवर्तनीय स्नैपशॉट — मूल बाइट्स और निकाला गया टेक्स्ट — का sha256, REP एविडेंस id और रिकॉर्ड पाथ, साथ में अंतर्निहित एक्सट्रैक्टर की दो फ़ॉन्ट चेतावनियाँ; उसी टर्न का doc_locate fatigue को पेज 2, अक्षर 53–60 पर ले जाता है)">

<sub>वास्तविक स्क्रीनशॉट (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): <code>doc_anchor</code> टूल-परिणाम का Web UI रेंडर — इनपुट रिपॉज़िटरी की `test/fixtures/two-pages.pdf` है और आउटपुट PDF एंकरिंग परिणाम (2 पेज / 74 अक्षर / 2 पेज एंकर; दो अपरिवर्तनीय स्नैपशॉट — मूल बाइट्स और निकाला गया टेक्स्ट — का sha256, REP एविडेंस id और रिकॉर्ड पाथ, साथ में अंतर्निहित एक्सट्रैक्टर की दो फ़ॉन्ट चेतावनियाँ; उसी टर्न का doc_locate fatigue को पेज 2, अक्षर 53–60 पर ले जाता है)। सत्र वास्तविक टूल-आउटपुट से बनाए fixture से लोड हुआ, कोई mockup नहीं।</sub>

# dsh-doc-anchor

वर्तमान संस्करण `0.2.21`।

**PDF / HTML / LaTeX / Markdown दस्तावेज़ों को DeepSeek Harness के लिए ढूँढे जा सकने वाली एविडेंस सतहों में बदलता है।**

*कोई रीडर नहीं, कोई रेंडरर नहीं, कोई अनुवाद नहीं — बस निर्देशांक, अपरिवर्तनीय स्नैपशॉट, और एक एविडेंस रिकॉर्ड जिसे कोई भी दोबारा जाँच सकता है।*

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]()
[![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

</div>

---

## यह क्या करता है

`dsh-doc-anchor` रिसर्च प्लगइन परिवार का **PDF/HTML/LaTeX → एविडेंस** चरण है। यह एक सवाल का जवाब देता है: *इस दस्तावेज़ में वह पाठ ठीक कहाँ है?*

- प्रति दस्तावेज़ दो अपरिवर्तनीय स्नैपशॉट: **मूल बाइट्स** और **निकाला गया पाठ**।
- निकाले गए पाठ में लोकेटर: **पेज रेंज** (PDF), **सेक्शन** (शीर्षक), **टेबल**, **पैराग्राफ**, और सटीक अक्षर ऑफ़सेट।
- एक **REP v1 एविडेंस रिकॉर्ड** (`@perrylink/dsh-research-core`) ताकि `claim-check`, `cite-verify`, `statcheck` और `research-report` किसी सारांश पर भरोसा किए बिना दस्तावेज़ को उद्धृत कर सकें।
- वैकल्पिक सहायक: `doc_locate` (शब्दशः उद्धरण खोजना) और `doc_tables` (टेबल ग्रिड वापस पढ़ना)।

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-doc-anchor/main/docs/assets/dsh-doc-anchor-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-doc-anchor/main/docs/assets/dsh-doc-anchor-flow-v5-light.svg" width="100%" alt="dsh-doc-anchor संरचना: एक PDF, HTML, LaTeX या Markdown दस्तावेज़ पाठ और ब्लॉक में निकाला जाता है, सटीक अक्षर ऑफ़सेट के साथ पेज, सेक्शन, टेबल और पैराग्राफ लोकेटर के रूप में एंकर किया जाता है, और REP v1 एविडेंस रिकॉर्ड में सील किया जाता है जिसके स्नैपशॉट doc_locate और doc_tables वापस पढ़ते हैं">
</picture>

*संरचना: निकालना → एंकर करना → दर्ज करना; `doc_anchor` लोकेटर लौटाता है, और `doc_locate` / `doc_tables` संग्रहीत स्नैपशॉट वापस पढ़ते हैं। डायग्राम के अंदर टोकन लेबल असली एक्सट्रैक्टर, रनटाइम और टूल के नाम हैं, इसलिए एक ही चित्र पाँचों भाषाओं के लिए काम आता है।*

README का hero अब **वास्तविक टूल-परिणाम स्क्रीनशॉट** है, `docs/assets/dsh-doc-anchor-tool-card-2026-12-13.png`: `doc_anchor` रिपॉज़िटरी की `test/fixtures/two-pages.pdf` पर वास्तव में चलाया गया (स्थानीय रूप से `tool.execute()` + `tool.output.render()`; इनपुट और provider उत्तर रिपॉज़िटरी के टेस्ट fixtures या बंडल संसाधनों से हैं, और इनपुट निर्माण पास के `capture.json` में दर्ज है); इसका आउटपुट `make-session.mjs` से होस्ट द्वारा सत्यापित v4 सत्र fixture बनाया गया, अलग `DSH_HOME` में DSH dsh-v0.3.0-rc.1 Web UI ने उसे रेंडर किया और Playwright से स्क्रीनशॉट लिया गया (2026-12-13; कैप्चर पाइपलाइन: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md))। पुराने प्रोग्रामेटिक hero, फ़्लो डायग्राम और डेमो चित्र बाहरी लिंक के लिए `docs/assets/` में बने रहते हैं और इलस्ट्रेटिव mockups ही हैं।

## यह क्या नहीं करता

- **कोई अंतर्निहित OCR नहीं।** स्कैन किया गया PDF स्पष्ट `parse_failed` के साथ विफल होता है; वैकल्पिक बाहरी बैकएंड (`pdf.backend: pdftotext | command`) कॉलर-प्रदत्त एक्सट्रैक्टर चला सकता है, पर कोई बाइनरी साथ नहीं आती और विफलताएँ ज़ोरदार बनी रहती हैं।
- **PDF टेबल पुनर्निर्माण नहीं।** `doc_tables` ग्रिड गढ़ने के बजाय यही बताता है।
- **रेंडर, पढ़ना, अनुवाद या सारांश नहीं।** निकाला गया पाठ कच्ची टेक्स्ट लेयर है, केवल स्पेस में सामान्यीकृत।
- **दस्तावेज़ निष्पादन नहीं।** `<script>`/`<style>` हटा दिए जाते हैं, LaTeX मैक्रो कभी विस्तारित नहीं होते, `\input` फ़ाइलें नहीं खोजी जातीं।
- **कोई आर्काइव नहीं।** DOCX/ODT/EPUB/ZIP नाम से अस्वीकार होते हैं — कुछ भी अनपैक नहीं होता, इसलिए zip bombs के लिए कोई सतह नहीं।

## संगतता

| | |
|---|---|
| DeepSeek Harness | `dsh-v0.3.0-rc.4` (2026-12-18 को सत्यापित); `engines.dsh`: `>=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0`; DSH peer श्रेणियाँ `package.json` में हैं। |
| Node | `^22.19.0 \|\| >=24.9.0` (`24.22.1` पर परीक्षित), केवल ESM |
| Peers | `@perrylink/dsh-research-core ^0.1.0` (साझा प्रोटोकॉल), `@deepseek-ai/cordis ^4.0.5-alpha.1 || ~4.2.0-alpha.4`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 || ~3.20.0-alpha.4` |
| रनटाइम निर्भरताएँ | **शून्य** |

REP core पैकेज एक **अनिवार्य peer** है (यह साझा प्रोटोकॉल है, कोई सहोदर फ़ीचर प्लगइन नहीं)। दोनों इंस्टॉल करें:

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-doc-anchor
dsh --profile <name> --dump-config | grep -E "dsh-research-core|dsh-doc-anchor"
dsh plugin --profile <name> remove dsh-doc-anchor
```

जब `ctx.researchEvidence` माउंट होता है, एविडेंस उसी स्टोर में जाता है; नहीं तो प्लगइन `root` के नीचे अपना `EvidenceStore` बनाता है, इसलिए यह अकेले भी काम करता है।

## टूल

### `doc_anchor`

`path` **या** `content` लेता है।

| पैरामीटर | प्रकार | नोट्स |
|---|---|---|
| `path` | string | workspace-सापेक्ष या निरपेक्ष; `workspaceRoot` के अंदर रहना चाहिए (traversal और symlink escape अस्वीकृत) |
| `content` | string | इनलाइन दस्तावेज़ पाठ (`path` के साथ परस्पर अनन्य) |
| `name` | string | इनलाइन सामग्री के साथ मीडिया-टाइप पहचानने के लिए फ़ाइल नाम |
| `mediaType` | enum | `application/pdf` · `text/html` · `text/x-latex` · `text/markdown` · `text/plain` |
| `title` | string | एविडेंस शीर्षक (डिफ़ॉल्ट: फ़ाइल नाम) |
| `persist` | boolean | `false` = dry run, कोई स्नैपशॉट और कोई रिकॉर्ड नहीं |
| `maxAnchors` | integer | प्रति-कॉल सीमा (कठोर सीमा 500, REP v1) |

लौटाता है `{ ok, evidenceId, snapshotId, textSnapshotId, mediaType, pages, chars, anchorCount, truncated, anchors[], tableCount, warnings[], injectionSuspected, recordPath }`.

**एंकर `textSnapshotId` में इंडेक्स करते हैं।** `kind` या तो `page` (साथ में `page`), `section` (साथ में `label: h1..h6`), `table` (साथ में `value: t.N`) या `paragraph` (साथ में `value: para.N`) है; हर एंकर `charStart`/`charEnd` लेकर आता है।

### `doc_locate`

`{ query, evidenceId?, textSnapshotId?, maxResults?, ignoreCase? }` → `{ ok, count, hits[{charStart, charEnd, quote, page?}] }`.
निकाले गए पाठ के विरुद्ध सटीक मिलान; `evidenceId` हिट को PDF पेजों पर भी मैप करता है। शून्य हिट एक सामान्य उत्तर है।

### `doc_tables`

`{ evidenceId, maxRows? }` या `{ path, maxRows? }` → `{ ok, count, tables[{index, source, header?, rows, rowsTruncated, charStart, charEnd}], warnings[] }`.
HTML `<table>` और LaTeX `tabular` संरचनात्मक रूप से पार्स होते हैं; PDF टेबल चेतावनी के साथ खाली रिपोर्ट होती हैं।

### त्रुटि कोड

`INVALID_INPUT` · `NOT_FOUND` · `NOT_A_FILE` · `PATH_ESCAPE` · `TOO_LARGE` · `PAGE_LIMIT` · `UNSUPPORTED_TYPE` · `PARSE_FAILED` · `EMPTY_DOCUMENT` · `STORE_ERROR` · `EVIDENCE_UNKNOWN`

हर विफलता एक सामान्यीकृत `{ ok: false, error: { code, message } }` है — कोई अपवाद मॉडल तक नहीं पहुँचता।

## कॉन्फ़िगरेशन

| कुंजी | डिफ़ॉल्ट | अर्थ |
|---|---|---|
| `enabled` | `true` | `false` कोई टूल माउंट नहीं करता |
| `root` | `.doc-anchor` | स्टोर और रिकॉर्ड का रूट (workspace-सापेक्ष) |
| `workspaceRoot` | `process.cwd()` | दस्तावेज़ पथ इसके अंदर ही हल होने चाहिए |
| `maxBytes` | `104857600` | प्रति-दस्तावेज़ बाइट सीमा (100 MiB) |
| `maxPages` | `500` | PDF पेज सीमा — पार करने पर विफल, कभी काटता नहीं |
| `maxChars` | `5000000` | निकाले गए अक्षरों की सीमा — पार करने पर विफल |
| `maxAnchors` | `500` | प्रति-दस्तावेज़ एंकर सीमा (स्कीमा की कठोर सीमा 500) |
| `pdf.backend` | `builtin` | `builtin` (टेक्स्ट लेयर), `pdftotext`, या `command` (बाहरी, `ctx.subprocess` के ज़रिए) |
| `pdf.command` | — | `command` के लिए argv; इसमें `{input}` होना चाहिए (कोई shell नहीं) |
| `pdf.timeoutMs` / `pdf.maxOutputBytes` | `30000` / `20971520` | बाहरी इनवोकेशन सीमाएँ |
| `recordDir` | `anchors` | `<root>` के नीचे प्रति-दस्तावेज़ REP रिकॉर्ड |
| `persist` | `true` | स्नैपशॉट + रिकॉर्ड लिखता है |

अमान्य मान माउंट पर ज़ोरदार विफल होते हैं (उदा. `maxAnchors > 500`, `..` वाला `recordDir`)।

## सुरक्षा सीमाएँ

- **पथ सुरक्षा**: `path` workspace के विरुद्ध हल होता है, फिर `realpath` से जाँचा जाता है; `..`, बाहर के निरपेक्ष पथ और बाहर इशारा करने वाले symlinks `PATH_ESCAPE` के साथ अस्वीकृत होते हैं।
- **आकार/समय**: बाइट, पेज और अक्षर सीमाएँ पार्सिंग से पहले/दौरान लागू होती हैं; सीमा से अधिक इनपुट काटे जाने के बजाय विफल होता है।
- **अविश्वसनीय सामग्री**: दस्तावेज़ डेटा हैं। स्क्रिप्ट/स्टाइल/iframe हटा दिए जाते हैं, LaTeX कभी विस्तारित नहीं होता, और निर्देश जैसा पाठ `prompt_injection_suspected` उठाता है (सीमित, केवल-मेटाडेटा चेतावनी) बिना व्यवहार बदले।
- **कोई नेटवर्क नहीं**: प्लगइन कभी URL नहीं लाता। रिमोट कैप्चर `dsh-cite-verify` / `dsh-research-report` का काम है।
- **कोई निष्पादन नहीं**: कोई PDF JavaScript नहीं, कोई मैक्रो नहीं, कोई बाहरी संदर्भ नहीं, कोई आर्काइव निष्कर्षण नहीं।

## ज्ञात सीमाएँ (v0.1)

- **स्कैन किए गए PDF** में कोई टेक्स्ट लेयर नहीं होती → अंतर्निहित बैकएंड के साथ `PARSE_FAILED`। वैकल्पिक बाहरी बैकएंड स्पष्ट एस्केप हैच है; यह कभी साथ नहीं आता और इसकी विफलताएँ रिपोर्ट होती हैं, चुपचाप कमज़ोर नहीं की जातीं।
- **PDF ऑब्जेक्ट स्ट्रीम और इंक्रीमेंटल अपडेट** फ़ाइल क्रम में पढ़े जाते हैं (`/ObjStm` समर्थित है और बाद वाली पुनर्परिभाषा जीतती है); असमर्थित स्ट्रीम फ़िल्टर, एन्क्रिप्टेड फ़ाइलें और विकृत ऑब्जेक्ट स्ट्रीम चुपचाप कटा टेक्स्ट लौटाने के बजाय निदान के साथ विफल होते हैं। बाहरी PDF आउटपुट भी `maxPages` और `maxChars` के अधीन है।
- **पूरा दस्तावेज़ मेमोरी में।** दस्तावेज़ (PDF सहित) पार्स होने से पहले मेमोरी में पढ़ा जाता है, जो `maxBytes` (डिफ़ॉल्ट 100 MiB) तक सीमित है; पार्सिंग स्ट्रीमिंग नहीं है।
- **पूर्ण xref/Extends ट्रैवर्सल नहीं।** ऑब्जेक्ट स्ट्रीम और इंक्रीमेंटल अपडेट फ़ाइल क्रम में पढ़े जाते हैं; पूरी क्रॉस-रेफ़रेंस तालिका या `/Extends` श्रृंखला पुनर्निर्मित नहीं होती, इसलिए असामान्य PDF पार्स निदान के साथ विफल हो सकते हैं।
- **सत्यापित:** 2026-11-10, Ubuntu 24.04 पर poppler `pdftotext` 24.02.0, दोनों `pdftotext` और `command` बैकएंड, दो-पेज का सिंथेटिक PDF → `p.1`/`p.2` पेज एंकर, और बिना टेक्स्ट वाला PDF बंद रूप में विफल होता है। OCR स्वयं परीक्षित नहीं हुआ (कोई OCR बाइनरी इंस्टॉल नहीं थी; कोई साथ नहीं आती)।
- **`ToUnicode` के बिना CID फ़ॉन्ट** प्रतिस्थापन अक्षरों के रूप में रेंडर होते हैं; प्रति पेज एक चेतावनी दी जाती है।
- **PDF टेबल** पुनर्निर्मित नहीं होतीं।
- **HTML** टैग-स्कैन है, पूरा HTML5 पार्सर नहीं; विकृत मार्कअप शालीनता से कमज़ोर होता है पर नेस्टेड संरचना खो सकता है।
- **LaTeX** एक संरचनात्मक स्कैनर है: `\input` नहीं खोजा जाता, कस्टम मैक्रो विस्तारित नहीं होते, और केवल सामान्य टेक्स्ट कमांड फ़्लैट किए जाते हैं।
- **`.docx` / आर्काइव** डिज़ाइन से अस्वीकृत हैं।

## मूल्यांकन

![dsh-doc-anchor मूल्यांकन: इस चेकआउट में असली टेस्ट सूट — एक्सट्रैक्शन, रनटाइम, टूल सतह और पैकेज अनुबंध में 59 टेस्ट पास, पाँच बाहरी pdftotext इंटीग्रेशन टेस्ट छोड़े गए](https://raw.githubusercontent.com/PerryLink/dsh-doc-anchor/main/docs/assets/dsh-doc-anchor-demo.gif)

*एनिमेटेड: इस चेकआउट में `pnpm test` का इलस्ट्रेटिव मॉकअप (2026-11-21 को दोबारा चलाया गया)। पाँच बाहरी `pdftotext` इंटीग्रेशन टेस्ट छोड़े गए क्योंकि वह बाइनरी यहाँ इंस्टॉल नहीं है; बाकी सूट अंतर्निहित पथ को कवर करती है।*

- **59 टेस्ट / 6 फ़ाइलें**: एक्सट्रैक्शन (टेक्स्ट, markdown, HTML, LaTeX, PDF incl. FlateDecode, ToUnicode CMap, मल्टी-पेज ऑफ़सेट, एन्क्रिप्टेड, पेज सीमा, स्कैन, दस्तावेज़ के ब्लॉक टैग से शुरू होने पर HTML ऑफ़सेट), रनटाइम (पथ एस्केप, symlink एस्केप, आकार सीमा, persist=false, रिकॉर्ड, एंकर-सीमा ट्रंकेशन सीमा और वैलिडेशन, एविडेंस विरोध के बिना पुनः-एंकरिंग, Unicode केस-असंवेदनशील locate ऑफ़सेट), टूल (स्कीमा, सफलता/विफलता रेंडर, end-to-end locate/tables, असमर्थित `doc_tables` इनपुट), पैकेज अनुबंध।
- **सिंथेटिक PDF फ़िक्सचर** टेस्ट में बनाए जाते हैं (`test/fixtures/make-pdf.ts`) — कोई कॉपीराइटेड PDF कमिट नहीं होता, और "वास्तविक दुनिया का PDF कॉर्पस" दावा किए गए परिणाम के बजाय एक स्पष्ट अंतराल है।
- इस प्लगइन के लिए **कोई precision/recall संख्या** दावा नहीं की जाती; यह इन्फ्रास्ट्रक्चर है। डिटेक्टर मीट्रिक्स `dsh-cite-verify` / `dsh-claim-check` / `dsh-statcheck` के पास हैं।

## डेवलपमेंट

```sh
pnpm install
pnpm run typecheck
pnpm test
pnpm run build
pnpm run verify:package
```

## लाइसेंस

Apache-2.0. रनटाइम में कोई तृतीय-पक्ष कोड नहीं।

## परिवार और आभार

<details>
<summary>सभी प्लगइन खोलें</summary>

| प्लगइन | स्थिति |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 फ़्रोज़न — रेपो README देखें |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
