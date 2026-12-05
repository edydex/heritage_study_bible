import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import VerseText from './VerseText'
import BsbFootnote from './BsbFootnote'
import { ReaderActionsContext } from './readerActions'
import { captureBibleTextSelection } from '../utils/textSelection'

it('places BSB footnotes at the recorded character boundary and at the end for null offsets', () => {
  const text = 'And God said, “Let there be light,” and there was light.'
  const onVerse = vi.fn()
  const onWord = vi.fn()
  const { container } = render(<p data-verse-content data-book="Genesis" data-chapter="1" data-verse="3"
    data-translation="BSB" onClick={onVerse}>
    <VerseText text={text} translationId="BSB" onWordTap={onWord}
      footnotes={[
        { chapter: 1, verse: 3, fr: '1:3', offset: 35, text: 'Cited in 2 Corinthians 4:6' },
        { chapter: 1, verse: 3, fr: '1:3', offset: null, text: 'End of verse' },
      ]}
      wordLinks={[{ id: 'light', label: 'light', startOffset: 28, endOffset: 33 }]} />
  </p>)
  const [within, end] = screen.getAllByRole('button', { name: 'BSB footnote 1:3' })
  const verse = container.querySelector('[data-verse-content]')
  const position = note => {
    const range = document.createRange()
    range.setStart(verse, 0)
    range.setEndBefore(note.closest('sup'))
    const fragment = range.cloneContents()
    fragment.querySelectorAll('[data-selection-ignore]').forEach(marker => marker.remove())
    return fragment.textContent
  }
  expect(position(within)).toBe(text.slice(0, 35))
  expect(position(end)).toBe(text)
  fireEvent.click(screen.getByRole('button', { name: 'light' }))
  expect(onWord).toHaveBeenCalledOnce()
  fireEvent.click(within)
  expect(screen.getByRole('dialog', { name: 'BSB footnote 1:3' })).toHaveTextContent('Cited in 2 Corinthians 4:6')
  expect(onVerse).not.toHaveBeenCalled()
  const range = document.createRange()
  range.selectNodeContents(verse)
  const selection = { isCollapsed: false, rangeCount: 1, getRangeAt: () => range }
  expect(captureBibleTextSelection(selection, container).segments[0].selectedText).toBe(text)
})

it('applies inserts and concealed canonical text at exact verse boundaries', () => {
  const { container } = render(<VerseText text="one two" inlineInserts={[
    { key: 'start', offset: 0, content: <span data-selection-ignore>before</span> },
    { key: 'middle', offset: 4, content: <span data-selection-ignore>replacement</span> },
    { key: 'end', offset: 7, content: <span data-selection-ignore>after</span> },
  ]} concealedRanges={[[4, 7]]}
  wordLinks={[{ id: 'first', label: 'one', startOffset: 0, endOffset: 3 }, { id: 'second', label: 'two', startOffset: 4, endOffset: 7 }]} />)
  expect(container.querySelector('[hidden]')).toHaveTextContent('two')
  expect(screen.getByRole('button', { name: 'one' })).toHaveTextContent('one')
  expect(screen.queryByRole('button', { name: 'two' })).not.toBeInTheDocument()
  expect([...container.querySelectorAll('[data-selection-ignore]')].map(node => node.textContent)).toEqual(['before', 'replacement', 'after'])
  expect(container.textContent).toBe('beforeone replacementtwoafter')
})

const psalm22 = {
  book: 'Psalms', chapter: 22, verse: 16, fr: '22:16', offset: 91, anchor: 'feet',
  text: 'DSS, LXX, Vulgate, and Syriac; most MT like a lion at my hands and feet',
}

// Visible text: an explanation stays in the page, hidden, until its term is opened.
function shownText(node) {
  const copy = node.cloneNode(true)
  copy.querySelectorAll('[hidden]').forEach(hidden => hidden.remove())
  return copy.textContent
}

function openNote(note, actions = { showInOriginal: vi.fn() }) {
  render(<ReaderActionsContext.Provider value={actions}><p><BsbFootnote note={note} /></p></ReaderActionsContext.Provider>)
  fireEvent.click(screen.getByRole('button', { name: `BSB footnote ${note.fr}` }))
  return { dialog: screen.getByRole('dialog', { name: `BSB footnote ${note.fr}` }), actions }
}

it('reads the Psalm 22:16 note with witness names, a quoted reading and the exact wording', () => {
  const { dialog } = openNote(psalm22)
  const text = dialog.querySelector('[data-footnote-text]')
  expect(shownText(text)).toBe('Dead Sea Scrolls, Septuagint, Vulgate and Syriac; most Masoretic manuscripts: “like a lion at my hands and feet”')
  expect([...text.querySelectorAll('strong')].map(shownText)).toEqual(['Dead Sea Scrolls, Septuagint, Vulgate and Syriac', 'Masoretic'])
  expect(text.querySelector('[data-footnote-reading]')).toHaveTextContent('“like a lion at my hands and feet”')
  const exact = dialog.querySelector('[data-footnote-exact-wording]')
  expect(exact.open).toBe(false)
  expect(within(exact).getByText('BSB’s exact wording')).toBeInTheDocument()
  expect(exact).toHaveTextContent(psalm22.text)
})

it('expands a witness explanation in place by click and by keyboard', () => {
  const { dialog } = openNote(psalm22)
  const term = within(dialog).getByRole('button', { name: 'Septuagint' })
  expect(term).toHaveAttribute('aria-expanded', 'false')
  const explanation = document.getElementById(term.getAttribute('aria-controls'))
  expect(explanation).not.toBeVisible()
  fireEvent.click(term)
  expect(term).toHaveAttribute('aria-expanded', 'true')
  expect(explanation).toBeVisible()
  expect(explanation).toHaveTextContent('The Greek translation of the Old Testament, begun in Alexandria in the 3rd century BC. The New Testament often quotes it.')
  expect(dialog).toBeInTheDocument()
  fireEvent.click(term)
  expect(explanation).not.toBeVisible()
  // A native button: Enter and Space activate it from the keyboard.
  const masoretic = within(dialog).getByRole('button', { name: 'Masoretic' })
  expect(masoretic.tagName).toBe('BUTTON')
  masoretic.focus()
  fireEvent.click(masoretic)
  expect(document.getElementById(masoretic.getAttribute('aria-controls'))).toHaveTextContent('Most medieval Hebrew manuscripts of the Masoretic tradition.')
})

it('lists what the Masoretic text and the ancient witnesses say, without translation counts', async () => {
  const { dialog } = openNote(psalm22)
  const section = await waitFor(() => {
    const node = dialog.querySelector('[data-what-the-texts-say]')
    expect(node).toBeTruthy()
    return node
  })
  expect(within(section).getByRole('heading', { name: 'What the texts say' })).toBeInTheDocument()
  const masoretic = section.querySelector('[data-texts-say="masoretic"]')
  expect(masoretic.querySelector('bdi[dir="rtl"][lang="he"]').textContent.normalize()).toBe('כָּ֝אֲרִ֗י'.normalize())
  expect(masoretic).toHaveTextContent('like a lion (my hands and my feet)')
  const scrolls = section.querySelector('[data-texts-say="Q"]')
  expect(shownText(scrolls)).toContain('Dead Sea Scrolls · 5/6ḤevPs (5/6Ḥev 1b)')
  expect(scrolls.querySelector('bdi[dir="rtl"]')).toHaveTextContent('כארו')
  expect(scrolls).toHaveTextContent('they dug (?) — a verb form')
  expect(scrolls).toHaveTextContent('CC BY-NC 4.0 · DJD XXXVIII')
  // The Greek is quoted from Swete (CC BY-SA 4.0), left to right.
  const greek = section.querySelector('[data-texts-say="G"]')
  expect(shownText(greek)).toContain('Septuagint · LXX')
  expect(greek.querySelector('bdi[dir="ltr"]')).toHaveTextContent('ὤρυξαν')
  expect(greek).toHaveTextContent('they dug')
  expect(greek).toHaveTextContent('CC BY-SA 4.0')
  expect(greek).toHaveTextContent('Swete')
  expect(section.querySelector('[data-texts-say="vulgate"]')).toHaveTextContent('Vulgate: Jerome’s Latin translation, made about AD 390–405, largely from the Hebrew.')
  expect(section.querySelector('[data-texts-say="syriac"]')).toHaveTextContent('Syriac: The Peshitta, the translation into Syriac (a form of Aramaic) used by the Syriac-speaking churches, from about the 2nd century AD.')
  expect(section.textContent).not.toMatch(/\b(ESV|NIV|NRSVUE|CSB|NET)\b|of 5|compared translations/)
})

it('opens the verse in the Hebrew column from the note', () => {
  const { dialog, actions } = openNote(psalm22)
  fireEvent.click(within(dialog).getByRole('button', { name: 'See this in the Hebrew' }))
  expect(actions.showInOriginal).toHaveBeenCalledWith('Psalms', 22, 16)
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
})

it('keeps a New Testament note plain, with no Hebrew section or button', async () => {
  const fetch = vi.fn()
  vi.stubGlobal('fetch', fetch)
  const { dialog } = openNote({ book: 'Acts', chapter: 10, verse: 9, fr: '10:9', offset: 10, text: 'That is, about noon' })
  expect(dialog.querySelector('[data-footnote-text]')).toHaveTextContent('That is, about noon')
  expect(dialog.querySelector('[data-footnote-text] strong, [data-footnote-reading]')).toBeNull()
  expect(within(dialog).queryByRole('button', { name: 'See this in the Hebrew' })).not.toBeInTheDocument()
  expect(dialog.querySelector('[data-what-the-texts-say]')).toBeNull()
  vi.unstubAllGlobals()
})
