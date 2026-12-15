/**
 * HTML backend — text and structure only, never execution.
 *
 * The parser is a bounded tag scanner, not a browser: it never runs scripts,
 * never resolves external resources, and ignores `<script>` / `<style>` /
 * `<iframe>` / `<object>` content entirely. Entity references are decoded so
 * quotes and numbers match the rendered text.
 *
 * @module dsh-doc-anchor/extract/html
 */

import { normalizeBlocks } from './blocks.ts'
import { detectInjection } from './injection.ts'
import type { ExtractedBlock, ExtractedDoc, ExtractedTable, ExtractInput } from './types.ts'

/** Tags that end the current line and start a new paragraph. */
const BLOCK_TAGS = new Set([
  'address', 'article', 'aside', 'blockquote', 'div', 'dl', 'fieldset', 'figcaption', 'figure',
  'footer', 'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'hr', 'main', 'nav', 'ol',
  'p', 'pre', 'section', 'table', 'ul',
])

/** Tags that only break the line. */
const LINE_TAGS = new Set(['br', 'dd', 'dt', 'li', 'tr'])

/** Elements whose content is dropped entirely. */
const SKIPPED_ELEMENTS = new Set(['script', 'style', 'noscript', 'template', 'svg', 'iframe', 'object', 'embed'])

/** Entities that appear in academic HTML often enough to matter. */
const NAMED_ENTITIES: Readonly<Record<string, string>> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: '\u00a0',
  mdash: '—',
  ndash: '–',
  hellip: '…',
  copy: '©',
  reg: '®',
  times: '×',
  plusmn: '±',
  deg: '°',
  middot: '·',
  lsquo: '‘',
  rsquo: '’',
  ldquo: '“',
  rdquo: '”',
  minus: '−',
  sup2: '²',
  sup3: '³',
  frac12: '½',
}

/**
 * Decode HTML character references.
 * @param text - raw text node.
 * @returns decoded text.
 */
export function decodeEntities(text: string): string {
  return text.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z][a-zA-Z0-9]*);/gu, (whole, body: string) => {
    if (body.startsWith('#x') || body.startsWith('#X')) {
      const code = Number.parseInt(body.slice(2), 16)
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : whole
    }
    if (body.startsWith('#')) {
      const code = Number.parseInt(body.slice(1), 10)
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : whole
    }
    return NAMED_ENTITIES[body.toLowerCase()] ?? whole
  })
}

/** Incremental text builder: whitespace is normalized as text is appended. */
class TextBuilder {
  text = ''

  /** Current text length (anchor offsets are taken from here). */
  get length(): number {
    return this.text.length
  }

  /** Append text, collapsing whitespace and avoiding duplicate spaces. */
  push(raw: string): void {
    const collapsed = raw.replace(/\s+/gu, ' ')
    if (collapsed === '') return
    if (this.text === '' || /[\s]$/u.test(this.text)) {
      this.text += collapsed.replace(/^ /u, '')
    } else if (collapsed.startsWith(' ')) {
      this.text += collapsed
    } else {
      this.text += collapsed
    }
  }

  /** Ensure the builder ends with at least one newline (no trailing spaces). */
  newline(): void {
    this.text = this.text.replace(/[ \t]+$/u, '')
    // Leading newlines would be removed by trimStart(), shifting every offset
    // recorded before that call, so an empty buffer never gains a separator.
    if (this.text === '') return
    if (!this.text.endsWith('\n')) this.text += '\n'
  }

  /** Ensure a blank line separates blocks. */
  blank(): void {
    this.newline()
    if (this.text === '') return
    if (!this.text.endsWith('\n\n')) this.text += '\n'
  }

  /** Remove leading blank lines (safe: nothing has been anchored yet). */
  trimStart(): void {
    this.text = this.text.replace(/^\n+/u, '')
  }
}

/** One open table. */
interface OpenTable {
  readonly start: number
  readonly rows: string[][]
  headerRow: boolean
  row: string[]
  /** Text accumulator for the currently open <td>/<th>, when any. */
  cell: string | undefined
  /** True while every cell of the current row has been a `<th>`. */
  rowAllTh: boolean
  label?: string
}

/**
 * Find the '>' that closes a tag, skipping quoted attribute values and HTML
 * comments. Returns undefined when the '<' is not a complete tag opener.
 */
function tagEndOf(source: string, start: number): number | undefined {
  if (source.startsWith('<!--', start)) {
    const end = source.indexOf('-->', start + 4)
    return end === -1 ? undefined : end + 2
  }
  let quote: string | undefined
  for (let index = start + 1; index < source.length; index += 1) {
    const char = source[index]!
    if (quote !== undefined) {
      if (char === quote) quote = undefined
      continue
    }
    if (char === '"' || char === "'") {
      quote = char
      continue
    }
    if (char === '>') return index
  }
  return undefined
}

/**
 * Extract an HTML document.
 * @param input - the document bytes.
 * @returns the extraction result.
 */
export function extractHtml(input: ExtractInput): ExtractedDoc {
  const source = input.bytes.toString('utf8')
  const builder = new TextBuilder()
  const warnings: string[] = []
  const headings: ExtractedBlock[] = []
  const tables: ExtractedTable[] = []
  const openBlocks: Array<{ tag: string; start: number; level?: number }> = []
  let skipDepth = 0
  let skipTag: string | undefined
  let table: OpenTable | undefined
  let captionStart: number | undefined
  let heading: { level: number; start: number } | undefined
  let cursor = 0

  const closeHeading = (): void => {
    if (heading === undefined) return
    const text = builder.text.slice(heading.start).trim()
    if (text !== '') {
      headings.push({ kind: 'heading', level: heading.level, text, start: heading.start, end: builder.length })
    }
    heading = undefined
  }

  let scan = 0
  while (scan < source.length) {
    const tagStart = source.indexOf('<', scan)
    if (tagStart === -1) break
    const nextChar = source[tagStart + 1]
    if (nextChar === undefined || !/[A-Za-z!/?]/u.test(nextChar)) {
      scan = tagStart + 1
      continue
    }
    const tagEnd = tagEndOf(source, tagStart)
    if (tagEnd === undefined) {
      scan = tagStart + 1
      continue
    }
    const textNode = source.slice(cursor, tagStart)
    cursor = tagEnd + 1
    scan = cursor
    if (skipDepth === 0 && textNode !== '') {
      const decoded = decodeEntities(textNode)
      builder.push(decoded)
      if (table !== undefined && captionStart === undefined && table.cell !== undefined) table.cell += decoded
    }

    const raw = source.slice(tagStart + 1, tagEnd)
    if (raw.startsWith('!') || raw.startsWith('?')) continue // doctype / processing instruction
    const closing = raw.startsWith('/')
    const nameMatch = /^\s*\/?\s*([a-zA-Z][a-zA-Z0-9-]*)/u.exec(raw)
    if (nameMatch === null) continue
    const tag = nameMatch[1]!.toLowerCase()

    if (skipDepth > 0) {
      if (tag === skipTag) {
        if (closing) skipDepth -= 1
        else if (!raw.endsWith('/')) skipDepth += 1
      }
      continue
    }
    if (SKIPPED_ELEMENTS.has(tag)) {
      if (!closing && !raw.endsWith('/')) {
        skipDepth = 1
        skipTag = tag
        if (tag === 'script' || tag === 'iframe' || tag === 'object') {
          warnings.push(`<${tag}> content ignored (never executed)`)
        }
      }
      continue
    }

    if (closing) {
      if (tag === 'caption' && table !== undefined && captionStart !== undefined) {
        const label = builder.text.slice(captionStart).trim()
        if (label !== '') table.label = label
        captionStart = undefined
        builder.newline()
        continue
      }
      if (BLOCK_TAGS.has(tag)) {
        if (tag.startsWith('h') && /^h[1-6]$/u.test(tag)) closeHeading()
        if (tag === 'table' && table !== undefined) {
          builder.blank()
          const header = table.headerRow ? table.rows[0] : undefined
          tables.push({
            index: tables.length,
            ...(table.label === undefined ? {} : { label: table.label }),
            ...(header === undefined ? {} : { header }),
            rows: (header === undefined ? table.rows : table.rows.slice(1)).map(row => [...row]),
            start: table.start,
            end: builder.length,
            source: 'html-table',
          })
          table = undefined
        }
        builder.blank()
        const open = openBlocks.pop()
        if (open !== undefined && open.tag === tag && open.start < builder.length) {
          const text = builder.text.slice(open.start).trim()
          if (text !== '' && !tag.startsWith('h') && tag !== 'table') {
            headings.push({ kind: tag === 'li' ? 'list-item' : 'paragraph', text, start: open.start, end: builder.length })
          }
        }
      } else if (LINE_TAGS.has(tag)) {
        if (tag === 'tr' && table !== undefined) {
          if (table.cell !== undefined) {
            table.row.push(table.cell.trim())
            table.cell = undefined
          }
          if (table.rows.length === 0 && table.rowAllTh && table.row.length > 0) table.headerRow = true
          table.rows.push(table.row)
          table.row = []
          table.rowAllTh = true
          builder.newline()
        }
        builder.newline()
      } else if (tag === 'td' || tag === 'th') {
        if (table !== undefined && table.cell !== undefined) {
          table.row.push(table.cell.trim())
          table.cell = undefined
        }
        builder.push(' ')
      }
      continue
    }

    if (tag === 'td' || tag === 'th') {
      if (table !== undefined) {
        if (tag === 'td') table.rowAllTh = false
        table.cell = ''
      }
      continue
    }
    if (tag === 'table') {
      builder.blank()
      table = { start: builder.length, rows: [], headerRow: false, row: [], rowAllTh: true, cell: undefined }
      continue
    }
    if (tag === 'caption' && table !== undefined) {
      captionStart = builder.length
      continue
    }
    if (BLOCK_TAGS.has(tag)) {
      if (tag.startsWith('h') && /^h[1-6]$/u.test(tag)) {
        builder.blank()
        heading = { level: Number(tag.slice(1)), start: builder.length }
      } else {
        builder.blank()
      }
      openBlocks.push({ tag, start: builder.length })
      continue
    }
    if (LINE_TAGS.has(tag)) {
      builder.newline()
      if (tag === 'li') openBlocks.push({ tag, start: builder.length })
      continue
    }
  }

  // Trailing text after the last tag.
  if (skipDepth === 0) {
    const tail = source.slice(cursor)
    if (tail !== '') builder.push(decodeEntities(tail))
  }
  closeHeading()
  builder.trimStart()

  const text = builder.text.replace(/\n{3,}/gu, '\n\n').replace(/\s+$/u, '\n')
  // The tail trim above can shrink the text, so every recorded end is clamped
  // to the final text length before it is exposed as an anchor.
  const clamp = (offset: number): number => Math.min(offset, text.length)
  const clampBlock = (block: ExtractedBlock): ExtractedBlock => {
    const start = clamp(block.start)
    const end = clamp(block.end)
    return { ...block, start, end }
  }
  const clampedTables = tables.map(item => ({ ...item, start: clamp(item.start), end: clamp(item.end) }))
  const tableBlocks = clampedTables.map(item => ({
    kind: 'table' as const,
    text: text.slice(item.start, item.end),
    start: item.start,
    end: item.end,
  }))
  const blocks = normalizeBlocks([...headings.map(clampBlock), ...tableBlocks, ...simpleParagraphs(text)])
  const injection = detectInjection(text)
  if (text.trim() === '') warnings.push('document contains no extractable text')

  return {
    text,
    pages: [],
    blocks,
    tables: clampedTables,
    warnings: [...warnings, ...injection.map(finding => `prompt_injection_suspected: ${finding.description} (${finding.id}); treated as data`)],
    injectionSuspected: injection.length > 0,
  }
}

/** Paragraph blocks for text regions not already covered by a structural block. */
function simpleParagraphs(text: string): ExtractedBlock[] {
  const blocks: ExtractedBlock[] = []
  const pattern = /\n[ \t]*\n+/gu
  let cursor = 0
  const push = (from: number, to: number): void => {
    let start = from
    let end = to
    while (start < end && /\s/u.test(text[start]!)) start += 1
    while (end > start && /\s/u.test(text[end - 1]!)) end -= 1
    if (end > start) blocks.push({ kind: 'paragraph', text: text.slice(start, end), start, end })
  }
  for (const match of text.matchAll(pattern)) {
    push(cursor, match.index)
    cursor = match.index + match[0].length
  }
  push(cursor, text.length)
  return blocks
}
