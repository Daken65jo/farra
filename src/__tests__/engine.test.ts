import { describe, expect, it } from 'vitest';
import {
  BASE_BOARD_TOTAL_POINTS,
  calculateAwardPoints,
  canActivatePowerUp,
  createMatchState,
  evaluateClosestWins,
  gameReducer,
  type GameState,
  type PowerUpId,
  type TeamSetupInput,
} from '../engine';
import type { CategoryMeta, Difficulty, Question } from '../schema/pack';

function makeQuestion(
  uid: number,
  difficulty: Difficulty,
  overrides: Partial<Exclude<Question, { mode: 'charades' }>> = {},
): Question {
  return {
    uid,
    slug: `q-${uid}`,
    difficulty,
    mode: 'direct',
    promptAr: `سؤال تجريبي رقم ${uid}`,
    answerAr: `إجابة ${uid}`,
    acceptedAnswers: [`إجابة ${uid}`],
    choicesAr: [`إجابة ${uid}`, 'خيار ب', 'خيار ج', 'خيار د'],
    hintsAr: ['تلميح أول', 'تلميح ثانٍ'],
    source: 'اختبار فرّة',
    ...overrides,
  };
}

function makeCategories(
  count: number,
  questionMutator?: (catIdx: number, slotIdx: number, q: Question) => Question,
): Array<{ category: CategoryMeta; questions: Question[] }> {
  let uid = 1;
  const diffs: Difficulty[] = [200, 200, 400, 400, 600, 600];

  return Array.from({ length: count * 3 }, (_, catIdx) => {
    const category: CategoryMeta = {
      id: `cat-${catIdx + 1}`,
      groupId: 'islamic',
      groupTitleAr: 'إسلاميات وتراث',
      titleAr: `فئة ${catIdx + 1}`,
      descriptionAr: 'وصف الفئة',
      icon: 'BookOpen',
      accentColor: '#10B981',
    };

    const questions = diffs.map((d, slotIdx) => {
      const base = makeQuestion(uid++, d);
      return questionMutator ? questionMutator(catIdx, slotIdx, base) : base;
    });

    return { category, questions };
  });
}

function makeTeams(
  count: 2 | 3 | 4 = 3,
  powerUps: [PowerUpId, PowerUpId, PowerUpId] = ['double_points', 'the_pit', 'hint_or_time'],
): TeamSetupInput[] {
  const colors = ['blue', 'amber', 'emerald', 'rose'] as const;
  return Array.from({ length: count }, (_, idx) => ({
    id: `t${idx + 1}`,
    name: `فريق ${idx + 1}`,
    color: colors[idx],
    selectedPowerUps: [...powerUps] as [PowerUpId, PowerUpId, PowerUpId],
  }));
}

function createTestMatch(options?: {
  teamCount?: 2 | 3 | 4;
  powerUps?: [PowerUpId, PowerUpId, PowerUpId];
  pitMode?: 'balanced' | 'classic';
  familyMode?: boolean;
  hatTrickBonus?: boolean;
  hiddenTreasure?: boolean;
  questionMutator?: (catIdx: number, slotIdx: number, q: Question) => Question;
}): GameState {
  return createMatchState({
    teams: makeTeams(options?.teamCount ?? 3, options?.powerUps),
    categories: makeCategories(options?.teamCount ?? 3, options?.questionMutator),
    config: {
      timerPreset: 60,
      stealTimerSec: 10,
      pitMode: options?.pitMode ?? 'balanced',
      familyMode: options?.familyMode ?? false,
      hatTrickBonus: options?.hatTrickBonus ?? true,
      hiddenTreasure: options?.hiddenTreasure ?? false,
    },
    rng: () => 0,
  });
}

describe('Farra Game Engine & Balance Rules', () => {
  it('initializes a 6x6 board totaling exactly 14,400 base points', () => {
    const state = createTestMatch({ teamCount: 2, hiddenTreasure: false });
    const allTiles = state.board.flatMap((col) => col.tiles);
    expect(allTiles).toHaveLength(36);
    const total = allTiles.reduce((sum, tile) => sum + tile.difficulty, 0);
    expect(total).toBe(BASE_BOARD_TOTAL_POINTS);
    expect(total).toBe(14400);
  });

  it('Balance Rule #1 (Pre-Reveal Lock): locks double_points and the_pit strictly after question reveal', () => {
    let state = createTestMatch({ teamCount: 2 });
    const tileId = state.board[0].tiles[0].id;
    state = gameReducer(state, { type: 'SELECT_TILE', tileId });

    expect(canActivatePowerUp(state, 'double_points').allowed).toBe(true);
    expect(canActivatePowerUp(state, 'the_pit', 't2').allowed).toBe(true);
    expect(canActivatePowerUp(state, 'hint_or_time').code).toBe('POST_REVEAL_ONLY');

    // Reveal the question -> pre-reveal power-ups MUST be locked
    state = gameReducer(state, { type: 'REVEAL_QUESTION' });

    expect(canActivatePowerUp(state, 'double_points')).toMatchObject({
      allowed: false,
      code: 'PRE_REVEAL_LOCKED',
    });
    expect(canActivatePowerUp(state, 'the_pit', 't2')).toMatchObject({
      allowed: false,
      code: 'PRE_REVEAL_LOCKED',
    });

    // Attempting dispatch directly is rejected without mutating state
    const afterAttempt = gameReducer(state, {
      type: 'ACTIVATE_POWER_UP',
      powerUpId: 'double_points',
    });
    expect(afterAttempt.activeTurn?.activePowerUp).toBeNull();
    expect(afterAttempt.teams[0].usedPowerUps).toHaveLength(0);
    expect(afterAttempt.lastErrorAr).toBeTruthy();
  });

  it('Balance Rule #2 (Mutual Exclusivity): forbids stacking double_points + the_pit or any 2 power-ups in one turn', () => {
    let state = createTestMatch({ teamCount: 2 });
    const tileId = state.board[0].tiles[4].id; // 600 pts
    state = gameReducer(state, { type: 'SELECT_TILE', tileId });
    state = gameReducer(state, { type: 'ACTIVATE_POWER_UP', powerUpId: 'double_points' });
    expect(state.activeTurn?.activePowerUp).toBe('double_points');

    // Cannot stack the_pit in pre-reveal
    expect(canActivatePowerUp(state, 'the_pit', 't2')).toMatchObject({
      allowed: false,
      code: 'MUTUAL_EXCLUSIVITY',
    });

    // Also cannot activate a post-reveal power-up after revealing
    state = gameReducer(state, { type: 'REVEAL_QUESTION' });
    expect(canActivatePowerUp(state, 'hint_or_time')).toMatchObject({
      allowed: false,
      code: 'MUTUAL_EXCLUSIVITY',
    });
  });

  it('Balance Rule #3 (Capped Deduction, Floor 0, & -25% Miss Risk): enforces Balanced 50% and Classic 100% pit rules', () => {
    // Balanced mode (50% deduction on 600 = -300, floored at 0)
    let state = createTestMatch({ teamCount: 2, pitMode: 'balanced' });
    state = gameReducer(state, { type: 'ADJUST_SCORE', teamId: 't2', delta: 500 });
    const tile600 = state.board[0].tiles[4].id; // 600 pts
    state = gameReducer(state, { type: 'SELECT_TILE', tileId: tile600 });
    state = gameReducer(state, {
      type: 'ACTIVATE_POWER_UP',
      powerUpId: 'the_pit',
      targetTeamId: 't2',
    });
    state = gameReducer(state, { type: 'REVEAL_QUESTION' });
    state = gameReducer(state, { type: 'REVEAL_ANSWER' });
    state = gameReducer(state, { type: 'JUDGE_QUESTION', awardType: 'active' });

    expect(state.teams[0].score).toBe(600);
    expect(state.teams[1].score).toBe(200); // 500 - 300 (50% of 600)

    // Classic mode (100% deduction on 600 = -600, floored strictly at 0!)
    let classic = createTestMatch({ teamCount: 2, pitMode: 'classic' });
    classic = gameReducer(classic, { type: 'ADJUST_SCORE', teamId: 't2', delta: 250 });
    classic = gameReducer(classic, { type: 'SELECT_TILE', tileId: classic.board[0].tiles[4].id });
    classic = gameReducer(classic, {
      type: 'ACTIVATE_POWER_UP',
      powerUpId: 'the_pit',
      targetTeamId: 't2',
    });
    classic = gameReducer(classic, { type: 'REVEAL_QUESTION' });
    classic = gameReducer(classic, { type: 'JUDGE_QUESTION', awardType: 'active' });

    expect(classic.teams[1].score).toBe(0); // Math.max(0, 250 - 600)

    // Attacker misses on الحفرة -> -25% risk penalty (400 * 0.25 = -100), floored at 0
    let missState = createTestMatch({ teamCount: 2, pitMode: 'balanced' });
    missState = gameReducer(missState, { type: 'ADJUST_SCORE', teamId: 't1', delta: 300 });
    missState = gameReducer(missState, {
      type: 'SELECT_TILE',
      tileId: missState.board[0].tiles[2].id, // 400 pts
    });
    missState = gameReducer(missState, {
      type: 'ACTIVATE_POWER_UP',
      powerUpId: 'the_pit',
      targetTeamId: 't2',
    });
    missState = gameReducer(missState, { type: 'REVEAL_QUESTION' });
    missState = gameReducer(missState, { type: 'JUDGE_QUESTION', awardType: 'nobody' });

    expect(missState.teams[0].score).toBe(200); // 300 - 100 (-25% risk penalty)
    expect(missState.lastOutcome?.pitAttackerRiskPenalty).toBe(100);
  });

  it('Balance Rule #4 (Anti-Dogpile Shield in 3-4 teams): grants match-long pit immunity after first hit', () => {
    let state = createTestMatch({ teamCount: 3, pitMode: 'balanced' });
    state = gameReducer(state, { type: 'ADJUST_SCORE', teamId: 't3', delta: 1000 });

    // Turn 1: t1 hits t3 with the_pit
    state = gameReducer(state, { type: 'SELECT_TILE', tileId: state.board[0].tiles[2].id }); // 400
    state = gameReducer(state, {
      type: 'ACTIVATE_POWER_UP',
      powerUpId: 'the_pit',
      targetTeamId: 't3',
    });
    state = gameReducer(state, { type: 'REVEAL_QUESTION' });
    state = gameReducer(state, { type: 'JUDGE_QUESTION', awardType: 'active' });

    expect(state.teams[2].pitImmunity).toBe(true);
    expect(state.teams[2].score).toBe(800);

    // Turn 2: t2 tries to dogpile t3 with the_pit -> MUST BE BLOCKED
    expect(state.activeTeamIndex).toBe(1); // t2's turn
    state = gameReducer(state, { type: 'SELECT_TILE', tileId: state.board[0].tiles[3].id });
    expect(canActivatePowerUp(state, 'the_pit', 't3')).toMatchObject({
      allowed: false,
      code: 'ANTI_DOGPILE_SHIELD',
    });
    // t2 CAN still target t1 (not immune)
    expect(canActivatePowerUp(state, 'the_pit', 't1').allowed).toBe(true);
  });

  it('enforces Mandatory Turn Alternation regardless of active win, steal, or nobody', () => {
    let state = createTestMatch({ teamCount: 3 });

    // Turn 1 (t1 picks) -> t3 steals -> next picker MUST be t2 (index 1)
    state = gameReducer(state, { type: 'SELECT_TILE', tileId: state.board[0].tiles[0].id });
    state = gameReducer(state, { type: 'REVEAL_QUESTION' });
    state = gameReducer(state, {
      type: 'JUDGE_QUESTION',
      awardType: 'steal',
      winnerTeamId: 't3',
    });
    expect(state.activeTeamIndex).toBe(1);
    expect(state.teams[2].score).toBe(200);

    // Turn 2 (t2 picks) -> t2 wins -> next picker MUST be t3 (index 2)
    state = gameReducer(state, { type: 'SELECT_TILE', tileId: state.board[0].tiles[1].id });
    state = gameReducer(state, { type: 'REVEAL_QUESTION' });
    state = gameReducer(state, { type: 'JUDGE_QUESTION', awardType: 'active' });
    expect(state.activeTeamIndex).toBe(2);

    // Turn 3 (t3 picks) -> nobody wins -> wraps around to t1 (index 0)
    state = gameReducer(state, { type: 'SELECT_TILE', tileId: state.board[1].tiles[0].id });
    state = gameReducer(state, { type: 'REVEAL_QUESTION' });
    state = gameReducer(state, { type: 'JUDGE_QUESTION', awardType: 'nobody' });
    expect(state.activeTeamIndex).toBe(0);
  });

  it('Undo re-opens last closed tile and restores prior scores, power-up state, and pit immunity', () => {
    let state = createTestMatch({ teamCount: 3, pitMode: 'balanced' });
    state = gameReducer(state, { type: 'ADJUST_SCORE', teamId: 't2', delta: 600 });

    const tileId = state.board[0].tiles[4].id; // 600
    state = gameReducer(state, { type: 'SELECT_TILE', tileId });
    state = gameReducer(state, {
      type: 'ACTIVATE_POWER_UP',
      powerUpId: 'the_pit',
      targetTeamId: 't2',
    });
    state = gameReducer(state, { type: 'REVEAL_QUESTION' });
    state = gameReducer(state, { type: 'JUDGE_QUESTION', awardType: 'active' });

    expect(state.board[0].tiles[4].status).toBe('answered');
    expect(state.teams[0].score).toBe(600);
    expect(state.teams[0].usedPowerUps).toContain('the_pit');
    expect(state.teams[1].score).toBe(300);
    expect(state.teams[1].pitImmunity).toBe(true);
    expect(state.activeTeamIndex).toBe(1);

    // Execute Undo
    state = gameReducer(state, { type: 'UNDO_LAST_TURN' });

    expect(state.phase).toBe('board');
    expect(state.board[0].tiles[4].status).toBe('available');
    expect(state.teams[0].score).toBe(0);
    expect(state.teams[0].usedPowerUps).not.toContain('the_pit');
    expect(state.teams[1].score).toBe(600);
    expect(state.teams[1].pitImmunity).toBe(false);
    expect(state.activeTeamIndex).toBe(0);
  });

  it('handles 2-stage smart timer, +15s, Steal timer, and Phone-a-Friend 60s side timer', () => {
    let state = createTestMatch({
      teamCount: 2,
      powerUps: ['phone_friend', 'two_shots', 'the_trap'],
    });
    state = gameReducer(state, { type: 'SELECT_TILE', tileId: state.board[0].tiles[0].id });
    state = gameReducer(state, { type: 'REVEAL_QUESTION' });
    expect(state.activeTurn?.timer.stage).toBe('primary');
    expect(state.activeTurn?.timer.remainingSec).toBe(60);

    // Tick 5 seconds
    for (let i = 0; i < 5; i++) {
      state = gameReducer(state, { type: 'TICK_TIMER' });
    }
    expect(state.activeTurn?.timer.remainingSec).toBe(55);

    // Activate Phone a Friend -> pauses primary at 55s, runs 60s phone side timer
    state = gameReducer(state, { type: 'ACTIVATE_POWER_UP', powerUpId: 'phone_friend' });
    expect(state.activeTurn?.timer.stage).toBe('phone');
    expect(state.activeTurn?.timer.remainingSec).toBe(60);
    expect(state.activeTurn?.timer.pausedPrimaryRemainingSec).toBe(55);

    // End phone timer -> resumes primary at 55s
    state = gameReducer(state, { type: 'END_PHONE_TIMER' });
    expect(state.activeTurn?.timer.stage).toBe('primary');
    expect(state.activeTurn?.timer.remainingSec).toBe(55);

    // +15s button
    state = gameReducer(state, { type: 'ADD_TIMER_SECONDS', seconds: 15 });
    expect(state.activeTurn?.timer.remainingSec).toBe(70);

    // 1-click Steal timer transition
    state = gameReducer(state, { type: 'START_STEAL_TIMER' });
    expect(state.activeTurn?.timer.stage).toBe('steal');
    expect(state.activeTurn?.timer.remainingSec).toBe(10);
  });

  it('scales Visual / Hint Ladder points 100% -> 67% -> 33%, free hint preserves points, and 4-choice applies -50% unless Family Mode', () => {
    let state = createTestMatch({ teamCount: 2, familyMode: false });
    state = gameReducer(state, { type: 'SELECT_TILE', tileId: state.board[0].tiles[4].id }); // 600
    state = gameReducer(state, { type: 'REVEAL_QUESTION' });

    const tile = state.board[0].tiles[4];
    expect(
      calculateAwardPoints({ tile, turn: state.activeTurn!, config: state.config, isSteal: false }),
    ).toBe(600);

    // Free hint via hint_or_time keeps 100%
    state = gameReducer(state, {
      type: 'ACTIVATE_POWER_UP',
      powerUpId: 'hint_or_time',
      hintOrTimeChoice: 'free_hint',
    });
    expect(state.activeTurn?.hintsRevealed).toBe(1);
    expect(
      calculateAwardPoints({ tile, turn: state.activeTurn!, config: state.config, isSteal: false }),
    ).toBe(600);

    // 2nd hint (paid -> 1 paid hint = 67% of 600 = 402)
    state = gameReducer(state, { type: 'REVEAL_HINT' });
    expect(
      calculateAwardPoints({ tile, turn: state.activeTurn!, config: state.config, isSteal: false }),
    ).toBe(402);

    // Optional 4-choice unlocks -> -50% in standard mode (402 * 0.5 = 201)
    state = gameReducer(state, { type: 'UNLOCK_CHOICES' });
    expect(
      calculateAwardPoints({ tile, turn: state.activeTurn!, config: state.config, isSteal: false }),
    ).toBe(201);

    // Family Mode preserves full value on 4-choice
    expect(
      calculateAwardPoints({
        tile,
        turn: state.activeTurn!,
        config: { ...state.config, familyMode: true },
        isSteal: false,
      }),
    ).toBe(402);
  });

  it('evaluates Closest Wins numeric guesses accurately', () => {
    const res = evaluateClosestWins({ t1: 115, t2: 122, t3: 98 }, 120);
    expect(res.closestTeamIds).toEqual(['t2']);
    expect(res.rankings[0]).toEqual({ teamId: 't2', guess: 122, distance: 2 });
  });

  it('awards Hat-trick +100 bonus on 3 consecutive correct answers', () => {
    let state = createTestMatch({ teamCount: 2, hatTrickBonus: true });
    // Give t1 three wins in a row (turn 1 active, turn 2 steal, turn 3 active)
    for (let i = 0; i < 3; i++) {
      const tileId = state.board[0].tiles[i].id; // 200, 200, 400
      state = gameReducer(state, { type: 'SELECT_TILE', tileId });
      state = gameReducer(state, { type: 'REVEAL_QUESTION' });
      if (state.activeTeamIndex === 0) {
        state = gameReducer(state, { type: 'JUDGE_QUESTION', awardType: 'active' });
      } else {
        state = gameReducer(state, {
          type: 'JUDGE_QUESTION',
          awardType: 'steal',
          winnerTeamId: 't1',
        });
      }
    }
    // 200 + 200 + 400 + 100 hat-trick = 900
    expect(state.teams[0].score).toBe(900);
    expect(state.teams[0].stats.hatTricksEarned).toBe(1);
  });

  it('transitions to tiebreaker phase when all 36 tiles finish in a draw', () => {
    let state = createTestMatch({ teamCount: 2, hatTrickBonus: false });
    const allTileIds = state.board.flatMap((c) => c.tiles.map((t) => t.id));
    for (const tileId of allTileIds) {
      state = gameReducer(state, { type: 'SELECT_TILE', tileId });
      state = gameReducer(state, { type: 'REVEAL_QUESTION' });
      state = gameReducer(state, { type: 'JUDGE_QUESTION', awardType: 'nobody' });
    }
    expect(state.phase).toBe('tiebreaker');
    expect(state.tiedTeamIds).toEqual(['t1', 't2']);
  });
});

describe('Board scaling and rapid steals', () => {
  for (const n of [2, 3, 4] as const) {
    it(`requires ${3 * n} distinct categories for ${n} teams`, () => {
      const teams = makeTeams(n);
      const categories = makeCategories(n);
      const game = createMatchState({ teams, categories });
      expect(game.board.flatMap((c) => c.tiles)).toHaveLength(n * 18);
      expect(game.config.stealTimerSec).toBe(10);
      expect(() => createMatchState({ teams, categories: categories.slice(1) })).toThrow();
      expect(() =>
        createMatchState({ teams, categories: [categories[1], ...categories.slice(1)] }),
      ).toThrow();
    });
    for (let start = 0; start < n; start++) {
      it(`visits each opponent once from seat ${start + 1} of ${n} and keeps the original rotation`, () => {
        const sec = start % 2 ? 15 : 10;
        let game = createMatchState({
          teams: makeTeams(n),
          categories: makeCategories(n),
          startingTeamIndex: start,
          config: { stealTimerSec: sec },
        });
        const pass = { type: 'START_STEAL_TIMER' } as const;
        game = gameReducer(game, { type: 'SELECT_TILE', tileId: game.board[0].tiles[0].id });
        expect(gameReducer(game, pass)).toBe(game);
        game = gameReducer(game, { type: 'REVEAL_QUESTION' });
        for (let j = 1; j < n; j++) {
          game = gameReducer(game, pass);
          expect(game.activeTurn?.rapidTeamId).toBe(game.teams[(start + j) % n].id);
          expect(game.activeTurn?.timer).toMatchObject({
            stage: 'steal',
            remainingSec: sec,
            isPaused: false,
          });
          for (let s = 0; s < sec; s++) game = gameReducer(game, { type: 'TICK_TIMER' });
          expect(game.activeTurn?.timer.stage).toBe('ended');
        }
        expect(gameReducer(game, pass)).toBe(game);
        game = gameReducer(game, { type: 'REVEAL_ANSWER' });
        expect(gameReducer(game, pass)).toBe(game);
        const winner = (start + n - 1) % n;
        game = gameReducer(game, {
          type: 'JUDGE_QUESTION',
          awardType: 'steal',
          winnerTeamId: game.teams[winner].id,
        });
        expect(game.teams[winner].stats.stealCount).toBe(1);
        expect(game.activeTeamIndex).toBe((start + 1) % n);
        expect(gameReducer(game, { type: 'UNDO_LAST_TURN' }).activeTeamIndex).toBe(start);
      });
    }
  }
});
