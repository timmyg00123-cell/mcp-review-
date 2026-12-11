const SALT_WORDS =
  'hydrochloride|hcl|sodium|potassium|calcium|tartrate|succinate|besylate|maleate|mesylate|lactate|fumarate';

/**
 * Normalize a drug name to a lookup key. Strips parenthetical brand names and
 * trailing salt words; keeps stereo prefixes (lev/es/dex and (R)-/(S)-) as text.
 */
export function normalizeDrugKey(name: string): string {
  let s = (name || '').toLowerCase().trim().replace(/_/g, ' ');
  // (R)-/(S)- become an 'r_'/'s_' prefix. '_' survives punctuation stripping below, so
  // '(S)-albuterol' -> 's_albuterol' can never collide with the INN 'salbuterol'.
  s = s.replace(/\(\s*([rs])\s*\)\s*-?\s*/g, '$1_');
  s = s.replace(/\([^)]*\)/g, ' ');
  const saltRe = new RegExp(`(?:\\s+(?:${SALT_WORDS}))+\\s*$`);
  s = s.trim().replace(saltRe, '');
  return s.replace(/[^a-z0-9_]/g, '');
}
