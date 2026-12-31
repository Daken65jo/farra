import { describe, expect, it, vi } from 'vitest';
import type { CategoryPack, Difficulty } from '../schema/pack';
import { selectQuestionsForCategory } from '../storage/antiRepetition';
import {
  ResilientStorageAdapter,
  exportHistorySyncCode,
  importHistorySyncCode,
} from '../storage/storageAdapter';
import {
  addUidsToBitset,
  clearUidsFromBitset,
  countBitsInBitset,
  decodeBase64BitsetToSet,
  encodeUidsToBase64Bitset,
  hasUidInBitset,
  mergeBase64Bitsets,
} from '../utils/bitset';

function makePack(categoryId: string, startUid: number): CategoryPack {
  const diffs: Difficulty[] = [200, 200, 200, 400, 400, 400, 600, 600, 600];
  return {
    schemaVersion: 1,
    category: {
      id: categoryId,
      groupId: 'islamic',
      groupTitleAr: 'إسلاميات وتراث',
      titleAr: `فئة ${categoryId}`,
      descriptionAr: 'وصف',
      icon: 'BookOpen',
      accentColor: '#10B981',
    },
    questions: diffs.map((difficulty, idx) => ({
      uid: startUid + idx,
      slug: `${categoryId}-q-${idx + 1}`,
      difficulty,
      mode: 'direct',
      promptAr: `سؤال ${startUid + idx}`,
      answerAr: `إجابة ${idx}`,
      acceptedAnswers: [`إجابة ${idx}`],
      choicesAr: [`إجابة ${idx}`, 'ب', 'ج', 'د'],
      hintsAr: ['تلميح 1', 'تلميح 2'],
      source: 'مصدر',
    })),
  };
}

describe('Base64 Bitset, Anti-Repetition & Resilient Storage', () => {
  it('encodes and decodes 1 bit per UID accurately and compactly', () => {
    const uids = [1, 2, 8, 9, 128, 420];
    const b64 = encodeUidsToBase64Bitset(uids);
    // 420 bits = 53 bytes -> ~72 Base64 characters
    expect(b64.length).toBeLessThanOrEqual(76);

    const decoded = decodeBase64BitsetToSet(b64);
    expect([...decoded].sort((a, b) => a - b)).toEqual(uids);
    expect(hasUidInBitset(b64, 420)).toBe(true);
    expect(hasUidInBitset(b64, 419)).toBe(false);

    const cleared = clearUidsFromBitset(b64, [420]);
    expect(hasUidInBitset(cleared, 420)).toBe(false);
    expect(hasUidInBitset(cleared, 128)).toBe(true);
  });

  it('merges two Base64 bitsets cleanly for device sync', () => {
    const a = encodeUidsToBase64Bitset([1, 5, 10]);
    const b = encodeUidsToBase64Bitset([5, 12, 50]);
    const merged = mergeBase64Bitsets(a, b);
    expect([...decodeBase64BitsetToSet(merged)].sort((x, y) => x - y)).toEqual([1, 5, 10, 12, 50]);
  });

  it('auto-resets ONLY the depleted category when a tier drops below 2 unplayed questions', () => {
    const packA = makePack('cat-a', 1); // UIDs 1..9 (3 per tier)
    const packB = makePack('cat-b', 100); // UIDs 100..108

    // Mark 2 of 3 questions played in cat-a's 200 tier (leaves only 1 unplayed < 2)
    // and only 1 question played in cat-b's 200 tier (leaves 2 unplayed >= 2)
    const initialBitset = encodeUidsToBase64Bitset([1, 2, 100]);

    const res = selectQuestionsForCategory(packA, initialBitset, () => 0.1);
    expect(res.wasReset).toBe(true);
    expect(res.resetNotice).not.toBeNull();
    expect(res.resetNotice?.categoryId).toBe('cat-a');
    expect(res.selectedQuestions).toHaveLength(6);

    // cat-a bits cleared, cat-b bits MUST remain untouched
    expect(hasUidInBitset(res.updatedBitset, 1)).toBe(false);
    expect(hasUidInBitset(res.updatedBitset, 2)).toBe(false);
    expect(hasUidInBitset(res.updatedBitset, 100)).toBe(true);

    // Pack B still has >= 2 unplayed per tier -> does NOT reset and excludes played uid 100
    const resB = selectQuestionsForCategory(packB, res.updatedBitset, () => 0.1);
    expect(resB.wasReset).toBe(false);
    expect(resB.selectedQuestions.every((q) => q.uid !== 100)).toBe(true);
  });

  it('exports and imports compact Base64 sync codes', () => {
    const localBitset = addUidsToBitset('', [3, 7, 25]);
    const remoteBitset = addUidsToBitset('', [25, 42, 99]);
    const code = exportHistorySyncCode(remoteBitset);
    expect(code.startsWith('FARRA1:')).toBe(true);

    const imported = importHistorySyncCode(code, localBitset, 'merge');
    expect(imported.ok).toBe(true);
    expect(imported.playedCount).toBe(5);
    expect(countBitsInBitset(imported.bitset)).toBe(5);

    const bad = importHistorySyncCode('INVALID_CODE', localBitset);
    expect(bad.ok).toBe(false);
    expect(bad.errorAr).toBeTruthy();
  });

  it('ResilientStorageAdapter catches localStorage QuotaExceededError without throwing', async () => {
    const adapter = new ResilientStorageAdapter();
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Quota exceeded', 'QuotaExceededError');
    });

    try {
      const backend = await adapter.setItem('test_key', 'payload_value');
      expect(['indexedDB', 'memory']).toContain(backend);
      const val = await adapter.getItem('test_key');
      expect(val).toBe('payload_value');
    } finally {
      setItemSpy.mockRestore();
    }
  });
});
