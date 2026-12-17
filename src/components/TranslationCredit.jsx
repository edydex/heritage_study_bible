import { lazy, Suspense, useState } from 'react'
import { getTranslationById } from '../data/translations'

const TranslationsDialog = lazy(() => import('./TranslationPages'))

/**
 * The short copyright line under a chapter: "LSV · © 2020 Covenant Press,
 * CC BY-SA 4.0 · More info". More info opens the translation's page (source,
 * license, and for UHT its principles and revision history) over the reader.
 */
export default function TranslationCredit({ translationIds }) {
  const [openId, setOpenId] = useState(null)
  const shown = [...new Set(translationIds)].map(getTranslationById).filter(t => t?.copyright)
  if (!shown.length) return null
  return <div data-selection-ignore className="mt-6 space-y-1 text-xs text-gray-500 dark:text-gray-400" data-translation-credit>
    {shown.map(translation => <p key={translation.id}>
      {translation.abbr} · {translation.copyright} ·{' '}
      <button type="button" onClick={() => setOpenId(translation.id)}
        className="underline underline-offset-2 hover:text-primary dark:hover:text-blue-400">More info</button>
    </p>)}
    {openId && <Suspense fallback={null}>
      <TranslationsDialog view={{ kind: 'info', id: openId }} onClose={() => setOpenId(null)} />
    </Suspense>}
  </div>
}
