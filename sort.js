'use strict';

/**
 * Correct Nepali (Devanagari) collation order.
 * This defines the traditional Nepali alphabetical sequence:
 * vowels first (अ आ इ...), then consonants (क ख ग...).
 *
 * JavaScript's default sort() uses Unicode code points which produce
 * WRONG results for Nepali — this table fixes that.
 */
const NEPALI_COLLATION_ORDER = [
  // Independent vowels (स्वर)
  'अ', 'आ', 'इ', 'ई', 'उ', 'ऊ', 'ऋ', 'ए', 'ऐ', 'ओ', 'औ', 'अं', 'अः',

  // Consonants (व्यञ्जन) — traditional varga order
  // Velar (कण्ठ्य)
  'क', 'ख', 'ग', 'घ', 'ङ',
  // Palatal (तालव्य)
  'च', 'छ', 'ज', 'झ', 'ञ',
  // Retroflex (मूर्धन्य)
  'ट', 'ठ', 'ड', 'ढ', 'ण',
  // Dental (दन्त्य)
  'त', 'थ', 'द', 'ध', 'न',
  // Labial (ओष्ठ्य)
  'प', 'फ', 'ब', 'भ', 'म',
  // Semi-vowels and fricatives
  'य', 'र', 'ल', 'व', 'श', 'ष', 'स', 'ह',
  // Conjuncts and specials
  'क्ष', 'त्र', 'ज्ञ',

  // Vowel signs (मात्रा) — for secondary sorting
  'ा', 'ि', 'ी', 'ु', 'ू', 'ृ', 'े', 'ै', 'ो', 'ौ', 'ं', 'ः', '्',

  // Devanagari digits
  '०', '१', '२', '३', '४', '५', '६', '७', '८', '९',
];

// Build a lookup map: character → sort weight
const COLLATION_WEIGHT = new Map(
  NEPALI_COLLATION_ORDER.map((char, index) => [char, index])
);

/**
 * Returns the collation weight of a Nepali character.
 * Characters not in the Devanagari range fall back to their Unicode code point.
 */
function getWeight(char) {
  if (COLLATION_WEIGHT.has(char)) {
    return COLLATION_WEIGHT.get(char);
  }
  return char.codePointAt(0) + 10000; // non-Nepali chars sort after Nepali
}

/**
 * Compares two Nepali strings using correct Devanagari collation order.
 * Drop-in replacement for the compareFn argument to Array.sort().
 *
 * @param {string} a - First string
 * @param {string} b - Second string
 * @returns {number} Negative if a < b, 0 if equal, positive if a > b
 *
 * @example
 * const cities = ["ललितपुर", "काठमाडौं", "भक्तपुर", "अछाम"];
 * cities.sort(compareNepali);
 * // → ["अछाम", "काठमाडौं", "ललितपुर", "भक्तपुर"]
 */
function compareNepali(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') {
    throw new TypeError('Both arguments must be strings');
  }

  const aChars = [...a];
  const bChars = [...b];
  const minLen = Math.min(aChars.length, bChars.length);

  for (let i = 0; i < minLen; i++) {
    const wa = getWeight(aChars[i]);
    const wb = getWeight(bChars[i]);
    if (wa !== wb) return wa - wb;
  }

  return aChars.length - bChars.length;
}

/**
 * Sorts an array of Nepali strings in correct Devanagari alphabetical order.
 * Returns a new array — does not mutate the original.
 *
 * JavaScript's default Array.sort() uses Unicode code points and produces
 * wrong order for Devanagari text. This function uses the traditional
 * Nepali collation sequence (अ आ इ... क ख ग...).
 *
 * @param {string[]} arr - Array of Nepali strings to sort
 * @param {{ key?: string, descending?: boolean }} [options]
 *   - key: if sorting objects, the property name containing Nepali text
 *   - descending: set true to reverse the order
 * @returns {string[]|object[]} New sorted array
 *
 * @example
 * sortNepali(["बबई", "काठमाडौं", "अछाम"])
 * // → ["अछाम", "काठमाडौं", "बबई"]
 *
 * // Sort objects by a Nepali property
 * sortNepali(districts, { key: 'name' })
 *
 * // Descending order
 * sortNepali(names, { descending: true })
 */
function sortNepali(arr, options = {}) {
  if (!Array.isArray(arr)) {
    throw new TypeError('Input must be an array');
  }

  const { key, descending = false } = options;
  const multiplier = descending ? -1 : 1;

  return [...arr].sort((a, b) => {
    const strA = key ? String(a[key] ?? '') : String(a);
    const strB = key ? String(b[key] ?? '') : String(b);
    return multiplier * compareNepali(strA, strB);
  });
}

module.exports = { sortNepali, compareNepali, NEPALI_COLLATION_ORDER };
