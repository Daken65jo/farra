/**
 * Exact Unicode range for Arabic diacritics (harakat/tashkeel U+064B-U+065F),
 * superscript alef (U+0670), and tatweel/kashida (U+0640).
 * Strictly excludes Eastern Arabic digits (U+0660-U+0669) so they are never stripped.
 */
export const AR_DIACRITICS = /[\u064B-\u065F\u0670\u0640]/g;

const EASTERN_ARABIC_DIGITS = /[\u0660-\u0669]/g;
const EXTENDED_ARABIC_INDIC_DIGITS = /[\u06F0-\u06F9]/g;
const PUNCTUATION_AND_SYMBOLS = /[.,،؛؟?!:;'"`~()[\]{}<>«»\-_—–/\\|+*=^%$#@!]/g;

/**
 * Converts Eastern Arabic digits (٠-٩) and Extended Arabic-Indic digits (۰-۹)
 * into ASCII digits (0-9).
 */
export function convertArabicDigitsToAscii(input: string): string {
  return input
    .replace(EASTERN_ARABIC_DIGITS, (ch) => String(ch.charCodeAt(0) - 0x0660))
    .replace(EXTENDED_ARABIC_INDIC_DIGITS, (ch) => String(ch.charCodeAt(0) - 0x06f0));
}

/**
 * Unicode-safe Arabic normalizer for answer verification and deduplication.
 * Preserves and normalizes Eastern Arabic digits to ASCII digits (0-9) without stripping them.
 */
export function normalizeArabicForMatch(input: string): string {
  if (!input) return '';

  return convertArabicDigitsToAscii(input)
    .replace(AR_DIACRITICS, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(PUNCTUATION_AND_SYMBOLS, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

/**
 * Checks whether a candidate answer matches the canonical answer or any accepted alternate.
 */
export function isArabicAnswerMatch(
  candidate: string,
  answerAr: string,
  acceptedAnswers: readonly string[] = [],
): boolean {
  const normalizedCandidate = normalizeArabicForMatch(candidate);
  if (!normalizedCandidate) return false;

  const targets = [answerAr, ...acceptedAnswers];
  return targets.some((target) => normalizeArabicForMatch(target) === normalizedCandidate);
}

/**
 * Parses numeric input supporting both ASCII and Eastern Arabic digits.
 */
export function parseArabicNumber(input: string): number | null {
  const ascii = convertArabicDigitsToAscii(input)
    .replace(/[٬,_\s]/g, '')
    .replace(/٫/g, '.')
    .trim();

  if (!ascii) return null;
  const parsed = Number(ascii);
  return Number.isFinite(parsed) ? parsed : null;
}
