import { POWER_UPS_BY_ID } from './constants';
import type { GameState, PowerUpId } from './types';

export function rapidStealOrder({ teams, activeTeamIndex }: GameState) {
  return Array.from(
    { length: teams.length - 1 },
    (_, i) => teams[(activeTeamIndex + i + 1) % teams.length],
  );
}

export type PowerUpRejectionCode =
  | 'NO_ACTIVE_TURN'
  | 'TIEBREAKER_DISABLED'
  | 'MUTUAL_EXCLUSIVITY'
  | 'PRE_REVEAL_LOCKED'
  | 'POST_REVEAL_ONLY'
  | 'NOT_EQUIPPED'
  | 'ALREADY_USED'
  | 'STEAL_STAGE_RESTRICTED'
  | 'TARGET_REQUIRED'
  | 'INVALID_TARGET'
  | 'ANTI_DOGPILE_SHIELD';

export interface PowerUpValidationResult {
  allowed: boolean;
  code?: PowerUpRejectionCode;
  reasonAr?: string;
}

/**
 * Enforces ALL 4 Mandatory Balance Rules for power-up activation:
 * 1) Pre-Reveal Lock: double_points (×2) and the_pit (الحفرة) strictly locked once question is revealed.
 * 2) Mutual Exclusivity: max 1 power-up per turn (no stacking ×2 + الحفرة or combining any two).
 * 3) (Scoring) Capped Deduction & Floor handled in scoring/reducer.
 * 4) Anti-Dogpile Shield (3-4 teams): a team hit by الحفرة once receives immunity for rest of match.
 */
export function canActivatePowerUp(
  state: GameState,
  powerUpId: PowerUpId,
  targetTeamId?: string,
): PowerUpValidationResult {
  const turn = state.activeTurn;
  if (!turn) {
    return {
      allowed: false,
      code: 'NO_ACTIVE_TURN',
      reasonAr: 'لا يوجد سؤال نشط حالياً.',
    };
  }

  if (turn.isTiebreaker) {
    return {
      allowed: false,
      code: 'TIEBREAKER_DISABLED',
      reasonAr: 'وسائل المساعدة غير متاحة في سؤال كسر التعادل.',
    };
  }

  // Balance Rule #2: Mutual Exclusivity (max 1 power-up per turn)
  if (turn.activePowerUp !== null) {
    return {
      allowed: false,
      code: 'MUTUAL_EXCLUSIVITY',
      reasonAr: 'يُسمح باستخدام وسيلة مساعدة واحدة فقط في كل دور.',
    };
  }

  const def = POWER_UPS_BY_ID[powerUpId];

  // Balance Rule #1: Pre-Reveal Lock
  if (def.timing === 'pre_reveal') {
    if (state.phase !== 'pre_reveal' || turn.isQuestionRevealed) {
      return {
        allowed: false,
        code: 'PRE_REVEAL_LOCKED',
        reasonAr: `وسيلة «${def.nameAr}» متاحة قبل كشف السؤال فقط.`,
      };
    }
  } else {
    // Post-reveal power-ups only after question is revealed and before answer reveal
    if (state.phase !== 'question' || !turn.isQuestionRevealed) {
      return {
        allowed: false,
        code: 'POST_REVEAL_ONLY',
        reasonAr: `وسيلة «${def.nameAr}» تُستخدم بعد كشف السؤال فقط.`,
      };
    }
  }

  // جاوب جوابين is strictly active team only (cannot be triggered during steal phase)
  if (powerUpId === 'two_shots' && (turn.rapidTeamId || turn.timer.stage === 'steal')) {
    return {
      allowed: false,
      code: 'STEAL_STAGE_RESTRICTED',
      reasonAr: 'وسيلة «جاوب جوابين» متاحة للفريق النشط فقط وليس في وقت السرقة.',
    };
  }

  const activeTeam = state.teams.find((t) => t.id === turn.pickerTeamId);
  if (!activeTeam) {
    return {
      allowed: false,
      code: 'NO_ACTIVE_TURN',
      reasonAr: 'تعذّر تحديد الفريق النشط.',
    };
  }

  if (!activeTeam.selectedPowerUps.includes(powerUpId)) {
    return {
      allowed: false,
      code: 'NOT_EQUIPPED',
      reasonAr: `فريق «${activeTeam.name}» لم يختر وسيلة «${def.nameAr}» قبل المباراة.`,
    };
  }

  if (activeTeam.usedPowerUps.includes(powerUpId)) {
    return {
      allowed: false,
      code: 'ALREADY_USED',
      reasonAr: `تم استخدام وسيلة «${def.nameAr}» مسبقاً في هذه المباراة.`,
    };
  }

  if (def.requiresTarget) {
    if (!targetTeamId) {
      return {
        allowed: false,
        code: 'TARGET_REQUIRED',
        reasonAr: 'يجب اختيار فريق منافس لاستخدام هذه الوسيلة.',
      };
    }
    const targetTeam = state.teams.find((t) => t.id === targetTeamId);
    if (!targetTeam || targetTeam.id === activeTeam.id) {
      return {
        allowed: false,
        code: 'INVALID_TARGET',
        reasonAr: 'يجب اختيار فريق منافس صالح.',
      };
    }

    // Balance Rule #4: Anti-Dogpile Shield (3-4 teams)
    if (powerUpId === 'the_pit' && state.teams.length >= 3 && targetTeam.pitImmunity) {
      return {
        allowed: false,
        code: 'ANTI_DOGPILE_SHIELD',
        reasonAr: `فريق «${targetTeam.name}» محمي بدرع الحفرة لبقية المباراة.`,
      };
    }
  }

  return { allowed: true };
}

export function getEligiblePitTargets(state: GameState): string[] {
  const turn = state.activeTurn;
  if (!turn) return [];

  return state.teams
    .filter((team) => {
      if (team.id === turn.pickerTeamId) return false;
      if (state.teams.length >= 3 && team.pitImmunity) return false;
      return true;
    })
    .map((team) => team.id);
}
