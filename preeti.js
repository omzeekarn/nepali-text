'use strict';

const { PREETI_TO_UNICODE_MAP, UNICODE_TO_PREETI_MAP } = require('./preeti-map');

/**
 * Converts Preeti-encoded Nepali text to Unicode (Devanagari).
 *
 * Preeti is a legacy ASCII font used extensively in Nepal's government
 * offices, courts, land registries, and print media. Digitization
 * projects frequently need to convert old Preeti documents to Unicode.
 *
 * @param {string} text - Preeti-encoded input string
 * @returns {string} Unicode Devanagari string
 *
 * @example
 * preetiToUnicode("g]kfn")   // → "नेपाल"
 * preetiToUnicode("sflGtk'/ zx/")  // → "काँतिपुर शहर"
 */
function preetiToUnicode(text) {
  if (typeof text !== 'string') {
    throw new TypeError('Input must be a string');
  }
  if (!text) return '';

  let result = '';
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    result += PREETI_TO_UNICODE_MAP[char] ?? char;
  }
  return result;
}

/**
 * Converts Unicode (Devanagari) Nepali text back to Preeti encoding.
 *
 * Useful when generating documents that must be rendered in legacy
 * Preeti font environments (older government systems, print setups).
 *
 * @param {string} text - Unicode Devanagari input string
 * @returns {string} Preeti-encoded string
 *
 * @example
 * unicodeToPreeti("नेपाल")  // → "g]kfn"
 */
function unicodeToPreeti(text) {
  if (typeof text !== 'string') {
    throw new TypeError('Input must be a string');
  }
  if (!text) return '';

  let result = '';
  for (const char of text) {
    result += UNICODE_TO_PREETI_MAP[char] ?? char;
  }
  return result;
}

module.exports = { preetiToUnicode, unicodeToPreeti };
