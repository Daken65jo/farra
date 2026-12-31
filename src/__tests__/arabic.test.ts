import { describe, expect, it } from 'vitest';
import {
  AR_DIACRITICS,
  isArabicAnswerMatch,
  normalizeArabicForMatch,
  parseArabicNumber,
} from '../utils/arabic';

describe('Unicode-safe Arabic Normalizer', () => {
  it('AR_DIACRITICS strips harakat/tatweel but NEVER strips Eastern Arabic digits (U+0660-U+0669)', () => {
    const digits = '٠١٢٣٤٥٦٧٨٩';
    expect(digits.replace(AR_DIACRITICS, '')).toBe(digits);
    expect('كَأْسُ العَالَمِ ٢٠٢٦'.replace(AR_DIACRITICS, '')).toBe('كأس العالم ٢٠٢٦');
  });

  it('converts Eastern Arabic and Extended Arabic-Indic digits to ASCII digits', () => {
    expect(normalizeArabicForMatch('كأس العالم ٢٠٢٦')).toBe('كاس العالم 2026');
    expect(normalizeArabicForMatch('عام ١٤٤٧ هـ')).toBe('عام 1447 ه');
    expect(normalizeArabicForMatch('رقم ۰۱۲۳۴۵۶۷۸۹')).toBe('رقم 0123456789');
  });

  it('normalizes alef variants, teh marbuta, alef maksura, hamza forms, and tatweel', () => {
    expect(normalizeArabicForMatch('إِبْراهِيمُ')).toBe('ابراهيم');
    expect(normalizeArabicForMatch('مَكَّةَ المُكَرَّمَة')).toBe('مكه المكرمه');
    expect(normalizeArabicForMatch('مُوسَـــى')).toBe('موسي');
    expect(normalizeArabicForMatch('أَبُو بَكْرٍ الصِّدِّيق')).toBe('ابو بكر الصديق');
  });

  it('matches Arabic answer variants reliably', () => {
    expect(isArabicAnswerMatch('مكه المكرمه', 'مكة المكرمة')).toBe(true);
    expect(isArabicAnswerMatch('٢٠٢٦', '2026')).toBe(true);
    expect(isArabicAnswerMatch('الأرجنتين', 'الأرجنتين', ['ارجنتين'])).toBe(true);
    expect(isArabicAnswerMatch('البرازيل', 'الأرجنتين')).toBe(false);
  });

  it('parses ASCII and Eastern Arabic numbers for Closest Wins mode', () => {
    expect(parseArabicNumber('٢٠٦')).toBe(206);
    expect(parseArabicNumber('١٢٠٫٥')).toBe(120.5);
    expect(parseArabicNumber('1,400')).toBe(1400);
    expect(parseArabicNumber('abc')).toBeNull();
  });
});
