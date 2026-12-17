import { Fragment, useEffect, useRef } from 'react'
import { splitParagraphText } from '../utils/verseLayout'
import { getTextHighlightClasses } from '../utils/highlightColors'
import { textualAdditionLabels, textualAdditionNote, textualAdditionNotesForChapter } from '../data/textualAdditions'
import { translationDisplayText } from '../utils/translationDisplay'
import { getSelectableVerseText } from '../utils/textSelection'
import BsbFootnote from './BsbFootnote'

function WordLink({ link, activeWordLink, onWordLink, onWordTap, children }) {
  const gesture = useRef(null), suppressClick = useRef(false)
  const cancel = () => { if (gesture.current) clearTimeout(gesture.current.timer); gesture.current = null }
  useEffect(() => cancel, [])
  const activate = event => {
    event.stopPropagation()
    if (event.type === 'click' && suppressClick.current) { suppressClick.current = false; event.preventDefault(); return }
    suppressClick.current = false
    if (globalThis.window?.getSelection?.()?.isCollapsed === false) return
    ;(onWordTap || onWordLink)?.(link)
  }
  return <span
    className={`bible-word-link${link.paired === false ? ' bible-word-unpaired' : ''}${activeWordLink === link.id ? ' bible-word-link-active' : ''}`}
    data-word-link={link.id} data-word-pattern={link.pattern}
    data-word-color={link.pattern != null ? link.color?.index : undefined}
    data-word-texture={link.pattern != null && link.color ? link.texture : undefined}
    style={link.pattern != null && link.color ? {
      '--word-link-light': link.color.light, '--word-link-dark': link.color.dark,
      '--word-link-edge': link.color.edge, '--word-link-dark-edge': link.color.darkEdge,
    } : undefined}
    data-word-paired={link.paired !== false}
    title={onWordTap && link.paired !== false ? 'Tap to highlight the match; hold (or Shift+Enter) for word study' : link.label} role="button" tabIndex={0} aria-label={link.label}
    aria-pressed={activeWordLink === link.id}
    onPointerDown={event => {
      if (!onWordTap || event.button !== 0) return
      if (event.isPrimary === false) { cancel(); suppressClick.current = true; return }
      cancel(); suppressClick.current = false
      const point = { x: event.clientX, y: event.clientY }
      event.currentTarget.setPointerCapture?.(event.pointerId)
      gesture.current = { ...point, pointerId: event.pointerId, timer: setTimeout(() => {
        suppressClick.current = true
        if (globalThis.window?.getSelection?.()?.isCollapsed !== false) onWordLink?.(link, { pointerId: event.pointerId, pointerType: event.pointerType })
        gesture.current = null
      }, 450) }
    }}
    onPointerMove={event => { if (gesture.current?.pointerId === event.pointerId && Math.hypot(event.clientX - gesture.current.x, event.clientY - gesture.current.y) > 10) { cancel(); suppressClick.current = true } }}
    onPointerUp={cancel} onPointerCancel={() => { cancel(); suppressClick.current = true }}
    onContextMenu={event => { if (onWordTap) event.preventDefault() }}
    onClick={activate}
    onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); event.stopPropagation(); if (event.shiftKey) onWordLink?.(link); else activate(event) } }}
  >{children}</span>
}

export function TextualAdditionBracket({ opening, translationId, range }) {
  const label = textualAdditionLabels[translationId]
  const note = textualAdditionNote(translationId, range)
  return <span data-selection-ignore data-textual-addition={opening ? 'start' : 'end'} title={note} lang={label?.lang} className="select-none text-amber-800 dark:text-amber-300">
    {opening && note && <span data-textual-addition-explanation className="sr-only">{note} </span>}
    <span aria-hidden="true">{opening ? '[[' : ']]'}</span>
  </span>
}

/** Visible note under a chapter: tooltips on [[ ]] do not work on phones. */
export function TextualAdditionNotes({ bookName, chapters }) {
  const rows = chapters.flatMap(([translationId, chapter]) => textualAdditionNotesForChapter(translationId, bookName, chapter)
    .map(note => ({ translationId, note })))
  const unique = rows.filter((row, index) => rows.findIndex(other => other.note === row.note) === index)
  if (!unique.length) return null
  return <div data-textual-addition-notes className="mt-4 border-t border-gray-200 pt-2 text-xs text-gray-500 dark:border-gray-700 dark:text-gray-400">
    {unique.map(({ translationId, note }) => <p key={note} lang={textualAdditionLabels[translationId]?.lang}>[[…]] — {note}</p>)}
  </div>
}

function renderHighlightedText(text, startOffset, highlights, keyPrefix, wordLinks, activeWordLink, onWordLink, onWordTap, additions, translationId, inserts, concealedRanges) {
  const boundaries = new Set([0, text.length])
  const annotations = [...highlights, ...wordLinks]
  annotations.forEach(highlight => {
    const start = Math.max(0, Math.min(text.length, highlight.startOffset - startOffset))
    const end = Math.max(0, Math.min(text.length, highlight.endOffset - startOffset))
    if (start < end) {
      boundaries.add(start)
      boundaries.add(end)
    }
  })
  for (const [start, end] of [...additions, ...concealedRanges]) {
    if (start > startOffset && start < startOffset + text.length) boundaries.add(start - startOffset)
    if (end > startOffset && end < startOffset + text.length) boundaries.add(end - startOffset)
  }
  for (const offset of inserts.keys()) {
    if (offset > startOffset && offset < startOffset + text.length) boundaries.add(offset - startOffset)
  }
  const points = [...boundaries].sort((a, b) => a - b)
  return points.slice(0, -1).map((start, index) => {
    const end = points[index + 1]
    const value = text.slice(start, end)
    const overlappingHighlights = highlights.filter(item =>
      item.startOffset < startOffset + end && item.endOffset > startOffset + start
    )
    const highlight = overlappingHighlights.find(item => item.selectionPreview === true)
      || overlappingHighlights[0]
    const rendered = highlight
      ? highlight.selectionPreview
        ? (
          <mark
            key={`${keyPrefix}-s${index}`}
            data-selection-preview="true"
            className="rounded-sm bg-blue-200/80 px-0 text-inherit ring-1 ring-inset ring-blue-400/70 dark:bg-blue-700/55 dark:text-blue-50 dark:ring-blue-400/70"
          >
            {value}
          </mark>
        )
        : <mark key={`${keyPrefix}-h${index}`} data-highlight-color={highlight.color || 'yellow'} className={`rounded-sm px-0 ${getTextHighlightClasses(highlight.color)}`}>{value}</mark>
      : <span key={`${keyPrefix}-t${index}`}>{value}</span>
    const link = wordLinks.find(item => item.startOffset < startOffset + end && item.endOffset > startOffset + start)
    const concealed = concealedRanges.some(([from, to]) => from <= startOffset + start && to >= startOffset + end)
    let renderedWord = rendered
    if (concealed) renderedWord = <span hidden>{value}</span>
    else if (link) {
      renderedWord = <WordLink key={`${keyPrefix}-w${index}`} link={link} activeWordLink={activeWordLink} onWordLink={onWordLink} onWordTap={onWordTap}>{rendered}</WordLink>
    }
    // A bracket may open in an earlier verse or close in a later one.
    const opening = additions.find(([at, , meta]) => at === startOffset + start && meta?.open !== false)
    const closing = additions.find(([, at, meta]) => at === startOffset + end && meta?.close !== false)
    return <Fragment key={`${keyPrefix}-${index}`}>
      {opening && <TextualAdditionBracket opening translationId={translationId} range={opening} />}
      {renderedWord}
      {closing && <TextualAdditionBracket translationId={translationId} range={closing} />}
      {inserts.get(startOffset + end)}
    </Fragment>
  })
}

function renderFormattedLine(line, keyPrefix, startOffset, highlights, wordLinks, activeWordLink, onWordLink, onWordTap, additions, translationId, inserts, concealedRanges) {
  let cursor = startOffset
  return line.split(/(<b>.*?<\/b>)/g).map((part, index) => {
    const match = part.match(/^<b>(.*?)<\/b>$/)
    const value = match ? match[1] : part
    const rendered = renderHighlightedText(value, cursor, highlights, `${keyPrefix}-${index}`, wordLinks, activeWordLink, onWordLink, onWordTap, additions, translationId, inserts, concealedRanges)
    cursor += value.length
    if (match) {
      return <strong key={`${keyPrefix}-b${index}`} className="font-bold">{rendered}</strong>
    }
    return <span key={`${keyPrefix}-p${index}`}>{rendered}</span>
  })
}

function ParagraphMarker({ editorial = false }) {
  return (
    <>
      <span className="sr-only" data-selection-ignore>{editorial ? 'Editorial paragraph break. ' : 'Paragraph break. '}</span>
      <span
        data-selection-ignore
        aria-hidden="true"
        className="mr-1 select-none text-[0.72em] font-semibold text-amber-600/80 dark:text-amber-400/80"
        title={editorial ? 'Editorial paragraph break' : 'Paragraph break in the source text'}
      >
        ¶
      </span>
    </>
  )
}

export default function VerseText({ text, translationId, layout = null, highlights = [], additions: rawAdditions = [], wordLinks = [], activeWordLink = null, onWordLink, onWordTap, inlineInserts = [], footnotes = [], concealedRanges = [] }) {
  const display = translationDisplayText(translationId, text)
  const { startsParagraph, segments } = splitParagraphText(display)
  // Textual marks use raw offsets; the leading ¶ is not rendered as text.
  const lead = startsParagraph ? display.match(/^\s*¶\s*/)[0].length : 0
  const additions = lead
    ? rawAdditions.map(([start, end, meta]) => [Math.max(0, start - lead), end - lead, meta])
    : rawAdditions
  const inserts = new Map()
  const addInsert = (offset, key, content) => {
    if (!inserts.has(offset)) inserts.set(offset, [])
    inserts.get(offset).push(<Fragment key={key}>{content}</Fragment>)
  }
  for (const { offset, key, content } of inlineInserts) addInsert(offset, key, content)
  footnotes.forEach((note, index) => {
    // The extraction tool records the number of Unicode characters before
    // the marker. Convert that raw prefix to our visible UTF-16 offsets.
    const prefix = note.offset == null ? display : Array.from(display).slice(0, note.offset).join('')
    const offset = getSelectableVerseText(prefix).length
    addInsert(offset, `footnote-${note.chapter}-${note.verse}-${note.text}-${index}`, <BsbFootnote note={note} />)
  })
  // Keep speaker names and acrostic headings out of Scripture selection offsets.
  const sourceLabel = label => <span data-selection-ignore className="mr-2 select-none text-sm font-semibold text-gray-500 dark:text-gray-400">{label}</span>
  for (const { offset, label } of layout?.lines || []) {
    addInsert(offset, `line-${offset}`, <><br />{label ? sourceLabel(label) : <span className="inline-block w-4" />}</>)
  }
  const showLeadingMarker = startsParagraph || Boolean(layout?.breakBefore)
  let currentOffset = 0

  return (
    <>
      {showLeadingMarker && <ParagraphMarker editorial={!startsParagraph && layout?.editorialBreak === true} />}
      {layout?.label && sourceLabel(layout.label)}
      {translationId === 'BES' && text === '***' && (
        <span data-selection-ignore lang="es" className="mr-2 select-none text-sm italic text-gray-500 dark:text-gray-400">Sin texto en esta edición.</span>
      )}
      {inserts.get(0)}
      {segments.map((segment, segmentIndex) => {
        const lines = segment.replace(/\s*\|\|\s*/g, '\n').split('\n')
        if (segmentIndex > 0) currentOffset += 1
        return (
          <span lang={translationId === 'BES' ? 'es' : undefined} key={`paragraph-${segmentIndex}`}>
            {segmentIndex > 0 && (
              <>
                <br />
                <ParagraphMarker />
              </>
            )}
            {lines.map((line, lineIndex) => (
              (() => {
                if (lineIndex > 0) currentOffset += 1
                const lineOffset = currentOffset
                const visibleLength = line.replace(/<\/?b>/g, '').length
                currentOffset += visibleLength
                return (
                  <span key={`line-${lineIndex}`}>
                    {lineIndex > 0 && <><br /><span data-selection-ignore className="inline-block w-4" /></>}
                    {(lineIndex > 0 || segmentIndex > 0) && inserts.get(lineOffset)}
                    {renderFormattedLine(line, `${segmentIndex}-${lineIndex}`, lineOffset, highlights, wordLinks, activeWordLink, onWordLink, onWordTap, additions, translationId, inserts, concealedRanges)}
                  </span>
                )
              })()
            ))}
          </span>
        )
      })}
    </>
  )
}
