# dsh-doc-anchor

**PDF, HTML, LaTeX और Markdown दस्तावेज़ों को अपरिवर्तनीय बाइट और टेक्स्ट स्नैपशॉट के साथ खोजे जाने योग्य REP v1 साक्ष्य सतहों में बदलें।**

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]() [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

![dsh-doc-anchor real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-doc-anchor-tool-card-2026-12-13.png)

<!-- automd:npm-downloads -->
> npm कुल डाउनलोड: **4,771** (2026-11-08 से 2026-12-21, [आधिकारिक API](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-doc-anchor); npm आधिकारिक गणना, CI/मिरर/बॉट सहित)
<!-- /automd:npm-downloads -->

## अवलोकन

`dsh-doc-anchor` DeepSeek Harness शोध प्लगइन परिवार की दस्तावेज़-से-साक्ष्य निष्कर्षण परत है। यह स्थानीय PDF, HTML, LaTeX और Markdown फ़ाइलों को दो अपरिवर्तनीय SHA-256 स्नैपशॉट (मूल बाइट्स और निकाला गया पाठ) में बदलता है, सटीक वर्ण ऑफ़सेट के साथ पृष्ठ, अनुभाग, तालिका और पैराग्राफ़ एंकर अनुक्रमित करता है, और एक **REP v1** साक्ष्य रिकॉर्ड लिखता है।

इसके बाद `dsh-claim-verify`, `dsh-cite-verify`, `dsh-statcheck` और `dsh-research-report` जैसे डाउनस्ट्रीम प्लगइन असत्यापित सारांशों पर निर्भर होने के बजाय सटीक दस्तावेज़ निर्देशांक उद्धृत कर सकते हैं।

## त्वरित शुरुआत

अपने DeepSeek Harness प्रोफ़ाइल में `dsh-research-core` और `dsh-doc-anchor` इंस्टॉल करें:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-doc-anchor
```

स्थानीय PDF, HTML, LaTeX या Markdown फ़ाइल पर `doc_anchor` चलाएँ, फिर शब्दशः उद्धरणों के सटीक वर्ण/पृष्ठ ऑफ़सेट खोजने के लिए `doc_locate` या संरचित HTML/LaTeX तालिकाओं का निरीक्षण करने के लिए `doc_tables` कॉल करें।

## मुख्य क्षमताएँ

- **दोहरे अपरिवर्तनीय स्नैपशॉट (`doc_anchor`)**: मूल फ़ाइल बाइट्स और निकाले गए पाठ दोनों को हैश और संग्रहीत करता है, तथा सटीक `charStart`/`charEnd` ऑफ़सेट के साथ पृष्ठ, शीर्षक (`h1..h6`), तालिका (`t.N`) और पैराग्राफ़ (`para.N`) एंकर बनाता है।
- **सटीक उद्धरण लोकेटर (`doc_locate`)**: संग्रहीत निकाले गए पाठ में शब्दशः खोज करता है और मिलान को PDF पृष्ठ संख्या और सटीक वर्ण सीमाओं पर मैप करता है।
- **संरचित तालिका रीडर (`doc_tables`)**: HTML `<table>` और LaTeX `tabular` संरचनाओं को सटीकता से पार्स करता है; पुनर्निर्मित ग्रिड का अनुमान लगाने के बजाय PDF पर स्पष्ट चेतावनी देता है।
- **स्टैंडअलोन या साझा स्टोर**: माउंट होने पर स्वचालित रूप से `ctx.researchEvidence` में लिखता है, या स्थानीय `.doc-anchor` `EvidenceStore` पर फ़ॉलबैक करता है।

## यह कैसे काम करता है

![dsh-doc-anchor extraction and anchoring flow](docs/assets/dsh-doc-anchor-flow-v5-light.svg)

1. `doc_anchor` `workspaceRoot` के भीतर पथ सीमा मान्य करता है, बाइट/पृष्ठ/वर्ण सीमाएँ जांचता है, और PDF, HTML, LaTeX या Markdown से कच्चा पाठ निकालता है।
2. मूल बाइट्स और निकाले गए पाठ को अपरिवर्तनीय स्नैपशॉट में हैश किया जाता है, और संरचनात्मक एंकर को REP v1 रिकॉर्ड में अनुक्रमित किया जाता है।
3. `doc_locate` और `doc_tables` सीधे संग्रहीत स्नैपशॉट से पढ़ते हैं ताकि प्रत्येक उद्धरण या तालिका संदर्भ नियतात्मक रूप से सत्यापन योग्य रहे।

## कमांड, टूल और UI

| टूल | उद्देश्य |
| --- | --- |
| `doc_anchor` | पाठ निकालता है, बाइट और पाठ स्नैपशॉट सहेजता है, और REP v1 रिकॉर्ड के साथ पृष्ठ/अनुभाग/तालिका/पैराग्राफ़ एंकर बनाता है |
| `doc_locate` | संग्रहीत पाठ स्नैपशॉट में सटीक वर्ण सीमाओं और PDF पृष्ठ संख्याओं के साथ शब्दशः उद्धरण खोजता है |
| `doc_tables` | एंकर किए गए दस्तावेज़ों से संरचित HTML `<table>` और LaTeX `tabular` ग्रिड निकालता है |

## कॉन्फ़िगरेशन

बाइट/पृष्ठ/वर्ण सीमाएँ, वैकल्पिक बाहरी PDF बैकएंड (`builtin`, `pdftotext`, `command`) और पूर्ण टूल पैरामीटर स्कीमा [docs/configuration.md](docs/configuration.md) में प्रलेखित हैं।

## सुरक्षा सीमाएँ, अनुमतियाँ और ज्ञात सीमाएँ

- **सख्त पथ नियंत्रण और शून्य आर्काइव**: `workspaceRoot` से बाहर पथ ट्रैवर्सल और सिमलिंक एस्केप को अस्वीकार करता है; आर्काइव फ़ॉर्मेट (DOCX, ODT, EPUB, ZIP) को नाम से अस्वीकार करता है ताकि कुछ भी अनपैक न हो।
- **कोई दस्तावेज़ निष्पादन नहीं**: HTML `<script>`/`<style>` हटाता है, कभी LaTeX मैक्रो विस्तारित नहीं करता और कभी `\input` निर्देशों का पालन नहीं करता।
- **कोई बंडल OCR या PDF तालिका पुनर्निर्माण नहीं**: स्कैन किए गए PDF स्पष्ट `PARSE_FAILED` लौटाते हैं (वैकल्पिक बाहरी `pdftotext`/`command` बैकएंड समर्थित); PDF तालिका निष्कर्षण अनुमान लगाने के बजाय चेतावनी के साथ खाली लौटता है।

## संगतता

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1` · Node.js `>=24.9.0 <25 || >=26.13.1` · OS: Windows / macOS / Linux · License: Apache-2.0
<!-- automd:compat -->

## विस्तार और उन्नत उपयोग

- **बाहरी PDF निष्कर्षण**: जटिल PDF के लिए `ctx.subprocess` के माध्यम से स्पष्ट `{input}` argv टेम्पलेट (बिना शेल) के साथ `pdf.backend: "pdftotext"` या `pdf.backend: "command"` कॉन्फ़िगर करें।
- **डाउनस्ट्रीम सत्यापन**: लौटाए गए `evidenceId` को सीधे `dsh-claim-verify` (`claim_bind`) या `dsh-statcheck` में पास करें।

## सामान्य प्रश्न

**क्या `doc_anchor` दस्तावेज़ों का सारांश बनाता है या अनुवाद करता है?**
नहीं। यह कच्ची पाठ परत और सटीक निर्देशांक निकालता है ताकि डाउनस्ट्रीम सत्यापन बाइट-पुनरुत्पादनीय बना रहे।

**यदि कोई PDF `maxPages` (डिफ़ॉल्ट 500) से अधिक हो जाए तो क्या होता है?**
टूल दस्तावेज़ को चुपचाप काटने के बजाय स्पष्ट रूप से `PAGE_LIMIT` के साथ विफल होता है।

## पारिस्थितिकी तंत्र और अंतर-संचालनीयता

`dsh-doc-anchor` `dsh-research-pack` में बंडल किया गया है और `dsh-research-core` तथा सहयोगी शोध प्लगइन के लिए प्राथमिक दस्तावेज़ इनजेशन परत के रूप में कार्य करता है। सभी 99 प्लगइन [docs/family.md](docs/family.md) में देखें।

## विकास और लाइसेंस

```bash
pnpm install
pnpm test
pnpm build
```

[Apache-2.0 लाइसेंस](LICENSE) के तहत लाइसेंस प्राप्त। सामुदायिक प्लगइन, DeepSeek से संबद्ध नहीं।

<!-- automd:footer -->
