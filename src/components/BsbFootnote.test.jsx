import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import VerseText from './VerseText'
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
