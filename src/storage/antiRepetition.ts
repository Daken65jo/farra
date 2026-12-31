import type { CategoryPack, Difficulty, Question } from '../schema/pack';
import {
  clearUidsFromBitset,
  decodeBase64BitsetToSet,
} from '../utils/bitset';

export interface CategoryResetNotice {
  categoryId: string;
  categoryTitleAr: string;
  messageAr: string;
}

export interface CategorySelectionResult {
  selectedQuestions: Question[]; // Always 6: 2x200, 2x400, 2x600
  updatedBitset: string;
  wasReset: boolean;
  resetNotice: CategoryResetNotice | null;
}

const REQUIRED_TIERS: readonly Difficulty[] = [200, 400, 600];
const QUESTIONS_PER_TIER = 2;

function shuffleCopy<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function getUnplayedCountsByTier(
  pack: CategoryPack,
  playedBitset: string,
): Record<Difficulty, number> {
  const played = decodeBase64BitsetToSet(playedBitset);
  const counts: Record<Difficulty, number> = { 200: 0, 400: 0, 600: 0 };
  for (const q of pack.questions) {
    if (!played.has(q.uid)) {
      counts[q.difficulty] += 1;
    }
  }
  return counts;
}

/**
 * Selects 6 questions (2x200, 2x400, 2x600) from a category pack avoiding previously played UIDs.
 * If any difficulty tier has fewer than 2 unplayed questions remaining, resets ONLY this category's
 * played bits and returns a clear Arabic notification while preserving all other categories.
 */
export function selectQuestionsForCategory(
  pack: CategoryPack,
  playedBitset: string,
  rng: () => number = Math.random,
): CategorySelectionResult {
  let currentBitset = playedBitset;
  let playedSet = decodeBase64BitsetToSet(currentBitset);

  const byTier = (tier: Difficulty, played: Set<number>) =>
    pack.questions.filter((q) => q.difficulty === tier && !played.has(q.uid));

  const needsReset = REQUIRED_TIERS.some(
    (tier) => byTier(tier, playedSet).length < QUESTIONS_PER_TIER,
  );

  let resetNotice: CategoryResetNotice | null = null;

  if (needsReset) {
    const categoryUids = pack.questions.map((q) => q.uid);
    currentBitset = clearUidsFromBitset(currentBitset, categoryUids);
    playedSet = decodeBase64BitsetToSet(currentBitset);
    resetNotice = {
      categoryId: pack.category.id,
      categoryTitleAr: pack.category.titleAr,
      messageAr: `اكتملت أسئلة فئة «${pack.category.titleAr}»! تم تصفير سجل هذه الفئة فقط لإعادة اللعب بأسئلة جديدة.`,
    };
  }

  const selected: Question[] = [];
  for (const tier of REQUIRED_TIERS) {
    const pool = byTier(tier, playedSet);
    const chosen = shuffleCopy(pool, rng).slice(0, QUESTIONS_PER_TIER);
    selected.push(...chosen);
  }

  return {
    selectedQuestions: selected,
    updatedBitset: currentBitset,
    wasReset: needsReset,
    resetNotice,
  };
}
