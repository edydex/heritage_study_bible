// The chapter box inside a book: "4" opens chapter 4; "4 15", "4:15",
// "4.15" and "4,15" open verse 15. In a one-chapter book such as Jude, a
// single number is a verse. Psalm titles are verse 0 ("51 0").
export function parseChapterJump(input, book, bookLabel = book?.name) {
  const text = String(input || '').trim()
  if (!text) return { error: 'Type a chapter, such as 4, or a chapter and verse, such as 4 15.' }
  const match = text.match(/^(\d{1,3})(?:\s*[\s:.,]\s*(\d{1,3}))?$/)
  if (!match) return { error: 'Use numbers only, such as 4 or 4 15.' }
  let chapter = Number(match[1])
  let verse = match[2] == null ? null : Number(match[2])
  if (book.chapters === 1 && verse == null) {
    verse = chapter
    chapter = 1
  }
  if (chapter < 1 || chapter > book.chapters) {
    return { error: `${bookLabel} has ${book.chapters} chapter${book.chapters === 1 ? '' : 's'}.` }
  }
  if (verse === 0 && book.name !== 'Psalms') return { error: 'Verses start at 1.' }
  return { chapter, verse }
}
