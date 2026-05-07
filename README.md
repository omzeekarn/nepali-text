# nepali-text

The missing Nepali text toolkit for JavaScript developers.

**Zero dependencies. Works in Node.js and the browser.**

```bash
npm install nepali-text
```

---

## Why this exists

Every Nepali developer hits the same walls:

| Problem | What happens today |
|---|---|
| Old Preeti font documents from courts / land offices | Manually copy-paste a 256-char mapping table every project |
| Typing Nepali on a keyboard | Only works on websites, no installable library |
| Sorting a list of Nepali names | `Array.sort()` gives wrong Devanagari order silently |
| Nepali news article URLs | Broken workarounds or English-only slugs |

`nepali-text` solves all four in one package.

---

## Features

- **`preetiToUnicode()`** — Convert legacy Preeti font text to Unicode
- **`unicodeToPreeti()`** — Convert Unicode back to Preeti encoding
- **`romanToDevanagari()`** — Phonetic romanized input → Devanagari
- **`sortNepali()`** — Correct Devanagari alphabetical order (क ख ग...)
- **`compareNepali()`** — Comparator function for custom sort logic
- **`nepaliSlug()`** — URL-safe slugs from Nepali text

---

## Usage

### Preeti ↔ Unicode

Nepal's government offices, courts, and land registries still use the
legacy Preeti font. This is essential for any digitization project.

```js
const { preetiToUnicode, unicodeToPreeti } = require('nepali-text');

preetiToUnicode('g]kfn')          // → "नेपाल"
preetiToUnicode('sflGtk'/)        // → "काँतिपुर"
preetiToUnicode('123')            // → "१२३"

unicodeToPreeti('नेपाल')          // → "g]kfn"
unicodeToPreeti('१२३')            // → "123"
```

### Romanized → Devanagari

Type Nepali phonetically in English letters and get proper Devanagari output.
Follows the nepali-unicode.com convention used by millions of Nepali typists.

```js
const { romanToDevanagari } = require('nepali-text');

romanToDevanagari('namaste')      // → "नमस्ते"
romanToDevanagari('nepal')        // → "नेपाल"
romanToDevanagari('kathmandu')    // → "काठमाडौं"
romanToDevanagari('dhanyabad')    // → "धन्यवाद"
romanToDevanagari('ksha')         // → "क्ष"
```

### Nepali-aware sorting

JavaScript's default `sort()` uses Unicode code points — which produce
**wrong alphabetical order for Nepali text**. `sortNepali()` uses the
traditional Nepali collation sequence: vowels first (अ आ इ...), then
consonants in varga order (क ख ग... च छ ज...).

```js
const { sortNepali, compareNepali } = require('nepali-text');

// Basic sort
sortNepali(['ललितपुर', 'काठमाडौं', 'अछाम', 'भक्तपुर'])
// → ['अछाम', 'काठमाडौं', 'ललितपुर', 'भक्तपुर']

// Sort objects by a Nepali property
const districts = [
  { name: 'सिन्धुली', province: 3 },
  { name: 'अर्घाखाँची', province: 5 },
  { name: 'काभ्रेपलाञ्चोक', province: 3 },
];
sortNepali(districts, { key: 'name' })
// → [{ name: 'अर्घाखाँची' }, { name: 'काभ्रेपलाञ्चोक' }, { name: 'सिन्धुली' }]

// Descending order
sortNepali(['अ', 'क', 'ल'], { descending: true })
// → ['ल', 'क', 'अ']

// Use compareNepali as a drop-in compareFn
['ख', 'अ', 'ग'].sort(compareNepali)
// → ['अ', 'ख', 'ग']
```

### Nepali URL slugs

Generate clean, SEO-friendly URL slugs from Nepali text. Used by news
sites, CMS platforms, and e-commerce stores.

```js
const { nepaliSlug } = require('nepali-text');

nepaliSlug('नेपालको राजनीति')        // → "nepalako-rajniti"
nepaliSlug('काठमाडौं महानगर')        // → "kathmadaun-mahanagar"
nepaliSlug('शिक्षा मन्त्रालय')      // → "shiksha-mantralaya"
nepaliSlug('बजेट २०८२')             // → "bajeta-2082"

// Custom separator
nepaliSlug('नेपाल सरकार', { separator: '_' })
// → "nepal_sarakara"

// Limit length (won't cut mid-word)
nepaliSlug('लामो शिर्षक भएको समाचार', { maxLength: 20 })
```

---

## Import individual modules

You can import only what you need:

```js
const { preetiToUnicode } = require('nepali-text/preeti');
const { romanToDevanagari } = require('nepali-text/roman');
const { sortNepali } = require('nepali-text/sort');
const { nepaliSlug } = require('nepali-text/slug');
```

---

## Who uses this

- **Government digitization projects** — converting Preeti documents to Unicode
- **News & media sites** — generating Nepali URL slugs (Setopati, OnlineKhabar, etc.)
- **HR / ERP systems** — correctly sorting employee names in Nepali
- **E-commerce** — Nepali product names, categories, and search
- **CMS platforms** — Nepali content management with proper text handling
- **Mobile apps** — Nepali keyboard / input components

---

## Contributing

Found a character missing from the Preeti map? A romanization that
doesn't match? Open an issue or PR on GitHub. The Nepali developer
community maintains this together.

---

## License

MIT — free to use in any project, commercial or open source.
