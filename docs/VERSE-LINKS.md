# Verse links and verse export

## Public verse links

The web reader at `https://heritage.faith` opens a verse or passage from a link, scrolls to it and marks it:

| Link | Opens |
| --- | --- |
| `https://heritage.faith/#/john/3` | John 3 in the reader's current translation |
| `https://heritage.faith/#/john/3?t=BES` | John 3 in the BES |
| `https://heritage.faith/#/john/3/16` | John 3:16 in the reader's current translation |
| `https://heritage.faith/#/john/3/16-18` | John 3:16–18 |
| `https://heritage.faith/#/john/7/53-8:11` | John 7:53–8:11, continuing into chapter 8 |
| `https://heritage.faith/#/mark/16/9-20?t=KJV` | Mark 16:9–20 in the KJV |
| `https://heritage.faith/#/mark/16/9-20?t=KJV,BSB` | the KJV beside the BSB |
| `https://heritage.faith/#/psalms/51/0-2` | Psalm 51 title (verse 0) through verse 2 |
| `https://heritage.faith/?t=BES` | the reader's last passage, in the BES (website only) |

- The book is the reader's own slug: lower case, spaces as hyphens (`1-john`, `song-of-solomon`). Abbreviations are not accepted.
- Verse numbers follow the English (KJV/BSB) numbering. Kulish (UKRK) numbers some chapters differently, mostly in the Old Testament; Psalms are mapped, other chapters are not.
- `t` takes one or two of `BSB`, `KJV`, `LSV`, `SYNO-W`, `UKRK`, `UHT`, `BES`, in any case. `ORIGINAL` (Greek/Hebrew) may be the second. Without `t` the reader keeps the visitor's own translation.
- `t` holds for that visit: the browser tab (reloads included), or the Android app until it closes. The visitor's saved translations do not change. When the visitor picks a translation, that one is saved and `t` leaves the address. A link followed later in the same visit without `t` keeps the visit's translation.
- A `t` with any code the reader does not know, or more than two, is ignored as a whole: the link opens in the visitor's own translation.
- The passage stays marked while the reader is inside it, so after John 7:53 the next chapter shows 8:1–11 marked. Leaving the passage clears the mark.
- A link that cannot be read exactly (unknown book, verse 0 outside Psalms, end before start) opens the chapter without a mark. A verse past the end of the chapter opens the chapter unmarked.
- `src/utils/passageLinks.js` builds and reads these links (`passageUrl`, `parsePassageLink`). This format is public: keep accepting it.

The Android app claims all `heritage.faith` links (`android/app/src/main/AndroidManifest.xml`), so these links now open the passage in the app too (`src/utils/nativeDeepLinks.js`).

Links use the hash (`#/`) because the reader is a static build with a hash router. Two consequences: the host needs no rewrite rules, and a link preview (in chat apps or social sites) shows the generic Heritage page, not the verse, because the part after `#` never reaches the server.

## Verse export for build-time popups

For a site that shows verse popups without loading anything from Heritage at runtime (mayos.dev has `script-src 'self'` and `connect-src 'self'`), export the verses at build time and commit the JSON to that site:

```sh
node scripts/export-verses.mjs "Mark 16:9–20" "John 7:53–8:11" > verses.json
node scripts/export-verses.mjs --refs refs.txt --out ../mayos.dev/src/_data/heritageVerses.json
node scripts/export-verses.mjs --translations KJV,BSB "1 John 5:7-8"
```

`--refs` reads one reference per line (`#` starts a comment; `-` reads stdin). References use the reader's search syntax: `John 3:16`, `Jn 3:16-18`, `John 7:53–8:11`, `Psalm 51:0-2`. Default translations are the public-domain ones: BSB, KJV, SYNO-W, UKRK. LSV (CC BY-SA 4.0) is exported only when named.

The output has no dates, so the committed file changes only when the text does. Shape (`format: "heritage-verses/1"`):

```jsonc
{
  "format": "heritage-verses/1",
  "source": "Heritage Study Bible",
  "sourceUrl": "https://heritage.faith",
  "numbering": "Verse numbers follow the English (KJV/BSB) numbering.",
  "translations": {
    "KJV": { "abbr": "KJV", "name": "King James Version", "language": "en",
             "license": "Public Domain", "credit": "King James Version. Public Domain.",
             "newTestamentSource": "Textus Receptus" }
    // BSB, SYNO-W ("ru"), UKRK ("uk", spelling as published); UHT by name
  },
  "passages": {
    // Key: canonical reference, en dash, full book name ("Psalms 51:0–2").
    "John 7:53–8:11": {
      "reference": "John 7:53–8:11", "book": "John",
      "startChapter": 7, "startVerse": 53, "endChapter": 8, "endVerse": 11,
      "url": "https://heritage.faith/#/john/7/53-8:11",
      "texts": {
        "KJV": {
          "url": "https://heritage.faith/#/john/7/53-8:11?t=KJV",
          "verses": [
            { "chapter": 7, "verse": 53,
              "text": "And every man went unto his own house.",
              "marks": [{ "start": 0, "end": 38, "note": "early", "open": true, "close": true }],
              "bracketed": "[[And every man went unto his own house.]]" }
            // …; "paragraph": true when a paragraph starts at the verse
          ],
          // "missing": ["8:37"] when the translation leaves verses out (BSB, Acts 8:37)
          // "numberingDiffers": true when Kulish numbers the chapter differently
          "notes": { "early": "Heritage mark: Codex Sinaiticus and other early Greek manuscripts do not contain these words." }
        }
      }
    }
  }
}
```

- `text` is the reading text: no `¶`, poetry bars or tags; Kulish uses the reader's modernized spelling. `marks` offsets refer to `text`.
- `bracketed` is `text` with Heritage `[[ ]]` already placed for this quotation: a mark that runs on between quoted verses opens once and closes once. Show it when present, else `text`. `notes` explains each mark kind in the translation's own language (`absent`: not in Nestle 1904; `early`: not in early manuscripts such as Codex Sinaiticus).
- `sourceVerse` appears when the translation's own verse number differs (Kulish Psalms).
- Show `credit` with the text. Link the reference to `url` (or the per-translation `url`).

The script uses the reader's own modules through `scripts/lib/appModules.mjs`, so popups match the app. Tests: `node --test tests/export-verses.test.mjs`.

### Why an export script, not static JSON on heritage.faith

Static per-chapter JSON published with the web build would make a public API that has to stay stable. It would also make mayos.dev's build depend on heritage.faith being up and current. The export keeps mayos.dev's build offline and reviewable: the verse text arrives as a diff in its own repository. The reader already publishes whole books at `https://heritage.faith/data/translations/<ID>/<book-slug>.json` (`access-control-allow-origin: *`), and a runtime embed could start from those. Revisit per-chapter JSON when there is a runtime consumer.

## Runtime embed for other sites (design only)

A Reftagger-style script for church sites that allow third-party scripts:

1. The site adds `<script src="https://heritage.faith/embed.js" defer></script>` and marks references, e.g. `<a data-heritage="John 3:16" data-heritage-t="KJV">John 3:16</a>`. Scanning plain page text for references is possible but error-prone; explicit markup first.
2. On hover or focus, the script fetches `/data/translations/<ID>/<book>.json` (30–80 kB gzipped per book; cached per page) or, later, per-chapter files. It shows the verses in a small popup with the credit and an "Open in Heritage" link from `passageUrl`.
3. Marks need their own published file (the three marks JSON files), or the popup shows plain text.
4. The script must render text as text (no `innerHTML` of verse data), close on Escape, and work by keyboard. Sites with a CSP must allow `https://heritage.faith` in `script-src` and `connect-src`.

Not built yet: it needs a stable published data layout and a decision on hosting headers first.

## Hosting

The reader is already live at `https://heritage.faith` on GitHub Pages (`CNAME`, `.github/workflows/deploy.yml`, branch `gh-pages`). Pages already sends `access-control-allow-origin: *` and gzip, and serves `/.well-known/assetlinks.json` for Android app links. Hash links need nothing more, so the links and marks go live with the next reader deploy. That deploy must come from the branch that holds the current reader: the live site is built from `codex/lsv-nt-word-links-20261102`, not `main`. A push to `main` redeploys automatically and would replace the live reader with an older one.

A move to Cloudflare Workers with static assets (like the other sites) would add:

- path links without `#` (`heritage.faith/john/3/16`) served with status 200 through `not_found_handling: "single-page-application"`; GitHub Pages can only fake this with a 404 page;
- per-verse link previews, using a small Worker that writes Open Graph tags for each passage URL;
- control over cache and CORS headers for a future embed.

The current build (745 files, 323 MB, largest 11.7 MB) is within the Workers static-asset limits as last documented (20,000 files and 25 MiB per file on the free plan); check current limits before moving. Moving means pointing `heritage.faith` DNS at Cloudflare and re-verifying Android app links, which rely on `assetlinks.json` staying reachable.
