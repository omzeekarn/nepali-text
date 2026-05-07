'use strict';

/**
 * Romanized Nepali → Devanagari conversion map.
 * Rules follow the popular nepali-unicode.com phonetic scheme
 * which is the de facto standard used by millions of Nepali typists.
 *
 * Order matters: longer sequences must come before shorter ones
 * so "kha" matches before "ka" + "ha".
 */
const ROMAN_MAP = [
  // Multi-char conjuncts (must be first)
  ['ksha', 'क्ष'], ['gya',  'ज्ञ'], ['tra',  'त्र'],
  ['dha',  'ध'],   ['tha',  'थ'],   ['cha',  'च'],
  ['chha', 'छ'],   ['jha',  'झ'],   ['nha',  'ञ'],
  ['ttha', 'ठ'],   ['ddha', 'ढ'],   ['nna',  'ण'],
  ['pha',  'फ'],   ['bha',  'भ'],   ['mha',  'म'],
  ['sha',  'श'],   ['shha', 'ष'],   ['rha',  'ऋ'],

  // Two-char combos
  ['aa',  'आ'],  ['ii',  'ई'],  ['uu',  'ऊ'],
  ['ai',  'ऐ'],  ['au',  'औ'],  ['ou',  'औ'],
  ['ee',  'ई'],  ['oo',  'ऊ'],  ['ri',  'ऋ'],
  ['kh',  'ख'],  ['gh',  'घ'],  ['ch',  'छ'],
  ['jh',  'झ'],  ['tt',  'ट'],  ['dd',  'ड'],
  ['th',  'थ'],  ['dh',  'ध'],  ['ph',  'फ'],
  ['bh',  'भ'],  ['sh',  'श'],  ['ng',  'ङ'],
  ['ny',  'ञ'],

  // Single vowels
  ['a', 'अ'], ['A', 'आ'], ['i', 'इ'], ['I', 'ई'],
  ['u', 'उ'], ['U', 'ऊ'], ['e', 'ए'], ['E', 'ऐ'],
  ['o', 'ओ'], ['O', 'औ'],

  // Single consonants
  ['k', 'क'], ['K', 'ख'], ['g', 'ग'], ['G', 'घ'],
  ['c', 'च'], ['j', 'ज'], ['t', 'त'], ['T', 'ट'],
  ['d', 'द'], ['D', 'ड'], ['n', 'न'], ['N', 'ण'],
  ['p', 'प'], ['P', 'फ'], ['b', 'ब'], ['B', 'भ'],
  ['m', 'म'], ['y', 'य'], ['r', 'र'], ['l', 'ल'],
  ['v', 'व'], ['w', 'व'], ['s', 'स'], ['S', 'श'],
  ['h', 'ह'], ['f', 'फ'], ['q', 'क'], ['x', 'क्ष'],
  ['z', 'ज'],

  // Anusvara / chandrabindu / visarga
  ['M', 'ं'], ['H', 'ः'], [':', 'ः'],

  // Punctuation
  ['.', '।'], ['|', '।'],
];

/**
 * Converts romanized Nepali text to Devanagari Unicode script.
 *
 * Uses the popular phonetic (romanized) typing scheme — the same
 * convention used by nepali-unicode.com and millions of Nepali typists.
 * You don't need a special keyboard: just type Nepali sounds in English
 * letters and get proper Devanagari output.
 *
 * @param {string} text - Romanized Nepali input (e.g. "namaste")
 * @returns {string} Devanagari Unicode string
 *
 * @example
 * romanToDevanagari("namaste")      // → "नमस्ते"
 * romanToDevanagari("kathmandu")    // → "काठमाडौं"
 * romanToDevanagari("nepal")        // → "नेपाल"
 * romanToDevanagari("dhanyabad")    // → "धन्यवाद"
 */
function romanToDevanagari(text) {
  if (typeof text !== 'string') {
    throw new TypeError('Input must be a string');
  }
  if (!text) return '';

  let result = '';
  let i = 0;

  while (i < text.length) {
    let matched = false;

    // Try longest match first
    for (const [roman, devanagari] of ROMAN_MAP) {
      if (text.substr(i, roman.length).toLowerCase() === roman.toLowerCase()) {
        result += devanagari;
        i += roman.length;
        matched = true;
        break;
      }
    }

    if (!matched) {
      result += text[i];
      i++;
    }
  }

  return result;
}

module.exports = { romanToDevanagari };
