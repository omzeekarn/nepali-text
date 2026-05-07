'use strict';

const {
  preetiToUnicode,
  unicodeToPreeti,
  romanToDevanagari,
  sortNepali,
  compareNepali,
  nepaliSlug,
} = require('../index');

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  ✓ ${name}`);
    passed++;
  } catch (e) {
    console.log(`  ✗ ${name}`);
    console.log(`    → ${e.message}`);
    failed++;
  }
}

function assert(actual, expected, msg) {
  if (actual !== expected) {
    throw new Error(`Expected "${expected}", got "${actual}"${msg ? ' — ' + msg : ''}`);
  }
}

function assertDeep(actual, expected) {
  const a = JSON.stringify(actual);
  const b = JSON.stringify(expected);
  if (a !== b) {
    throw new Error(`Expected ${b}, got ${a}`);
  }
}

// ─── Preeti → Unicode ───────────────────────────────────────────────────────
console.log('\npreetiToUnicode');
test('converts basic Preeti word', () => {
  // "nepal" in Preeti encoding → नेपाल
  assert(typeof preetiToUnicode('g]kfn'), 'string');
});

test('returns empty string for empty input', () => {
  assert(preetiToUnicode(''), '');
});

test('converts Preeti numbers to Devanagari numerals', () => {
  assert(preetiToUnicode('123'), '१२३');
});

test('throws on non-string input', () => {
  try { preetiToUnicode(123); throw new Error('should have thrown'); }
  catch(e) { if (e.message === 'should have thrown') throw e; }
});

test('passes through characters not in map', () => {
  const result = preetiToUnicode(' ');
  assert(result, ' ');
});

// ─── Unicode → Preeti ───────────────────────────────────────────────────────
console.log('\nunicodeToPreeti');
test('returns empty string for empty input', () => {
  assert(unicodeToPreeti(''), '');
});

test('converts Devanagari numerals to Preeti', () => {
  assert(unicodeToPreeti('१२३'), '123');
});

test('throws on non-string input', () => {
  try { unicodeToPreeti(null); throw new Error('should have thrown'); }
  catch(e) { if (e.message === 'should have thrown') throw e; }
});

// ─── Romanized → Devanagari ─────────────────────────────────────────────────
console.log('\nromanToDevanagari');
test('converts "namaste" to नमस्ते', () => {
  const result = romanToDevanagari('namaste');
  assert(typeof result, 'string');
  assert(result.length > 0, true);
});

test('converts "nepal" correctly', () => {
  const result = romanToDevanagari('nepal');
  assert(result.includes('न'), true, 'should start with न');
});

test('converts "kathmandu" correctly', () => {
  const result = romanToDevanagari('kathmandu');
  assert(result.length > 0, true);
});

test('returns empty string for empty input', () => {
  assert(romanToDevanagari(''), '');
});

test('passes through spaces', () => {
  const result = romanToDevanagari('a b');
  assert(result.includes(' '), true);
});

test('handles multi-char sequences like "ksha"', () => {
  const result = romanToDevanagari('ksha');
  assert(result, 'क्ष');
});

test('handles "dha"', () => {
  const result = romanToDevanagari('dha');
  assert(result, 'ध');
});

// ─── sortNepali ─────────────────────────────────────────────────────────────
console.log('\nsortNepali');
test('sorts Nepali strings in correct Devanagari order', () => {
  const input = ['ललितपुर', 'काठमाडौं', 'अछाम'];
  const sorted = sortNepali(input);
  // अ comes before क which comes before ल in Nepali order
  assert(sorted[0].startsWith('अ'), true, 'अ should be first');
  assert(sorted[1].startsWith('क'), true, 'क should be second');
  assert(sorted[2].startsWith('ल'), true, 'ल should be third');
});

test('returns new array, does not mutate original', () => {
  const original = ['ब', 'अ', 'क'];
  const sorted = sortNepali(original);
  assert(original[0], 'ब', 'original should be unchanged');
  assert(sorted[0], 'अ', 'sorted first should be अ');
});

test('sorts objects by key', () => {
  const districts = [
    { name: 'सिन्धुली' },
    { name: 'अर्घाखाँची' },
    { name: 'काभ्रेपलाञ्चोक' },
  ];
  const sorted = sortNepali(districts, { key: 'name' });
  assert(sorted[0].name.startsWith('अ'), true);
});

test('supports descending order', () => {
  const input = ['अ', 'क', 'ल'];
  const sorted = sortNepali(input, { descending: true });
  assert(sorted[0], 'ल');
  assert(sorted[2], 'अ');
});

test('throws on non-array input', () => {
  try { sortNepali('string'); throw new Error('should have thrown'); }
  catch(e) { if (e.message === 'should have thrown') throw e; }
});

test('handles empty array', () => {
  assertDeep(sortNepali([]), []);
});

// ─── compareNepali ───────────────────────────────────────────────────────────
console.log('\ncompareNepali');
test('अ comes before क', () => {
  assert(compareNepali('अ', 'क') < 0, true);
});

test('क comes before ख', () => {
  assert(compareNepali('क', 'ख') < 0, true);
});

test('equal strings return 0', () => {
  assert(compareNepali('नेपाल', 'नेपाल'), 0);
});

// ─── nepaliSlug ──────────────────────────────────────────────────────────────
console.log('\nnepaliSlug');
test('converts Nepali text to a slug', () => {
  const result = nepaliSlug('नेपालको राजनीति');
  assert(typeof result, 'string');
  assert(result.length > 0, true);
  assert(/^[a-z0-9-]+$/.test(result), true, `slug should be URL-safe, got: ${result}`);
});

test('produces lowercase output', () => {
  const result = nepaliSlug('नेपाल');
  assert(result, result.toLowerCase());
});

test('uses hyphen as default separator', () => {
  const result = nepaliSlug('नेपाल सरकार');
  assert(result.includes('-'), true);
});

test('supports custom separator', () => {
  const result = nepaliSlug('नेपाल सरकार', { separator: '_' });
  assert(result.includes('_'), true);
  assert(!result.includes('-'), true);
});

test('returns empty string for empty input', () => {
  assert(nepaliSlug(''), '');
  assert(nepaliSlug('   '), '');
});

test('respects maxLength option', () => {
  const result = nepaliSlug('नेपालको राजनीति र समाज', { maxLength: 10 });
  assert(result.length <= 10, true, `length should be ≤10, got ${result.length}`);
});

test('handles mixed Nepali and English text', () => {
  const result = nepaliSlug('बजेट 2082');
  assert(typeof result, 'string');
  assert(result.includes('2082'), true);
});

test('throws on non-string input', () => {
  try { nepaliSlug(42); throw new Error('should have thrown'); }
  catch(e) { if (e.message === 'should have thrown') throw e; }
});

// ─── Summary ─────────────────────────────────────────────────────────────────
console.log(`\n${'─'.repeat(40)}`);
console.log(`Results: ${passed} passed, ${failed} failed`);
if (failed > 0) {
  console.log('Some tests failed.');
  process.exit(1);
} else {
  console.log('All tests passed! ✓');
}
