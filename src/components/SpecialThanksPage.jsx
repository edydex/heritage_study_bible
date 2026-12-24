import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { canGoBack, goBack } from '../services/backHistory'

// Licenses are listed where they ask for credit. Each Bible translation's
// license also appears under every chapter and on its translation page.
const groups = [
  { title: 'Bible texts', items: [
    { name: 'Berean Standard Bible and Bible Hub', use: 'The BSB text, footnotes and translation tables', license: 'Public domain' },
    { name: 'eBible.org', use: 'The Russian Synodal, Kulish/Pulyui, LSV and Spanish texts' },
    { name: 'Scrollmapper Bible databases', use: 'The BSB and KJV text files and the Apocrypha' },
    { name: 'CrossWire Bible Society', use: 'KJV word tags for the original-language links' },
    { name: 'Covenant Press', use: 'The Literal Standard Version', license: 'CC BY-SA 4.0' },
    { name: 'Irma Flores and AudioBiblia.org', use: 'La Biblia en Español Sencillo', license: 'Public domain' },
  ] },
  { title: 'Audio', items: [
    { name: 'Bible Hub and OpenBible.com', use: 'BSB audio recordings', license: 'Public domain' },
    { name: 'AudioBiblia.org', use: 'Spanish (BES) audio recordings', license: 'Public domain' },
    { name: 'LibriVox volunteers', use: 'Audiobook readings in the library', license: 'Public domain' },
    { name: 'BSB-publishing (bsb-align)', use: 'Verse timings for following the BSB audio', license: 'MIT' },
  ] },
  { title: 'Hebrew and Greek', items: [
    { name: 'Open Scriptures Hebrew Bible', use: 'Hebrew words, lemmas and grammar', license: 'CC BY 4.0' },
    { name: 'tanach.us (UXLC)', use: 'Corrections to the Leningrad Codex text' },
    { name: 'Biblical Humanities', use: 'Nestle 1904 Greek text and grammar', license: 'CC0' },
    { name: 'Maurice Robinson', use: 'Textus Receptus Greek text', license: 'Public domain' },
    { name: 'Tyndale House and STEPBible', use: 'Brief Greek word meanings', license: 'CC BY' },
  ] },
  { title: 'Variant readings', items: [
    { name: 'ETCBC and Martin Abegg', use: 'Dead Sea Scrolls readings', license: 'CC BY-NC 4.0' },
    { name: 'CACCHT, University of Copenhagen', use: 'Samaritan Pentateuch readings', license: 'CC BY-NC 4.0' },
    { name: 'First1KGreek', use: 'Swete’s Septuagint readings', license: 'CC BY-SA 4.0' },
  ] },
  { title: 'Books and commentaries', items: [
    { name: 'Christian Classics Ethereal Library', use: 'Calvin’s commentaries', license: 'Public domain' },
    { name: 'Project Gutenberg, New Advent and Internet Archive', use: 'Church Fathers and other books', license: 'Public domain' },
  ] },
]

export default function SpecialThanksPage() {
  const navigate = useNavigate()
  useEffect(() => {
    const previous = document.title
    document.title = 'Special thanks · Heritage Study Bible'
    return () => { document.title = previous }
  }, [])
  return <div className="min-h-screen bg-background dark:bg-black">
    <header className="bg-primary text-white sticky top-0 z-40 shadow-lg">
      <div className="h-14 px-4 sm:px-6 flex items-center gap-3">
        <button type="button" onClick={() => (canGoBack() ? goBack() : navigate('/about', { replace: true }))} className="p-1.5 rounded-lg hover:bg-white/20 transition-colors" aria-label="Back">←</button>
        <h1 className="heading-text text-lg font-bold leading-tight">Special thanks</h1>
      </div>
    </header>
    <main className="container mx-auto max-w-2xl px-4 py-6 pb-20 text-gray-700 dark:text-gray-300">
      <p className="text-sm sm:text-base leading-7">
        Heritage Study Bible is built on the work of these people and projects. Licenses are listed where they ask for credit.
        Each Bible translation’s source and license are also under every chapter and in{' '}
        <Link to="/translations" className="text-primary dark:text-blue-400 underline underline-offset-2">All translations</Link>.
      </p>
      {groups.map((group, index) => <section key={group.title} className="mt-6">
        <h2 className="text-base font-semibold text-gray-950 dark:text-gray-100">{index + 1}. {group.title}</h2>
        <ul className="mt-2 border-t border-gray-200 dark:border-gray-800">
          {group.items.map(item => <li key={item.name} className="py-2.5 border-b border-gray-200 dark:border-gray-800">
            <div className="flex justify-between items-baseline gap-3">
              <span className="text-sm font-semibold text-gray-950 dark:text-gray-100">{item.name}</span>
              {item.license && <span className="shrink-0 text-xs text-gray-600 dark:text-gray-400">{item.license}</span>}
            </div>
            <p className="mt-0.5 text-sm text-gray-600 dark:text-gray-400">{item.use}</p>
          </li>)}
        </ul>
      </section>)}
      <p className="mt-8 text-sm leading-6 text-gray-600 dark:text-gray-400">
        The Dead Sea Scrolls and Samaritan readings are licensed for non-commercial use only. Heritage Study Bible is free and non-commercial.
      </p>
    </main>
  </div>
}
