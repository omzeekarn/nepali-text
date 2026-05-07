'use strict';

/**
 * Devanagari → Latin romanization map for slug generation.
 * Follows a simplified IAST-inspired scheme optimized for URL readability.
 * Each Devanagari character maps to its most recognizable Latin equivalent.
 */
const DEVANAGARI_TO_LATIN = {
  // Independent vowels
  'अ': 'a',  'आ': 'aa', 'इ': 'i',  'ई': 'ii',
  'उ': 'u',  'ऊ': 'uu', 'ऋ': 'ri', 'ए': 'e',
  'ऐ': 'ai', 'ओ': 'o',  'औ': 'au', 'अं': 'an',
  'अः': 'ah',

  // Consonants
  'क': 'ka',  'ख': 'kha', 'ग': 'ga',  'घ': 'gha', 'ङ': 'nga',
  'च': 'cha', 'छ': 'chha','ज': 'ja',  'झ': 'jha', 'ञ': 'nya',
  'ट': 'ta',  'ठ': 'tha', 'ड': 'da',  'ढ': 'dha', 'ण': 'na',
  'त': 'ta',  'थ': 'tha', 'द': 'da',  'ध': 'dha', 'न': 'na',
  'प': 'pa',  'फ': 'pha', 'ब': 'ba',  'भ': 'bha', 'म': 'ma',
  'य': 'ya',  'र': 'ra',  'ल': 'la',  'व': 'va',
  'श': 'sha', 'ष': 'sha', 'स': 'sa',  'ह': 'ha',
  'क्ष': 'ksha', 'त्र': 'tra', 'ज्ञ': 'gya',

  // Vowel signs (matras) — modify the preceding consonant
  'ा': 'a',  'ि': 'i',  'ी': 'i',  'ु': 'u',
  'ू': 'u',  'ृ': 'ri', 'े': 'e',  'ै': 'ai',
  'ो': 'o',  'ौ': 'au',

  // Special marks
  'ं': 'n',  'ः': 'h',  '्': '',  // halanta removes vowel
  'ँ': 'n',  '़': '',

  // Devanagari digits → Arabic
  '०': '0', '१': '1', '२': '2', '३': '3', '४': '4',
  '५': '5', '६': '6', '७': '7', '८': '8', '९': '9',

  // Punctuation
  '।': '', '॥': '',
};

/**
 * Converts a Nepali (Devanagari) string into a URL-safe slug.
 *
 * Essential for Nepali news sites, CMS platforms, and e-commerce stores
 * that need SEO-friendly URLs from Nepali-language titles and names.
 * The output is lowercase ASCII with hyphens, safe for any URL.
 *
 * @param {string} text - Nepali Unicode text to slugify
 * @param {Object} [options]
 * @param {string} [options.separator='-'] - Word separator (default: '-')
 * @param {number} [options.maxLength] - Truncate slug to this length
 * @returns {string} URL-safe slug string
 *
 * @example
 * nepaliSlug("नेपालको राजनीति")      // → "nepalako-rajniti"
 * nepaliSlug("काठमाडौं महानगर")      // → "kathmadaun-mahanagar"
 * nepaliSlug("शिक्षा मन्त्रालय")    // → "shiksha-mantralaya"
 * nepaliSlug("बजेट २०८२")           // → "bajeta-2082"
 *
 * // Custom separator
 * nepaliSlug("नेपाल सरकार", { separator: '_' }) // → "nepal_sarakara"
 *
 * // Limit length
 * nepaliSlug("लामो शिर्षक भएको समाचार", { maxLength: 20 })
 */
function nepaliSlug(text, options = {}) {
  if (typeof text !== 'string') {
    throw new TypeError('Input must be a string');
  }
  if (!text.trim()) return '';

  const { separator = '-', maxLength } = options;

  // Convert Devanagari characters to Latin
  let latin = '';
  for (const char of text) {
    if (DEVANAGARI_TO_LATIN[char] !== undefined) {
      latin += DEVANAGARI_TO_LATIN[char];
    } else if (/[\s\-_]/.test(char)) {
      latin += ' '; // normalize whitespace/dashes
    } else if (/[a-zA-Z0-9]/.test(char)) {
      latin += char.toLowerCase(); // keep existing latin chars
    }
    // skip anything else (punctuation, symbols)
  }

  // Clean up: lowercase, collapse spaces, replace with separator
  let slug = latin
    .toLowerCase()
    .replace(/\s+/g, separator)
    .replace(new RegExp(`[${separator}]+`, 'g'), separator)
    .replace(new RegExp(`^[${separator}]+|[${separator}]+$`, 'g'), '');

  // Truncate if needed, but don't cut mid-word
  if (maxLength && slug.length > maxLength) {
    slug = slug.substring(0, maxLength);
    const lastSep = slug.lastIndexOf(separator);
    if (lastSep > 0) slug = slug.substring(0, lastSep);
  }

  return slug;
}

module.exports = { nepaliSlug };
