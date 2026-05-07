'use strict';

/**
 * nepali-text
 * The missing Nepali text toolkit for JavaScript/Node.js developers.
 *
 * Features:
 *   - Preeti ↔ Unicode conversion  (for legacy government documents)
 *   - Romanized → Devanagari       (phonetic input engine)
 *   - Devanagari-aware sorting     (correct क ख ग collation order)
 *   - Nepali URL slug generation   (for CMS and news sites)
 *
 * @module nepali-text
 * @license MIT
 */

const { preetiToUnicode, unicodeToPreeti } = require('./src/preeti');
const { romanToDevanagari }                = require('./src/roman');
const { sortNepali, compareNepali, NEPALI_COLLATION_ORDER } = require('./src/sort');
const { nepaliSlug }                       = require('./src/slug');

module.exports = {
  // Preeti conversion
  preetiToUnicode,
  unicodeToPreeti,

  // Romanized input
  romanToDevanagari,

  // Sorting
  sortNepali,
  compareNepali,
  NEPALI_COLLATION_ORDER,

  // Slugs
  nepaliSlug,
};
