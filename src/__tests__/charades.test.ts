import { describe, expect, it } from 'vitest';
import { QuestionSchema } from '../schema/pack';
import { decodeCharadesPayload, encodeCharadesPayload, revealUrl } from '../utils/charades';

const word = { w: 'فَرَاشَة 🦋', c: 'حيوانات', h: 'لها ٤ أجنحة' };
const question = {
  uid: 421,
  slug: 'test-word',
  difficulty: 200,
  mode: 'charades',
  answerAr: word.w,
};

describe('Charades and Arabic letters', () => {
  it('round-trips Arabic, marks, digits and supplementary characters in a URL-safe fragment', () => {
    const data = encodeCharadesPayload(word);
    expect(data).toMatch(/^[\w-]+$/);
    expect(decodeCharadesPayload(data)).toEqual(word);
    expect(revealUrl(word)).toBe(location.origin + location.pathname + '#/reveal?d=' + data);
  });
  it('handles a missing hint', () => {
    const payload = { w: 'قلم', c: 'أدوات' };
    expect(decodeCharadesPayload(encodeCharadesPayload(payload))).toEqual(payload);
  });
  it('rejects invalid base64, UTF-8, JSON and malformed words', () => {
    for (const data of [
      null,
      '',
      '-----',
      '_w',
      '/+=',
      'e30',
      btoa('{"w":4,"c":"x"}').replace(/=/g, ''),
    ])
      expect(decodeCharadesPayload(data)).toBeNull();
  });
  it('requires an answer but no public choices or hints for charades', () => {
    expect(QuestionSchema.parse(question).choicesAr).toEqual([]);
    expect(
      QuestionSchema.parse({ ...question, categoryLabel: word.c, hint: word.h }),
    ).toMatchObject({ hint: word.h, categoryLabel: word.c });
    for (const answerAr of [undefined, '', '  '])
      expect(QuestionSchema.safeParse({ ...question, answerAr }).success).toBe(false);
    expect(QuestionSchema.safeParse({ ...question, mode: 'direct' }).success).toBe(false);
  });
  it('accepts one Arabic letter on a regular question', () => {
    const direct = {
      ...question,
      mode: 'direct',
      promptAr: 'ما اسمها؟',
      acceptedAnswers: [word.w],
      choicesAr: [word.w, 'ب', 'ج', 'د'],
      hintsAr: ['واحد', 'اثنان'],
      source: 'اختبار',
    };
    expect(QuestionSchema.parse({ ...direct, letter: 'ف' }).letter).toBe('ف');
    for (const letter of ['', 'فا', 'A', '٤'])
      expect(QuestionSchema.safeParse({ ...direct, letter }).success).toBe(false);
  });
});
