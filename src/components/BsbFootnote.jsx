import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { addNativeBackListener, NATIVE_READER_TARGET_CHANGE_EVENT } from '../services/androidControls'

export default function BsbFootnote({ note }) {
  const [open, setOpen] = useState(false)
  const dialog = useRef(null)
  const titleId = useId()
  const reference = note.fr || `${note.chapter}:${note.verse}`
  const title = note.inTitle ? `BSB Psalm ${note.chapter} title footnote` : `BSB footnote ${reference}`

  useEffect(() => {
    if (!open) return
    const node = dialog.current
    if (!node.open) node.showModal()
    window.dispatchEvent(new Event(NATIVE_READER_TARGET_CHANGE_EVENT))
    const stopListening = addNativeBackListener(event => {
      if (event.defaultPrevented || !node.open) return
      event.preventDefault()
      node.close()
    })
    return () => {
      stopListening()
      window.dispatchEvent(new Event(NATIVE_READER_TARGET_CHANGE_EVENT))
    }
  }, [open])

  return <sup data-selection-ignore className="ml-0.5 select-none text-[0.7em]">
    <button type="button" aria-label={title} aria-haspopup="dialog" title={title} data-bsb-footnote=""
      className="min-w-5 rounded px-1 font-semibold leading-normal text-blue-700 underline decoration-dotted dark:text-blue-300"
      onClick={event => {
        event.stopPropagation()
        setOpen(true)
      }}
      onKeyDown={event => event.stopPropagation()}>
      †
    </button>
    {open && createPortal(
      <dialog ref={dialog} aria-labelledby={titleId} onClose={() => setOpen(false)}
        className="m-auto max-h-[85dvh] w-[calc(100%_-_2rem)] max-w-lg overflow-auto rounded-xl border border-gray-200 bg-white p-5 text-left text-gray-900 shadow-xl backdrop:bg-black/50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
        onClick={event => {
          event.stopPropagation()
          if (event.target === event.currentTarget) dialog.current.close()
        }}
        onKeyDown={event => event.stopPropagation()}>
        <div className="flex items-start justify-between gap-3">
          <h2 id={titleId} className="font-semibold">{title}</h2>
          <button type="button" autoFocus className="rounded border border-gray-300 px-2 py-1 text-sm dark:border-gray-600"
            onClick={() => dialog.current.close()}>Close</button>
        </div>
        <p className="mt-3 whitespace-pre-wrap text-sm">{note.text}</p>
        <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">Berean Standard Bible · Public domain</p>
      </dialog>,
      document.body,
    )}
  </sup>
}
