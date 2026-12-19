export const UNPARSEABLE_PAGE_MARKER = '[需OCR/人工核查]';

export type OptionalPdfProvider = 'none' | 'grobid' | 'mineru' | 'pymupdf';

export interface PageExtractionResult {
  pageNumber: number;
  text: string;
  provider: OptionalPdfProvider;
  needsOcr: boolean;
  marker?: string;
}

/**
 * Keeps GROBID / MinerU / PyMuPDF strictly as optional external providers.
 * When a scanned or empty page cannot be extracted, emits an explicit
 * `[需OCR/人工核查]` gap marker rather than silently dropping the page.
 */
export function evaluatePageExtraction(input: {
  pageNumber: number;
  extractedText: string;
  provider?: OptionalPdfProvider;
  minMeaningfulChars?: number;
}): PageExtractionResult {
  const provider = input.provider ?? 'none';
  const minChars = input.minMeaningfulChars ?? 16;
  const trimmed = String(input.extractedText || '').trim();

  if (trimmed.length < minChars) {
    return {
      pageNumber: input.pageNumber,
      text: UNPARSEABLE_PAGE_MARKER,
      provider,
      needsOcr: true,
      marker: UNPARSEABLE_PAGE_MARKER,
    };
  }

  return {
    pageNumber: input.pageNumber,
    text: trimmed,
    provider,
    needsOcr: false,
  };
}
