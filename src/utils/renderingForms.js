// Word Study counts how a translation renders one Greek or Hebrew lemma.
// A linked phrase often carries words that belong to the grammar around the
// lemma rather than to the lemma itself: a Hebrew prefix or suffix ("in",
// "and", "his"), a Greek case ("of God") or an article. Such a phrase is
// counted under a shorter rendering only when (1) the words removed are
// these small grammatical words, taken from the phrase's edges, and (2) the
// shorter rendering occurs on its own for the same lemma in the same
// translation. Every exact phrase stays listed under its rendering.

const words = list => new Set(list.trim().split(/\s+/))

// Words that may be removed from the start or the end of a phrase. Multi-word
// items ("according to") are written with spaces and matched as a unit.
const EDGE_WORDS = {
  en: words(`the a an and but or nor
    in into to unto of for from with by at on upon as like among against toward towards before over under through
    according_to out_of because_of
    his her its their your my our thy thine
    he she it they i we you thou ye
    him them me us thee`),
  ru: words(`и а но или да
    в во на к ко с со от ото из изо по для за о об обо у до при перед пред над под против через среди между ради как
    его ее её их ему ей им него нее неё ней них нему нем нём
    мой моя мое моё мои моего моей моему моим моих мою моими моем моём
    твой твоя твое твоё твои твоего твоей твоему твоим твоих твою твоими твоем твоём
    наш наша наше наши нашего нашей нашему нашим наших нашу нашими нашем
    ваш ваша ваше ваши вашего вашей вашему вашим ваших вашу вашими вашем
    свой своя свое своё свои своего своей своему своим своих свою своими своем своём
    я ты он она оно мы вы они меня мне мной тебя тебе тобой нас нам вас вам`),
  uk: words(`і й та а але або
    в у ув на до з із зі від од по для за о об про при перед над під проти через між серед як к
    його її їх йому їй їм нього неї них ньому ній ним
    мій моя моє мої мого моєї моїй моєму моїм моїх мою моєю
    твій твоя твоє твої твого твоєї твоїй твоєму твоїм твоїх твою твоєю
    наш наша наше наші нашого нашої нашій нашому нашим наших нашу нашою
    ваш ваша ваше ваші вашого вашої вашій вашому вашим ваших вашу вашою
    свій своя своє свої свого своєї своїй своєму своїм своїх свою своєю
    я ти він вона воно ми ви вони мене мені мною тебе тобі тобою нас нам вас вам`),
  es: words(`el la los las lo un una unos unas y e o u pero
    a al de del en con por para sin sobre entre hacia hasta desde ante contra según como
    su sus mi mis tu tus nuestro nuestra nuestros nuestras vuestro vuestra vuestros vuestras
    él ella ellos ellas yo tú nosotros vosotros usted ustedes le les me te se nos os`),
}

const LANGUAGES = { BSB: 'en', LSV: 'en', KJV: 'en', 'SYNO-W': 'ru', UKRK: 'uk', UHT: 'uk', BES: 'es' }
export const renderingLanguage = translationId => LANGUAGES[translationId] || 'en'

// How an exact phrase is shown: outer punctuation and extra spaces removed.
// At the start of a sentence a capital tells nothing, so a grammatical first
// word is lowercased there ("His word" → "his word"); "I" and names keep it.
export function renderingForm(phrase, translationId, sentenceStart = false) {
  const form = phrase.split('…').map(piece => piece.normalize('NFC')
    .replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '').replace(/\s+/g, ' ')).filter(Boolean).join(' … ')
  const language = renderingLanguage(translationId)
  const first = form.split(' ')[0]
  if (!sentenceStart || first === 'I' || first !== first[0] + first.slice(1).toLocaleLowerCase(language)
    || !EDGE_WORDS[language].has(first.toLocaleLowerCase(language))) return form
  return first[0].toLocaleLowerCase(language) + form.slice(1)
}

// The grouping key: case, outer punctuation and spacing are ignored.
export function renderingKey(phrase, translationId) {
  const language = renderingLanguage(translationId)
  return phrase.split('…').map(piece => piece.normalize('NFC').toLocaleLowerCase(language)
    .replace(/[́]/g, '').replace(/['’ʼ]/g, '’')
    .replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '').replace(/\s+/g, ' ')).filter(Boolean).join(' … ')
}

// Every shorter key reachable by removing grammatical words from the edges,
// or a whole discontinuous piece made only of them; the phrase itself first.
export function shorterRenderingKeys(key, translationId) {
  const edge = EDGE_WORDS[renderingLanguage(translationId)]
  const tokens = piece => piece.split(' ').reduce((list, word) => {
    // Join two-word items such as "according to".
    const pair = list.length && `${list.at(-1)}_${word}`
    if (pair && edge.has(pair)) list[list.length - 1] = pair
    else list.push(word)
    return list
  }, [])
  const pieces = key.split(' … ').map(tokens)
  const results = new Set()
  const keep = pieces.map((piece, index) => piece.every(word => edge.has(word)) ? [true, false] : [true]).reduce(
    (choices, options, index) => choices.flatMap(choice => options.map(option => [...choice, option ? index : -1])), [[]])
  for (const choice of keep) {
    const kept = choice.filter(index => index >= 0).map(index => pieces[index])
    if (!kept.length) continue
    const first = kept[0], last = kept.at(-1)
    let lead = 0
    while (lead < first.length && edge.has(first[lead])) lead++
    let trail = 0
    while (trail < last.length && edge.has(last[last.length - 1 - trail])) trail++
    for (let start = 0; start <= lead; start++) for (let end = 0; end <= trail; end++) {
      const trimmed = kept.map((piece, index) => {
        const from = index === 0 ? start : 0
        const to = piece.length - (index === kept.length - 1 ? end : 0)
        return piece.slice(from, to)
      })
      if (trimmed.some(piece => !piece.length)) continue
      results.add(trimmed.map(piece => piece.join(' ')).join(' … ').replaceAll('_', ' '))
    }
  }
  return [...results]
}

// Counts of exact keys → the rendering each key is counted under: the
// shortest key, among those its own occurrences allow, that also occurs on
// its own; between equally short keys, the more frequent.
export function groupRenderingKeys(counts, translationId) {
  const words = key => key.split(/\s+/).filter(word => word !== '…').length
  return new Map([...counts.keys()].map(key => {
    const candidates = shorterRenderingKeys(key, translationId).filter(candidate => counts.has(candidate))
    candidates.sort((a, b) => words(a) - words(b) || counts.get(b) - counts.get(a) || a.localeCompare(b))
    return [key, candidates[0] || key]
  }))
}
