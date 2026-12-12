const SALT_WORDS =
  'hydrochloride|hcl|sodium|potassium|calcium|tartrate|succinate|besylate|maleate|mesylate|lactate|fumarate';
// Release-form words. Only ever stripped as a whole trailing word after a space.
const RELEASE_WORDS = 'er|xr|xl|sr|cr|la|ir|dr|ec|cd|mr|odt|xt';

/**
 * Normalize a drug name to a lookup key. Strips parenthetical brand names and
 * trailing salt and release-form words; keeps stereo prefixes (lev/es/dex and (R)-/(S)-) as text.
 */
export function normalizeDrugKey(name: string): string {
  let s = (name || '').toLowerCase().trim().replace(/_/g, ' ');
  // (R)-/(S)- become an 'r_'/'s_' prefix. '_' survives punctuation stripping below, so
  // '(S)-albuterol' -> 's_albuterol' can never collide with the INN 'salbuterol'.
  s = s.replace(/\(\s*([rs])\s*\)\s*-?\s*/g, '$1_');
  s = s.replace(/\([^)]*\)/g, ' ');
  // Any trailing run of whitespace-preceded salt and/or release-form words, so
  // "Metoprolol Succinate ER" and "Metoprolol ER Succinate" both give "metoprolol".
  const suffixRe = new RegExp(`(?:\\s+(?:${SALT_WORDS}|${RELEASE_WORDS}))+\\s*$`);
  s = s.trim().replace(suffixRe, '');
  return s.replace(/[^a-z0-9_]/g, '');
}
