import type { CategoryMeta, Question } from '../schema/pack';
import {
  requiredCategoryCount,
  DEFAULT_EXTRA_TIME_SECONDS,
  DEFAULT_GAME_CONFIG,
  HAT_TRICK_BONUS_POINTS,
  HAT_TRICK_STREAK,
  PHONE_FRIEND_SECONDS,
  POWER_UP_EXTRA_TIME_SECONDS,
} from './constants';
import { canActivatePowerUp, rapidStealOrder } from './rules';
import {
  applyFlooredScoreDelta,
  calculateAwardPoints,
  calculatePitAttackerMissPenalty,
  calculatePitTargetDeduction,
  getPrimaryTimerSeconds,
} from './scoring';
import type {
  ActiveTurnState,
  BoardCategoryColumn,
  BoardTile,
  GameAction,
  GameConfig,
  GameState,
  MatchEvent,
  TeamSetupInput,
  TeamState,
  TurnOutcome,
  UndoSnapshot,
} from './types';

export interface CreateMatchParams {
  teams: TeamSetupInput[];
  categories: Array<{
    category: CategoryMeta;
    questions: Question[]; // 6 questions: 2x200, 2x400, 2x600
  }>;
  config?: Partial<GameConfig>;
  startingTeamIndex?: number;
  rng?: () => number;
}

function cloneTeams(teams: readonly TeamState[]): TeamState[] {
  return teams.map((t) => ({
    ...t,
    selectedPowerUps: [...t.selectedPowerUps] as [
      TeamState['selectedPowerUps'][0],
      TeamState['selectedPowerUps'][1],
      TeamState['selectedPowerUps'][2],
    ],
    usedPowerUps: [...t.usedPowerUps],
    stats: { ...t.stats },
  }));
}

function cloneBoard(board: readonly BoardCategoryColumn[]): BoardCategoryColumn[] {
  return board.map((col) => ({
    category: { ...col.category },
    tiles: col.tiles.map((tile) => ({ ...tile })),
  }));
}

function findTile(board: readonly BoardCategoryColumn[], tileId: string): BoardTile | null {
  for (const col of board) {
    for (const tile of col.tiles) {
      if (tile.id === tileId) return tile;
    }
  }
  return null;
}

function buildScoreSnapshot(teams: readonly TeamState[]): Record<string, number> {
  const snapshot: Record<string, number> = {};
  for (const team of teams) {
    snapshot[team.id] = team.score;
  }
  return snapshot;
}

function findColumn(
  board: readonly BoardCategoryColumn[],
  categoryId: string,
): BoardCategoryColumn | null {
  for (const col of board) {
    if (col.category.id === categoryId) return col;
  }
  return null;
}

function cloneEvents(events: readonly MatchEvent[] | undefined): MatchEvent[] {
  return (events ?? []).map((ev) => ({
    ...ev,
    scoreSnapshot: { ...ev.scoreSnapshot },
  }));
}

function computeLeaders(teams: readonly TeamState[]): {
  maxScore: number;
  leaderIds: string[];
} {
  let maxScore = -Infinity;
  for (const team of teams) {
    if (team.score > maxScore) maxScore = team.score;
  }
  const leaderIds = teams.filter((t) => t.score === maxScore).map((t) => t.id);
  return { maxScore, leaderIds };
}

export function createMatchState(params: CreateMatchParams): GameState {
  const { teams: teamInputs, categories, config: partialConfig, rng = Math.random } = params;

  if (teamInputs.length < 2 || teamInputs.length > 4) {
    throw new Error('Farra requires between 2 and 4 teams.');
  }
  const required = requiredCategoryCount(teamInputs.length);
  if (
    categories.length !== required ||
    new Set(categories.map((c) => c.category.id)).size !== required
  ) {
    throw new Error(`Farra board requires exactly ${required} distinct categories.`);
  }
  const first = params.startingTeamIndex ?? 0;
  if (!Number.isInteger(first) || !teamInputs[first]) throw new Error('Invalid starting team.');

  const config: GameConfig = {
    ...DEFAULT_GAME_CONFIG,
    ...partialConfig,
  };

  const teams: TeamState[] = teamInputs.map((input, idx) => {
    const uniquePowerUps = new Set(input.selectedPowerUps);
    if (input.selectedPowerUps.length !== 3 || uniquePowerUps.size !== 3) {
      throw new Error(`Team ${input.name} must select 3 distinct power-ups.`);
    }
    return {
      id: input.id ?? `team-${idx + 1}`,
      name: input.name.trim() || `الفريق ${idx + 1}`,
      color: input.color,
      score: 0,
      streak: 0,
      selectedPowerUps: [...input.selectedPowerUps] as [
        TeamState['selectedPowerUps'][0],
        TeamState['selectedPowerUps'][1],
        TeamState['selectedPowerUps'][2],
      ],
      usedPowerUps: [],
      pitImmunity: false,
      stats: {
        correctCount: 0,
        stealCount: 0,
        wrongCount: 0,
        powerUpsUsed: 0,
        hatTricksEarned: 0,
      },
    };
  });

  const board: BoardCategoryColumn[] = categories.map(({ category, questions }) => {
    if (questions.length !== 6) {
      throw new Error(`Category ${category.id} must have exactly 6 selected questions.`);
    }
    const sorted = [...questions].sort((a, b) => a.difficulty - b.difficulty);
    const tiles: BoardTile[] = sorted.map((question, slotIndex) => ({
      id: `${category.id}:${slotIndex}:${question.uid}`,
      categoryId: category.id,
      difficulty: question.difficulty,
      slotIndex,
      question,
      status: 'available',
      isHiddenTreasure: false,
      resolvedByTeamId: null,
      pointsAwarded: 0,
      wasStolen: false,
    }));

    return { category, tiles };
  });

  // Optional fun toggle: mark 1 secret Hidden Treasure (×2) tile on the 6×6 board
  if (config.hiddenTreasure) {
    const flatTiles = board.flatMap((col) => col.tiles);
    if (flatTiles.length > 0) {
      const treasureIdx = Math.floor(rng() * flatTiles.length);
      flatTiles[treasureIdx].isHiddenTreasure = true;
    }
  }

  return {
    matchId: `farra-${Date.now().toString(36)}-${Math.floor(rng() * 1e6).toString(36)}`,
    startedAt: new Date().toISOString(),
    phase: 'board',
    config,
    teams,
    activeTeamIndex: first,
    board,
    activeTurn: null,
    lastOutcome: null,
    lastErrorAr: null,
    turnNumber: 1,
    tiedTeamIds: [],
    winnerTeamId: null,
    playedUidsInMatch: [],
    matchEvents: [],
    undoStack: [],
  };
}

function createTurnState(
  tile: BoardTile,
  pickerTeamId: string,
  config: GameConfig,
  isTiebreaker = false,
): ActiveTurnState {
  const primarySec = getPrimaryTimerSeconds(config.timerPreset, tile.difficulty);
  return {
    tileId: tile.id,
    categoryId: tile.categoryId,
    question: tile.question,
    isTiebreaker,
    pickerTeamId,
    answeringTeamId: pickerTeamId,
    isQuestionRevealed: false,
    isAnswerRevealed: false,
    activePowerUp: null,
    pitTargetTeamId: null,
    trapTargetTeamId: null,
    benchedTeamId: null,
    attemptsRemaining: 1,
    hintsRevealed: 0,
    freeHintsUsed: 0,
    choicesUnlocked: tile.question.mode === 'multiple_choice',
    closestGuesses: {},
    timer: {
      stage: primarySec === null ? 'idle' : 'primary',
      totalSec: primarySec ?? 0,
      remainingSec: primarySec ?? 0,
      isPaused: true,
      waitingForMedia: Boolean(tile.question.media),
      pausedPrimaryRemainingSec: null,
    },
  };
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'CLEAR_ERROR':
      return state.lastErrorAr ? { ...state, lastErrorAr: null } : state;

    case 'SELECT_TILE': {
      if (state.phase !== 'board') {
        return { ...state, lastErrorAr: 'لا يمكن اختيار بطاقة جديدة أثناء سؤال نشط.' };
      }
      const tile = findTile(state.board, action.tileId);
      if (!tile || tile.status !== 'available') {
        return { ...state, lastErrorAr: 'هذه البطاقة غير متاحة للاختيار.' };
      }

      const activeTeam = state.teams[state.activeTeamIndex];
      const nextBoard = cloneBoard(state.board);
      const targetTile = findTile(nextBoard, action.tileId)!;
      targetTile.status = 'active';

      return {
        ...state,
        phase: 'pre_reveal',
        board: nextBoard,
        activeTurn: createTurnState(targetTile, activeTeam.id, state.config, false),
        lastErrorAr: null,
      };
    }

    case 'CANCEL_TILE_SELECTION': {
      if (state.phase !== 'pre_reveal' || !state.activeTurn) return state;
      if (state.activeTurn.activePowerUp !== null) {
        return {
          ...state,
          lastErrorAr: 'لا يمكن التراجع بعد تفعيل وسيلة مساعدة في هذا الدور.',
        };
      }
      const nextBoard = cloneBoard(state.board);
      const tile = findTile(nextBoard, state.activeTurn.tileId);
      if (tile) tile.status = 'available';

      return {
        ...state,
        phase: 'board',
        board: nextBoard,
        activeTurn: null,
        lastErrorAr: null,
      };
    }

    case 'ACTIVATE_POWER_UP': {
      const validation = canActivatePowerUp(state, action.powerUpId, action.targetTeamId);
      if (!validation.allowed || !state.activeTurn) {
        return {
          ...state,
          lastErrorAr: validation.reasonAr ?? 'لا يمكن استخدام هذه الوسيلة الآن.',
        };
      }

      const nextTeams = cloneTeams(state.teams);
      const activeTeam = nextTeams.find((t) => t.id === state.activeTurn!.pickerTeamId)!;
      activeTeam.usedPowerUps.push(action.powerUpId);
      activeTeam.stats.powerUpsUsed += 1;

      const nextTurn: ActiveTurnState = {
        ...state.activeTurn,
        activePowerUp: action.powerUpId,
        timer: { ...state.activeTurn.timer },
      };

      switch (action.powerUpId) {
        case 'double_points':
          break;
        case 'the_pit':
          nextTurn.pitTargetTeamId = action.targetTeamId ?? null;
          break;
        case 'two_shots':
          nextTurn.attemptsRemaining = 2;
          break;
        case 'phone_friend':
          nextTurn.timer = {
            ...nextTurn.timer,
            pausedPrimaryRemainingSec: nextTurn.timer.remainingSec,
            stage: 'phone',
            totalSec: PHONE_FRIEND_SECONDS,
            remainingSec: PHONE_FRIEND_SECONDS,
            isPaused: false,
            waitingForMedia: false,
          };
          break;
        case 'the_trap':
          nextTurn.trapTargetTeamId = action.targetTeamId ?? null;
          if (action.targetTeamId) {
            nextTurn.answeringTeamId = action.targetTeamId;
          }
          break;
        case 'bench':
          nextTurn.benchedTeamId = action.targetTeamId ?? null;
          break;
        case 'hint_or_time': {
          const mode = action.hintOrTimeChoice ?? 'free_hint';
          if (mode === 'extra_time') {
            nextTurn.timer.remainingSec += POWER_UP_EXTRA_TIME_SECONDS;
            nextTurn.timer.totalSec += POWER_UP_EXTRA_TIME_SECONDS;
            if (nextTurn.timer.stage === 'ended' || nextTurn.timer.stage === 'idle') {
              nextTurn.timer.stage = 'primary';
              nextTurn.timer.isPaused = false;
            }
          } else {
            if (nextTurn.hintsRevealed < 2) {
              nextTurn.hintsRevealed += 1;
              nextTurn.freeHintsUsed += 1;
            }
          }
          break;
        }
      }

      return {
        ...state,
        teams: nextTeams,
        activeTurn: nextTurn,
        lastErrorAr: null,
      };
    }

    case 'REVEAL_QUESTION': {
      if (state.phase !== 'pre_reveal' || !state.activeTurn) return state;

      const hasMedia = Boolean(state.activeTurn.question.media);
      const timerOff = state.config.timerPreset === 'off';
      const awaitActor = action.awaitActor && state.activeTurn.question.mode === 'charades';

      return {
        ...state,
        phase: 'question',
        activeTurn: {
          ...state.activeTurn,
          isQuestionRevealed: true,
          timer: {
            ...state.activeTurn.timer,
            stage: timerOff && !awaitActor ? 'idle' : 'primary',
            isPaused: timerOff || !!awaitActor,
            ...(awaitActor ? { totalSec: 60, remainingSec: 60 } : {}),
            waitingForMedia: hasMedia,
          },
        },
        lastErrorAr: null,
      };
    }

    case 'SET_MEDIA_READY': {
      if (!state.activeTurn) return state;
      return {
        ...state,
        activeTurn: {
          ...state.activeTurn,
          timer: {
            ...state.activeTurn.timer,
            waitingForMedia: !action.ready,
          },
        },
      };
    }

    case 'TICK_TIMER': {
      if (!state.activeTurn) return state;
      const t = state.activeTurn.timer;
      if (t.isPaused || t.waitingForMedia || t.stage === 'idle' || t.stage === 'ended') {
        return state;
      }

      if (t.remainingSec > 1) {
        return {
          ...state,
          activeTurn: {
            ...state.activeTurn,
            timer: {
              ...t,
              remainingSec: t.remainingSec - 1,
            },
          },
        };
      }

      // Timer hit 0
      if (t.stage === 'phone') {
        const resumedPrimary = t.pausedPrimaryRemainingSec ?? 0;
        const nextStage =
          state.config.timerPreset === 'off' ? 'idle' : resumedPrimary > 0 ? 'primary' : 'ended';
        return {
          ...state,
          activeTurn: {
            ...state.activeTurn,
            timer: {
              ...t,
              stage: nextStage,
              remainingSec: resumedPrimary,
              isPaused: nextStage !== 'primary',
              pausedPrimaryRemainingSec: null,
            },
          },
        };
      }

      return {
        ...state,
        activeTurn: {
          ...state.activeTurn,
          timer: {
            ...t,
            stage: 'ended',
            remainingSec: 0,
            isPaused: true,
          },
        },
      };
    }

    case 'TOGGLE_PAUSE_TIMER': {
      if (!state.activeTurn) return state;
      const t = state.activeTurn.timer;
      if (t.stage === 'idle' || t.stage === 'ended') return state;
      return {
        ...state,
        activeTurn: {
          ...state.activeTurn,
          timer: {
            ...t,
            isPaused: !t.isPaused,
          },
        },
      };
    }

    case 'ADD_TIMER_SECONDS': {
      if (!state.activeTurn) return state;
      const extra = action.seconds ?? DEFAULT_EXTRA_TIME_SECONDS;
      const t = state.activeTurn.timer;
      const nextStage =
        t.stage === 'ended' ? (state.activeTurn.rapidTeamId ? 'steal' : 'primary') : t.stage;
      return {
        ...state,
        activeTurn: {
          ...state.activeTurn,
          timer: {
            ...t,
            stage: nextStage,
            totalSec: t.totalSec + extra,
            remainingSec: t.remainingSec + extra,
            isPaused: t.stage === 'ended' ? false : t.isPaused,
          },
        },
      };
    }

    case 'START_CHARADES_TIMER': {
      const turn = state.activeTurn;
      if (state.phase !== 'question' || turn?.question.mode !== 'charades' || turn.rapidTeamId)
        return state;
      return {
        ...state,
        activeTurn: {
          ...turn,
          timer: {
            stage: 'primary',
            totalSec: 60,
            remainingSec: 60,
            isPaused: false,
            waitingForMedia: false,
            pausedPrimaryRemainingSec: null,
          },
        },
      };
    }

    case 'START_STEAL_TIMER': {
      const turn = state.activeTurn;
      if (
        !turn ||
        state.phase !== 'question' ||
        turn.isTiebreaker ||
        turn.timer.waitingForMedia ||
        turn.timer.stage === 'phone'
      )
        return state;
      const order = rapidStealOrder(state);
      const next = order[order.findIndex((t) => t.id === turn.rapidTeamId) + 1];
      if (!next) return state;
      // Older saved games may still specify the original 30-second steal.
      const stealSec = state.config.stealTimerSec === 15 ? 15 : 10;
      return {
        ...state,
        activeTurn: {
          ...turn,
          rapidTeamId: next.id,
          timer: {
            stage: 'steal',
            totalSec: stealSec,
            remainingSec: stealSec,
            isPaused: false,
            waitingForMedia: false,
            pausedPrimaryRemainingSec: null,
          },
        },
      };
    }

    case 'END_PHONE_TIMER': {
      if (!state.activeTurn || state.activeTurn.timer.stage !== 'phone') return state;
      const resumed = state.activeTurn.timer.pausedPrimaryRemainingSec ?? 0;
      const nextStage =
        state.config.timerPreset === 'off' ? 'idle' : resumed > 0 ? 'primary' : 'ended';
      return {
        ...state,
        activeTurn: {
          ...state.activeTurn,
          timer: {
            ...state.activeTurn.timer,
            stage: nextStage,
            remainingSec: resumed,
            isPaused: nextStage !== 'primary',
            pausedPrimaryRemainingSec: null,
          },
        },
      };
    }

    case 'REVEAL_HINT': {
      if (!state.activeTurn || !state.activeTurn.isQuestionRevealed) return state;
      if (state.activeTurn.hintsRevealed >= 2) return state;
      return {
        ...state,
        activeTurn: {
          ...state.activeTurn,
          hintsRevealed: state.activeTurn.hintsRevealed + 1,
        },
      };
    }

    case 'UNLOCK_CHOICES': {
      if (!state.activeTurn || !state.activeTurn.isQuestionRevealed) return state;
      if (state.activeTurn.choicesUnlocked) return state;
      return {
        ...state,
        activeTurn: {
          ...state.activeTurn,
          choicesUnlocked: true,
        },
      };
    }

    case 'USE_FIRST_SHOT_MISS': {
      if (!state.activeTurn || state.activeTurn.attemptsRemaining <= 1) return state;
      return {
        ...state,
        activeTurn: {
          ...state.activeTurn,
          attemptsRemaining: state.activeTurn.attemptsRemaining - 1,
        },
      };
    }

    case 'SUBMIT_CLOSEST_GUESS': {
      if (!state.activeTurn || !Number.isFinite(action.value)) return state;
      return {
        ...state,
        activeTurn: {
          ...state.activeTurn,
          closestGuesses: {
            ...state.activeTurn.closestGuesses,
            [action.teamId]: action.value,
          },
        },
      };
    }

    case 'REVEAL_ANSWER': {
      if (!state.activeTurn || (state.phase !== 'question' && state.phase !== 'answer_revealed')) {
        return state;
      }
      return {
        ...state,
        phase: 'answer_revealed',
        activeTurn: {
          ...state.activeTurn,
          isAnswerRevealed: true,
          timer: {
            ...state.activeTurn.timer,
            isPaused: true,
          },
        },
      };
    }

    case 'RECORD_WRONG_BUZZ': {
      if (!state.activeTurn || (state.phase !== 'question' && state.phase !== 'answer_revealed')) {
        return state;
      }
      const turn = state.activeTurn;
      const team = state.teams.find((t) => t.id === action.teamId);
      if (!team) return state;
      const col = findColumn(state.board, turn.categoryId);
      const wrongEvent: MatchEvent = {
        questionUid: turn.question.uid,
        packId: col?.category.id ?? turn.categoryId,
        packTitle: col?.category.titleAr ?? (turn.isTiebreaker ? 'كسر التعادل' : turn.categoryId),
        points: turn.question.difficulty,
        awardedPoints: 0,
        turnIndex: state.turnNumber,
        outcome: 'wrong',
        teamId: team.id,
        teamName: team.name,
        isSteal: Boolean(turn.rapidTeamId && turn.rapidTeamId !== turn.answeringTeamId),
        viaBuzzer: true,
        playerId: action.playerId,
        playerName: action.playerName,
        ...(typeof action.buzzerReactionMs === 'number' && Number.isFinite(action.buzzerReactionMs)
          ? { buzzerReactionMs: Math.max(0, Math.round(action.buzzerReactionMs)) }
          : {}),
        scoreSnapshot: buildScoreSnapshot(state.teams),
      };
      return {
        ...state,
        matchEvents: [...(state.matchEvents ?? []), wrongEvent],
      };
    }

    case 'JUDGE_QUESTION': {
      if (!state.activeTurn || (state.phase !== 'question' && state.phase !== 'answer_revealed')) {
        return state;
      }

      const turn = state.activeTurn;

      // Tiebreaker questions resolve via RESOLVE_TIEBREAKER
      if (turn.isTiebreaker) {
        const winnerId =
          action.awardType === 'nobody' ? null : (action.winnerTeamId ?? turn.answeringTeamId);
        return gameReducer(state, {
          type: 'RESOLVE_TIEBREAKER',
          winnerTeamId: winnerId,
          viaBuzzer: action.viaBuzzer,
          playerId: action.playerId,
          playerName: action.playerName,
          buzzerReactionMs: action.buzzerReactionMs,
        });
      }

      // Save full Undo snapshot before closing tile (note: if power-up was activated this turn,
      // snapshot restores pre-power-up state if we refund this turn's power-up on Undo!)
      const snapshotTeams = cloneTeams(state.teams);
      if (turn.activePowerUp) {
        const pickerInSnap = snapshotTeams.find((t) => t.id === turn.pickerTeamId);
        if (pickerInSnap) {
          pickerInSnap.usedPowerUps = pickerInSnap.usedPowerUps.filter(
            (p) => p !== turn.activePowerUp,
          );
          pickerInSnap.stats.powerUpsUsed = Math.max(0, pickerInSnap.stats.powerUpsUsed - 1);
        }
      }
      const snapshotBoard = cloneBoard(state.board);
      const snapTile = findTile(snapshotBoard, turn.tileId);
      if (snapTile) {
        snapTile.status = 'available';
        snapTile.resolvedByTeamId = null;
        snapTile.pointsAwarded = 0;
        snapTile.wasStolen = false;
      }

      const undoSnapshot: UndoSnapshot = {
        teams: snapshotTeams,
        board: snapshotBoard,
        activeTeamIndex: state.activeTeamIndex,
        turnNumber: state.turnNumber,
        playedUidsInMatch: [...state.playedUidsInMatch],
        matchEvents: cloneEvents(state.matchEvents),
      };

      const nextBoard = cloneBoard(state.board);
      const tile = findTile(nextBoard, turn.tileId);
      if (!tile) return state;

      const nextTeams = cloneTeams(state.teams);
      const pickerTeam = nextTeams.find((t) => t.id === turn.pickerTeamId)!;
      const answeringTeam = nextTeams.find((t) => t.id === turn.answeringTeamId)!;

      let winnerTeam: TeamState | null = null;
      let pointsAwarded = 0;
      let hatTrickAwarded = false;
      let pitVictimTeamId: string | null = null;
      let pitPenaltyApplied = 0;
      let pitAttackerRiskPenalty = 0;
      let pitImmunityGrantedToTeamId: string | null = null;

      const pitBasePoints = tile.difficulty;

      if (action.awardType === 'active') {
        winnerTeam = answeringTeam;
        const isTrappedWin = turn.activePowerUp === 'the_trap';
        pointsAwarded = calculateAwardPoints({
          tile,
          turn,
          config: state.config,
          isSteal: isTrappedWin,
        });
        winnerTeam.score += pointsAwarded;
        winnerTeam.streak += 1;
        winnerTeam.stats.correctCount += 1;

        if (
          state.config.hatTrickBonus &&
          winnerTeam.streak > 0 &&
          winnerTeam.streak % HAT_TRICK_STREAK === 0
        ) {
          winnerTeam.score += HAT_TRICK_BONUS_POINTS;
          winnerTeam.stats.hatTricksEarned += 1;
          hatTrickAwarded = true;
        }

        // Balance Rules #3 & #4: الحفرة hit on opponent
        if (turn.activePowerUp === 'the_pit' && turn.pitTargetTeamId) {
          const victim = nextTeams.find((t) => t.id === turn.pitTargetTeamId);
          if (victim) {
            pitVictimTeamId = victim.id;
            const deduction = calculatePitTargetDeduction(pitBasePoints, state.config.pitMode);
            const prevScore = victim.score;
            victim.score = applyFlooredScoreDelta(victim.score, -deduction);
            pitPenaltyApplied = prevScore - victim.score;

            // Anti-Dogpile Shield (3-4 teams): immune for rest of match after being hit once
            if (nextTeams.length >= 3) {
              victim.pitImmunity = true;
              pitImmunityGrantedToTeamId = victim.id;
            }
          }
        }
      } else if (action.awardType === 'steal') {
        const stealer = nextTeams.find(
          (t) => t.id === action.winnerTeamId && t.id !== answeringTeam.id,
        );
        if (!stealer) {
          return {
            ...state,
            lastErrorAr: 'يجب اختيار فريق آخر لمنحه نقاط السرقة.',
          };
        }

        winnerTeam = stealer;
        pointsAwarded = calculateAwardPoints({
          tile,
          turn,
          config: state.config,
          isSteal: true,
        });
        stealer.score += pointsAwarded;
        stealer.streak += 1;
        stealer.stats.stealCount += 1;
        stealer.stats.correctCount += 1;

        if (
          state.config.hatTrickBonus &&
          stealer.streak > 0 &&
          stealer.streak % HAT_TRICK_STREAK === 0
        ) {
          stealer.score += HAT_TRICK_BONUS_POINTS;
          stealer.stats.hatTricksEarned += 1;
          hatTrickAwarded = true;
        }

        answeringTeam.streak = 0;
        answeringTeam.stats.wrongCount += 1;

        // Balance Rule #3: -25% risk penalty if الحفرة attacker misses
        if (turn.activePowerUp === 'the_pit') {
          const risk = calculatePitAttackerMissPenalty(pitBasePoints);
          const prev = pickerTeam.score;
          pickerTeam.score = applyFlooredScoreDelta(pickerTeam.score, -risk);
          pitAttackerRiskPenalty = prev - pickerTeam.score;
        }
      } else {
        // Nobody won
        answeringTeam.streak = 0;
        answeringTeam.stats.wrongCount += 1;

        // Balance Rule #3: -25% risk penalty if الحفرة attacker misses
        if (turn.activePowerUp === 'the_pit') {
          const risk = calculatePitAttackerMissPenalty(pitBasePoints);
          const prev = pickerTeam.score;
          pickerTeam.score = applyFlooredScoreDelta(pickerTeam.score, -risk);
          pitAttackerRiskPenalty = prev - pickerTeam.score;
        }
      }

      tile.status = 'answered';
      tile.resolvedByTeamId = winnerTeam?.id ?? null;
      tile.pointsAwarded = pointsAwarded;
      tile.wasStolen = action.awardType === 'steal';

      const playedUidsInMatch = state.playedUidsInMatch.includes(tile.question.uid)
        ? state.playedUidsInMatch
        : [...state.playedUidsInMatch, tile.question.uid];

      // Mandatory Turn Alternation: next team picks next tile regardless of who won or stole
      const nextActiveTeamIndex = (state.activeTeamIndex + 1) % nextTeams.length;

      const allTilesClosed = nextBoard.every((col) =>
        col.tiles.every((t) => t.status === 'answered'),
      );

      let nextPhase: GameState['phase'] = 'board';
      let tiedTeamIds: string[] = [];
      let winnerTeamId: string | null = null;

      if (allTilesClosed) {
        const { leaderIds } = computeLeaders(nextTeams);
        if (leaderIds.length > 1) {
          nextPhase = 'tiebreaker';
          tiedTeamIds = leaderIds;
        } else {
          nextPhase = 'finished';
          winnerTeamId = leaderIds[0] ?? null;
        }
      }

      const summaryParts: string[] = [];
      if (winnerTeam) {
        summaryParts.push(
          action.awardType === 'steal'
            ? `سرق فريق «${winnerTeam.name}» السؤال ونال ${pointsAwarded} نقطة`
            : `أجاب فريق «${winnerTeam.name}» بنجاح ونال ${pointsAwarded} نقطة`,
        );
      } else {
        summaryParts.push('لم يحصل أي فريق على نقاط هذا السؤال');
      }
      if (hatTrickAwarded) {
        summaryParts.push(`+ ${HAT_TRICK_BONUS_POINTS} بونص هاتريك!`);
      }
      if (pitVictimTeamId) {
        const victimName = nextTeams.find((t) => t.id === pitVictimTeamId)?.name ?? '';
        summaryParts.push(`خصم الحفرة ${pitPenaltyApplied} نقطة من «${victimName}»`);
      }
      if (pitAttackerRiskPenalty > 0) {
        summaryParts.push(`مخاطرة الحفرة خصمت ${pitAttackerRiskPenalty} نقطة من المهاجم`);
      }

      const outcome: TurnOutcome = {
        tileId: tile.id,
        questionUid: tile.question.uid,
        awardType: action.awardType,
        winnerTeamId: winnerTeam?.id ?? null,
        pointsAwarded,
        hatTrickAwarded,
        pitVictimTeamId,
        pitPenaltyApplied,
        pitAttackerRiskPenalty,
        pitImmunityGrantedToTeamId,
        summaryAr: summaryParts.join(' • '),
      };

      const col = findColumn(nextBoard, tile.categoryId);
      const isStealEvent = action.awardType === 'steal';
      const resolvedEvent: MatchEvent = {
        questionUid: tile.question.uid,
        packId: col?.category.id ?? tile.categoryId,
        packTitle: col?.category.titleAr ?? tile.categoryId,
        points: tile.difficulty,
        awardedPoints: pointsAwarded,
        turnIndex: state.turnNumber,
        outcome: winnerTeam ? 'correct' : 'wrong',
        teamId: winnerTeam ? winnerTeam.id : answeringTeam.id,
        teamName: winnerTeam ? winnerTeam.name : answeringTeam.name,
        ...(isStealEvent ? { missedTeamId: answeringTeam.id } : {}),
        isSteal: isStealEvent,
        viaBuzzer: Boolean(action.viaBuzzer),
        ...(action.playerId ? { playerId: action.playerId } : {}),
        ...(action.playerName ? { playerName: action.playerName } : {}),
        ...(typeof action.buzzerReactionMs === 'number' && Number.isFinite(action.buzzerReactionMs)
          ? { buzzerReactionMs: Math.max(0, Math.round(action.buzzerReactionMs)) }
          : {}),
        scoreSnapshot: buildScoreSnapshot(nextTeams),
      };

      return {
        ...state,
        phase: nextPhase,
        teams: nextTeams,
        board: nextBoard,
        activeTeamIndex: nextActiveTeamIndex,
        activeTurn: null,
        lastOutcome: outcome,
        lastErrorAr: null,
        turnNumber: state.turnNumber + 1,
        tiedTeamIds,
        winnerTeamId,
        playedUidsInMatch,
        matchEvents: [...(state.matchEvents ?? []), resolvedEvent],
        undoStack: [...state.undoStack, undoSnapshot],
      };
    }

    case 'START_TIEBREAKER_QUESTION': {
      if (state.phase !== 'tiebreaker') return state;
      const syntheticTile: BoardTile = {
        id: `tiebreaker:${action.question.uid}`,
        categoryId: 'tiebreaker',
        difficulty: action.question.difficulty,
        slotIndex: 0,
        question: action.question,
        status: 'active',
        isHiddenTreasure: false,
        resolvedByTeamId: null,
        pointsAwarded: 0,
        wasStolen: false,
      };
      const firstTiedId = state.tiedTeamIds[0] ?? state.teams[0].id;
      const turn = createTurnState(syntheticTile, firstTiedId, state.config, true);
      turn.isQuestionRevealed = true;
      turn.timer.isPaused = state.config.timerPreset === 'off';

      return {
        ...state,
        phase: 'question',
        activeTurn: turn,
        lastErrorAr: null,
      };
    }

    case 'RESOLVE_TIEBREAKER': {
      if (state.phase !== 'tiebreaker' && !state.activeTurn?.isTiebreaker) return state;
      const nextTeams = cloneTeams(state.teams);
      const winner = action.winnerTeamId
        ? nextTeams.find((t) => t.id === action.winnerTeamId) ?? null
        : null;
      if (winner) {
        winner.score += 100;
        winner.stats.correctCount += 1;
      }

      const tieEvent: MatchEvent | null = state.activeTurn
        ? {
            questionUid: state.activeTurn.question.uid,
            packId: 'tiebreaker',
            packTitle: 'كسر التعادل',
            points: state.activeTurn.question.difficulty,
            awardedPoints: winner ? 100 : 0,
            turnIndex: state.turnNumber,
            outcome: winner ? 'correct' : 'skipped',
            teamId: winner?.id ?? null,
            teamName: winner?.name ?? null,
            isSteal: false,
            viaBuzzer: Boolean(action.viaBuzzer),
            ...(action.playerId ? { playerId: action.playerId } : {}),
            ...(action.playerName ? { playerName: action.playerName } : {}),
            ...(typeof action.buzzerReactionMs === 'number' &&
            Number.isFinite(action.buzzerReactionMs)
              ? { buzzerReactionMs: Math.max(0, Math.round(action.buzzerReactionMs)) }
              : {}),
            scoreSnapshot: buildScoreSnapshot(nextTeams),
          }
        : null;

      return {
        ...state,
        phase: 'finished',
        teams: nextTeams,
        activeTurn: null,
        winnerTeamId: action.winnerTeamId,
        matchEvents: tieEvent
          ? [...(state.matchEvents ?? []), tieEvent]
          : cloneEvents(state.matchEvents),
        lastOutcome: {
          tileId: state.activeTurn?.tileId ?? 'tiebreaker',
          questionUid: state.activeTurn?.question.uid ?? 0,
          awardType: action.winnerTeamId ? 'active' : 'nobody',
          winnerTeamId: action.winnerTeamId,
          pointsAwarded: action.winnerTeamId ? 100 : 0,
          hatTrickAwarded: false,
          pitVictimTeamId: null,
          pitPenaltyApplied: 0,
          pitAttackerRiskPenalty: 0,
          pitImmunityGrantedToTeamId: null,
          summaryAr: winner
            ? `حسم فريق «${winner.name}» سؤال كسر التعادل!`
            : 'انتهت المباراة بالتعادل.',
        },
        lastErrorAr: null,
      };
    }

    case 'ADJUST_SCORE': {
      const nextTeams = cloneTeams(state.teams);
      const target = nextTeams.find((t) => t.id === action.teamId);
      if (!target || !Number.isFinite(action.delta)) return state;

      target.score = applyFlooredScoreDelta(target.score, action.delta);

      // Recompute winner if already in finished/tiebreaker state
      let winnerTeamId = state.winnerTeamId;
      let tiedTeamIds = state.tiedTeamIds;
      if (state.phase === 'finished' || state.phase === 'tiebreaker') {
        const { leaderIds } = computeLeaders(nextTeams);
        tiedTeamIds = leaderIds.length > 1 ? leaderIds : [];
        winnerTeamId = leaderIds.length === 1 ? leaderIds[0] : null;
      }

      return {
        ...state,
        teams: nextTeams,
        winnerTeamId,
        tiedTeamIds,
        lastErrorAr: null,
      };
    }

    case 'UNDO_LAST_TURN': {
      if (state.undoStack.length === 0) {
        return { ...state, lastErrorAr: 'لا يوجد دور سابق للتراجع عنه.' };
      }
      const nextStack = state.undoStack.slice(0, -1);
      const snap = state.undoStack[state.undoStack.length - 1];

      return {
        ...state,
        phase: 'board',
        teams: cloneTeams(snap.teams),
        board: cloneBoard(snap.board),
        activeTeamIndex: snap.activeTeamIndex,
        turnNumber: snap.turnNumber,
        playedUidsInMatch: [...snap.playedUidsInMatch],
        matchEvents: cloneEvents(snap.matchEvents),
        activeTurn: null,
        lastOutcome: null,
        tiedTeamIds: [],
        winnerTeamId: null,
        lastErrorAr: null,
        undoStack: nextStack,
      };
    }

    default:
      return state;
  }
}
