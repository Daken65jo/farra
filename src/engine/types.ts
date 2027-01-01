import type { AudioDialogue, CategoryMeta, Difficulty, Question, VideoClip } from '../schema/pack';

export type { AudioDialogue, VideoClip };

export type CharadesQuestion = Extract<Question, { mode: 'charades' }>;

export type TeamColorId = 'blue' | 'amber' | 'emerald' | 'rose';

export type PowerUpId =
  | 'double_points'
  | 'the_pit'
  | 'two_shots'
  | 'phone_friend'
  | 'the_trap'
  | 'bench'
  | 'hint_or_time';

export type PowerUpTiming = 'pre_reveal' | 'post_reveal';

export interface PowerUpDefinition {
  id: PowerUpId;
  nameAr: string;
  shortDescAr: string;
  timing: PowerUpTiming;
  requiresTarget: boolean;
  activeTeamOnly: boolean;
}

export type TimerPreset = 30 | 60 | 90 | 120 | 'off' | 'graded';
export type StealTimerPreset = 10 | 15;
export type PitMode = 'balanced' | 'classic';

export interface GameConfig {
  timerPreset: TimerPreset;
  stealTimerSec: StealTimerPreset;
  pitMode: PitMode;
  hatTrickBonus: boolean;
  hiddenTreasure: boolean;
  familyMode: boolean;
}

export interface TeamStats {
  correctCount: number;
  stealCount: number;
  wrongCount: number;
  powerUpsUsed: number;
  hatTricksEarned: number;
}

export interface TeamState {
  id: string;
  name: string;
  color: TeamColorId;
  score: number;
  streak: number;
  selectedPowerUps: [PowerUpId, PowerUpId, PowerUpId];
  usedPowerUps: PowerUpId[];
  /** Anti-Dogpile Shield (3-4 teams): true once hit by الحفرة for the remainder of the match. */
  pitImmunity: boolean;
  stats: TeamStats;
}

export interface TeamSetupInput {
  id?: string;
  name: string;
  color: TeamColorId;
  selectedPowerUps: [PowerUpId, PowerUpId, PowerUpId];
}

export type TileStatus = 'available' | 'active' | 'answered';

export interface BoardTile {
  id: string;
  categoryId: string;
  difficulty: Difficulty;
  slotIndex: number; // 0..5 (two 200, two 400, two 600)
  question: Question;
  status: TileStatus;
  isHiddenTreasure: boolean;
  resolvedByTeamId: string | null;
  pointsAwarded: number;
  wasStolen: boolean;
}

export interface BoardCategoryColumn {
  category: CategoryMeta;
  tiles: BoardTile[]; // Always 6 tiles
}

export type TimerStage = 'idle' | 'primary' | 'steal' | 'phone' | 'ended';

export interface TurnTimerState {
  stage: TimerStage;
  totalSec: number;
  remainingSec: number;
  isPaused: boolean;
  waitingForMedia: boolean;
  pausedPrimaryRemainingSec: number | null;
}

export interface ActiveTurnState {
  tileId: string;
  categoryId: string;
  question: Question;
  isTiebreaker: boolean;
  pickerTeamId: string;
  answeringTeamId: string;
  rapidTeamId?: string;
  isQuestionRevealed: boolean;
  isAnswerRevealed: boolean;
  activePowerUp: PowerUpId | null;
  pitTargetTeamId: string | null;
  trapTargetTeamId: string | null;
  benchedTeamId: string | null;
  attemptsRemaining: number;
  hintsRevealed: number; // 0 | 1 | 2
  freeHintsUsed: number;
  choicesUnlocked: boolean;
  closestGuesses: Record<string, number>;
  timer: TurnTimerState;
}

export interface TurnOutcome {
  tileId: string;
  questionUid: number;
  awardType: 'active' | 'steal' | 'nobody';
  winnerTeamId: string | null;
  pointsAwarded: number;
  hatTrickAwarded: boolean;
  pitVictimTeamId: string | null;
  pitPenaltyApplied: number;
  pitAttackerRiskPenalty: number;
  pitImmunityGrantedToTeamId: string | null;
  summaryAr: string;
}

export type MatchEventOutcome = 'correct' | 'wrong' | 'skipped';

export interface MatchEvent {
  questionUid: number;
  packId: string;
  packTitle: string;
  points: Difficulty;
  awardedPoints?: number;
  turnIndex: number;
  outcome: MatchEventOutcome;
  teamId: string | null;
  teamName: string | null;
  missedTeamId?: string | null;
  isSteal: boolean;
  viaBuzzer: boolean;
  playerId?: string;
  playerName?: string;
  buzzerReactionMs?: number;
  scoreSnapshot: Record<string, number>;
}

export interface UndoSnapshot {
  teams: TeamState[];
  board: BoardCategoryColumn[];
  activeTeamIndex: number;
  turnNumber: number;
  playedUidsInMatch: number[];
  matchEvents: MatchEvent[];
}

export type MatchPhase =
  | 'board'
  | 'pre_reveal'
  | 'question'
  | 'answer_revealed'
  | 'tiebreaker'
  | 'finished';

export interface GameState {
  matchId: string;
  startedAt: string;
  phase: MatchPhase;
  config: GameConfig;
  teams: TeamState[];
  activeTeamIndex: number;
  board: BoardCategoryColumn[];
  activeTurn: ActiveTurnState | null;
  lastOutcome: TurnOutcome | null;
  lastErrorAr: string | null;
  turnNumber: number;
  tiedTeamIds: string[];
  winnerTeamId: string | null;
  playedUidsInMatch: number[];
  matchEvents: MatchEvent[];
  undoStack: UndoSnapshot[];
}

export type JudgeAwardType = 'active' | 'steal' | 'nobody';

export type GameAction =
  | { type: 'SELECT_TILE'; tileId: string }
  | { type: 'CANCEL_TILE_SELECTION' }
  | {
      type: 'ACTIVATE_POWER_UP';
      powerUpId: PowerUpId;
      targetTeamId?: string;
      hintOrTimeChoice?: 'free_hint' | 'extra_time';
    }
  | { type: 'REVEAL_QUESTION'; awaitActor?: boolean }
  | { type: 'SET_MEDIA_READY'; ready: boolean }
  | { type: 'TICK_TIMER' }
  | { type: 'TOGGLE_PAUSE_TIMER' }
  | { type: 'ADD_TIMER_SECONDS'; seconds?: number }
  | { type: 'START_STEAL_TIMER' }
  | { type: 'START_CHARADES_TIMER' }
  | { type: 'END_PHONE_TIMER' }
  | { type: 'REVEAL_HINT' }
  | { type: 'UNLOCK_CHOICES' }
  | { type: 'USE_FIRST_SHOT_MISS' }
  | { type: 'SUBMIT_CLOSEST_GUESS'; teamId: string; value: number }
  | { type: 'REVEAL_ANSWER' }
  | {
      type: 'JUDGE_QUESTION';
      awardType: JudgeAwardType;
      winnerTeamId?: string;
      viaBuzzer?: boolean;
      playerId?: string;
      playerName?: string;
      buzzerReactionMs?: number;
    }
  | {
      type: 'RECORD_WRONG_BUZZ';
      teamId: string;
      playerId: string;
      playerName: string;
      buzzerReactionMs?: number;
    }
  | { type: 'START_TIEBREAKER_QUESTION'; question: Question }
  | {
      type: 'RESOLVE_TIEBREAKER';
      winnerTeamId: string | null;
      viaBuzzer?: boolean;
      playerId?: string;
      playerName?: string;
      buzzerReactionMs?: number;
    }
  | { type: 'ADJUST_SCORE'; teamId: string; delta: number }
  | { type: 'UNDO_LAST_TURN' }
  | { type: 'CLEAR_ERROR' };
