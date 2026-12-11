const SALT_WORDS =
  'hydrochloride|hcl|sodium|potassium|calcium|tartrate|succinate|besylate|maleate|mesylate|lactate|fumarate';

/**
 * Normalize a drug name to a lookup key. Strips parenthetical brand names and
 * trailing salt words; keeps stereo prefixes (lev/es/dex and (R)-/(S)-) as text.
 */
export function normalizeDrugKey(name: string): string {
  let s = (name || '').toLowerCase().trim();
  // Preserve (R)-/(S)- stereo descriptors as text before stripping parentheticals.
  s = s.replace(/\(\s*([rs])\s*\)\s*-?\s*/g, '$1-');
  s = s.replace(/\([^)]*\)/g, ' ');
  const saltRe = new RegExp(`(?:\\s+(?:${SALT_WORDS}))+\\s*$`);
  s = s.trim().replace(saltRe, '');
  return s.replace(/[^a-z0-9]/g, '');
}
