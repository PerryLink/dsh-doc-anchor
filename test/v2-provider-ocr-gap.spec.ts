import { describe, expect, it } from 'vitest';
import {
  UNPARSEABLE_PAGE_MARKER,
  evaluatePageExtraction,
} from '../src/v2-provider-ocr-gap.js';

describe('dsh-doc-anchor v2 optional provider and OCR gap marker', () => {
  it('marks scanned/empty pages with explicit [需OCR/人工核查]', () => {
    const scanned = evaluatePageExtraction({ pageNumber: 3, extractedText: '   ', provider: 'none' });
    expect(scanned.needsOcr).toBe(true);
    expect(scanned.text).toBe(UNPARSEABLE_PAGE_MARKER);

    const parsed = evaluatePageExtraction({
      pageNumber: 4,
      extractedText: 'Section 2: Experimental Results show significant improvement.',
      provider: 'grobid',
    });
    expect(parsed.needsOcr).toBe(false);
    expect(parsed.provider).toBe('grobid');
  });
});
