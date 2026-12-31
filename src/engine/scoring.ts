import type { Difficulty } from '../schema/pack';
import {
  GRADED_TIMER_SECONDS,
  HINT_POINT_MULTIPLIERS,
  OPTIONAL_CHOICES_MULTIPLIER,
} from './constants';
import type { ActiveTurnState, BoardTile, GameConfig, PitMode, TimerPreset } from './types';

export function getPrimaryTimerSeconds(
  preset: TimerPreset,
  difficulty: Difficulty,
): number | null {
  if (preset === 'off') return null;
  if (preset === 'graded') return GRADED_TIMER_SECONDS[difficulty];
  return preset;
}

/**
 * Computes hint multiplier from 0/1/2 paid hints: 100% -> 67% -> 33%.
 * Free hints (from تلميح مجاني) do NOT reduce score.
 */
export function getHintMultiplier(hintsRevealed: number, freeHintsUsed = 0): number {
  const paidHints = Math.max(0, Math.min(2, hintsRevealed - freeHintsUsed));
  return HINT_POINT_MULTIPLIERS[paidHints];
}

/**
 * Calculates the question's effective points before/after active team multipliers.
 * - Base points = difficulty (200/400/600), doubled if Hidden Treasure tile
 * - Visual / Hint Ladder / paid hints scale by 100% -> 67% -> 33%
 * - Optional 4-choice activation applies -50% unless Family Mode is enabled (or question is inherently multiple_choice)
 * - Double Points (×2) applies ONLY when awarded to the active (picker) team
 */
export function calculateAwardPoints(params: {
  tile: BoardTile;
  turn: ActiveTurnState;
  config: GameConfig;
  isSteal: boolean;
}): number {
  const { tile, turn, config, isSteal } = params;
  let points = tile.difficulty * (tile.isHiddenTreasure ? 2 : 1);

  const paidHints = Math.max(0, Math.min(2, turn.hintsRevealed - turn.freeHintsUsed));
  if (
    paidHints > 0 &&
    (tile.question.mode === 'visual' ||
      tile.question.mode === 'hint_ladder' ||
      tile.question.mode === 'direct' ||
      tile.question.mode === 'multiple_choice' ||
      tile.question.mode === 'closest_wins')
  ) {
    points = Math.round(points * HINT_POINT_MULTIPLIERS[paidHints]);
  }

  if (
    turn.choicesUnlocked &&
    tile.question.mode !== 'multiple_choice' &&
    !config.familyMode
  ) {
    points = Math.round(points * OPTIONAL_CHOICES_MULTIPLIER);
  }

  if (!isSteal && turn.activePowerUp === 'double_points') {
    points = points * 2;
  }

  return points;
}

/**
 * Balance Rule #3: Capped Deduction & Floor.
 * - Balanced mode: 50% deduction of question base points
 * - Classic mode: 100% deduction of question base points
 */
export function calculatePitTargetDeduction(basePoints: number, pitMode: PitMode): number {
  const ratio = pitMode === 'classic' ? 1.0 : 0.5;
  return Math.round(basePoints * ratio);
}

/**
 * Balance Rule #3: Attacker Risk Penalty (-25% when attacker misses on الحفرة).
 */
export function calculatePitAttackerMissPenalty(basePoints: number): number {
  return Math.round(basePoints * 0.25);
}

/**
 * Floor guarantee: team score never drops below 0.
 */
export function applyFlooredScoreDelta(currentScore: number, delta: number): number {
  return Math.max(0, currentScore + delta);
}

export interface ClosestWinsEvaluation {
  target: number;
  rankings: Array<{
    teamId: string;
    guess: number;
    distance: number;
  }>;
  closestTeamIds: string[];
}

export function evaluateClosestWins(
  guesses: Record<string, number>,
  target: number,
): ClosestWinsEvaluation {
  const rankings = Object.entries(guesses)
    .filter(([, val]) => Number.isFinite(val))
    .map(([teamId, guess]) => ({
      teamId,
      guess,
      distance: Math.abs(guess - target),
    }))
    .sort((a, b) => a.distance - b.distance);

  if (rankings.length === 0) {
    return { target, rankings: [], closestTeamIds: [] };
  }

  const minDistance = rankings[0].distance;
  const closestTeamIds = rankings
    .filter((r) => r.distance === minDistance)
    .map((r) => r.teamId);

  return { target, rankings, closestTeamIds };
}
