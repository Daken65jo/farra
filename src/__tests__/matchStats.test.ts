import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  computeMatchStats,
  createMatchState,
  DEFAULT_TEAM_POWER_UPS,
  formatReactionTimeAr,
  gameReducer,
  type MatchEvent,
  type TeamState,
} from '../engine';
import { CategoryPackSchema } from '../schema/pack';

function makeTeam(
  id: string,
  name: string,
  color: TeamState['color'],
  score: number,
  overrides: Partial<TeamState['stats']> = {},
): TeamState {
  return {
    id,
    name,
    color,
    score,
    streak: 0,
    selectedPowerUps: [...DEFAULT_TEAM_POWER_UPS],
    usedPowerUps: [],
    pitImmunity: false,
    stats: {
      correctCount: overrides.correctCount ?? 0,
      stealCount: overrides.stealCount ?? 0,
      wrongCount: overrides.wrongCount ?? 0,
      powerUpsUsed: overrides.powerUpsUsed ?? 0,
      hatTricksEarned: overrides.hatTricksEarned ?? 0,
    },
  };
}

function makeEvent(partial: Partial<MatchEvent> & { turnIndex: number }): MatchEvent {
  return {
    questionUid: 100 + partial.turnIndex,
    packId: 'world-flags',
    packTitle: 'أعلام الدول',
    points: 200,
    awardedPoints: partial.points ?? 200,
    outcome: 'correct',
    teamId: 't1',
    teamName: 'الأزرق',
    isSteal: false,
    viaBuzzer: false,
    scoreSnapshot: { t1: 200, t2: 0 },
    ...partial,
  };
}

describe('Dual-Layer Match MVP & Dynamic Awards Engine (matchStats.ts)', () => {
  it('computes Local mode core summary (champion, accuracy, strongest category) without player awards', () => {
    const teams = [
      makeTeam('t1', 'الأزرق', 'blue', 1400),
      makeTeam('t2', 'الذهبي', 'amber', 600),
    ];
    const events: MatchEvent[] = [
      makeEvent({
        turnIndex: 1,
        packId: 'world-flags',
        packTitle: 'أعلام الدول',
        points: 200,
        teamId: 't1',
        teamName: 'الأزرق',
        scoreSnapshot: { t1: 200, t2: 0 },
      }),
      makeEvent({
        turnIndex: 2,
        packId: 'cars-world',
        packTitle: 'عالم السيارات',
        points: 400,
        teamId: 't2',
        teamName: 'الذهبي',
        scoreSnapshot: { t1: 200, t2: 400 },
      }),
      makeEvent({
        turnIndex: 3,
        packId: 'world-flags',
        packTitle: 'أعلام الدول',
        points: 600,
        teamId: 't1',
        teamName: 'الأزرق',
        scoreSnapshot: { t1: 800, t2: 400 },
      }),
      makeEvent({
        turnIndex: 4,
        packId: 'world-flags',
        packTitle: 'أعلام الدول',
        points: 600,
        teamId: 't1',
        teamName: 'الأزرق',
        isSteal: true,
        missedTeamId: 't2',
        scoreSnapshot: { t1: 1400, t2: 400 },
      }),
      makeEvent({
        turnIndex: 5,
        packId: 'cars-world',
        packTitle: 'عالم السيارات',
        points: 200,
        teamId: 't2',
        teamName: 'الذهبي',
        scoreSnapshot: { t1: 1400, t2: 600 },
      }),
    ];

    const report = computeMatchStats({ teams, matchEvents: events, winnerTeamId: 't1' });

    expect(report.isHostPlayerMode).toBe(false);
    expect(report.core.playerMvp).toBeNull();
    expect(report.core.fastestBuzzer).toBeNull();
    expect(report.core.champion?.teamId).toBe('t1');
    expect(report.core.champion?.score).toBe(1400);
    expect(report.core.champion?.correctCount).toBe(3);
    expect(report.core.topCorrectTeam?.teamId).toBe('t1');
    expect(report.core.topCorrectTeam?.accuracyPct).toBe(100);

    const t1Summary = report.core.teams.find((t) => t.teamId === 't1')!;
    const t2Summary = report.core.teams.find((t) => t.teamId === 't2')!;
    expect(t1Summary.strongestCategory).toEqual({
      packId: 'world-flags',
      packTitle: 'أعلام الدول',
      correctCount: 3,
      points: 1400,
    });
    expect(t2Summary.strongestCategory).toEqual({
      packId: 'cars-world',
      packTitle: 'عالم السيارات',
      correctCount: 2,
      points: 600,
    });

    const awardIds = report.allEarnedDynamicAwards.map((a) => a.id);
    expect(awardIds).toContain('steal_king');
    expect(awardIds).toContain('sniper_600');
    expect(awardIds).toContain('hot_streak');
    expect(awardIds).toContain('category_master');
    expect(awardIds).toContain('sharpshooter');
    // No Host players -> buzzer_victim must NOT be emitted
    expect(awardIds).not.toContain('buzzer_victim');
    // Cap at top 5 displayed
    expect(report.dynamicAwards.length).toBeLessThanOrEqual(5);
  });

  it('resolves Host/Buzzer Match MVP tie-breakers (correct -> points -> fastest avg reaction) + fastest buzzer + buzzer victim', () => {
    const teams = [
      makeTeam('t1', 'الأزرق', 'blue', 1200),
      makeTeam('t2', 'الذهبي', 'amber', 1000),
    ];
    const events: MatchEvent[] = [
      // Player p1 (سارة): 2 correct, 800 pts, avg reaction = (1100 + 900)/2 = 1000ms
      makeEvent({
        turnIndex: 1,
        points: 400,
        teamId: 't1',
        teamName: 'الأزرق',
        viaBuzzer: true,
        playerId: 'p1',
        playerName: 'سارة',
        buzzerReactionMs: 1100,
        scoreSnapshot: { t1: 400, t2: 0 },
      }),
      makeEvent({
        turnIndex: 2,
        points: 400,
        teamId: 't1',
        teamName: 'الأزرق',
        viaBuzzer: true,
        playerId: 'p1',
        playerName: 'سارة',
        buzzerReactionMs: 900,
        scoreSnapshot: { t1: 800, t2: 0 },
      }),
      // Player p2 (أحمد): SAME 2 correct, SAME 800 pts, faster avg reaction = (840 + 760)/2 = 800ms -> wins tie-breaker!
      makeEvent({
        turnIndex: 3,
        points: 200,
        teamId: 't2',
        teamName: 'الذهبي',
        viaBuzzer: true,
        playerId: 'p2',
        playerName: 'أحمد',
        buzzerReactionMs: 840,
        scoreSnapshot: { t1: 800, t2: 200 },
      }),
      makeEvent({
        turnIndex: 4,
        points: 600,
        teamId: 't2',
        teamName: 'الذهبي',
        viaBuzzer: true,
        playerId: 'p2',
        playerName: 'أحمد',
        buzzerReactionMs: 760,
        scoreSnapshot: { t1: 800, t2: 800 },
      }),
      // Player p3 (خالد): 2 wrong buzzes -> earns «ضحية الجرس» (plus one fast wrong buzz at 620ms)
      makeEvent({
        turnIndex: 5,
        points: 200,
        awardedPoints: 0,
        outcome: 'wrong',
        teamId: 't2',
        teamName: 'الذهبي',
        viaBuzzer: true,
        playerId: 'p3',
        playerName: 'خالد',
        buzzerReactionMs: 620,
        scoreSnapshot: { t1: 800, t2: 800 },
      }),
      makeEvent({
        turnIndex: 5,
        points: 200,
        awardedPoints: 0,
        outcome: 'wrong',
        teamId: 't2',
        teamName: 'الذهبي',
        viaBuzzer: true,
        playerId: 'p3',
        playerName: 'خالد',
        buzzerReactionMs: 950,
        scoreSnapshot: { t1: 800, t2: 800 },
      }),
    ];

    const report = computeMatchStats({ teams, matchEvents: events, winnerTeamId: 't1' });

    expect(report.isHostPlayerMode).toBe(true);
    expect(report.core.playerMvp).toEqual({
      playerId: 'p2',
      playerName: 'أحمد',
      teamId: 't2',
      teamName: 'الذهبي',
      teamColor: 'amber',
      correctCount: 2,
      points: 800,
      avgReactionMs: 800,
    });
    expect(report.core.fastestBuzzer).toMatchObject({
      playerId: 'p3',
      playerName: 'خالد',
      reactionMs: 620,
      formattedAr: '0.62 ث',
    });
    expect(formatReactionTimeAr(840)).toBe('0.84 ث');

    const victim = report.allEarnedDynamicAwards.find((a) => a.id === 'buzzer_victim');
    expect(victim).toBeTruthy();
    expect(victim?.holderName).toBe('خالد');
    expect(victim?.metricValue).toBe(2);
  });

  it('detects authentic comeback (ريمونتادا) ONLY when the winning team trailed at midpoint', () => {
    const teams = [
      makeTeam('t1', 'الأزرق', 'blue', 1200),
      makeTeam('t2', 'الذهبي', 'amber', 800),
    ];

    // Comeback: t1 trails 200 vs 800 at midpoint (turn 2 of 4), then wins 1200 vs 800
    const comebackEvents: MatchEvent[] = [
      makeEvent({ turnIndex: 1, points: 400, teamId: 't2', teamName: 'الذهبي', scoreSnapshot: { t1: 0, t2: 400 } }),
      makeEvent({ turnIndex: 2, points: 400, teamId: 't2', teamName: 'الذهبي', scoreSnapshot: { t1: 200, t2: 800 } }),
      makeEvent({ turnIndex: 3, points: 600, teamId: 't1', teamName: 'الأزرق', scoreSnapshot: { t1: 800, t2: 800 } }),
      makeEvent({ turnIndex: 4, points: 400, teamId: 't1', teamName: 'الأزرق', scoreSnapshot: { t1: 1200, t2: 800 } }),
    ];
    const comebackReport = computeMatchStats({ teams, matchEvents: comebackEvents, winnerTeamId: 't1' });
    const comeback = comebackReport.allEarnedDynamicAwards.find((a) => a.id === 'comeback');
    expect(comeback).toBeTruthy();
    expect(comeback?.holderName).toBe('الأزرق');
    expect(comeback?.metricValue).toBe(600);

    // Wire-to-wire lead: t1 leads at midpoint -> comeback MUST NOT trigger
    const wireToWireEvents: MatchEvent[] = [
      makeEvent({ turnIndex: 1, points: 400, teamId: 't1', teamName: 'الأزرق', scoreSnapshot: { t1: 400, t2: 0 } }),
      makeEvent({ turnIndex: 2, points: 400, teamId: 't1', teamName: 'الأزرق', scoreSnapshot: { t1: 800, t2: 200 } }),
      makeEvent({ turnIndex: 3, points: 400, teamId: 't2', teamName: 'الذهبي', scoreSnapshot: { t1: 800, t2: 600 } }),
      makeEvent({ turnIndex: 4, points: 400, teamId: 't1', teamName: 'الأزرق', scoreSnapshot: { t1: 1200, t2: 600 } }),
    ];
    const wireReport = computeMatchStats({ teams, matchEvents: wireToWireEvents, winnerTeamId: 't1' });
    expect(wireReport.allEarnedDynamicAwards.some((a) => a.id === 'comeback')).toBe(false);
  });

  it('strictly gates dynamic awards (zero unearned/filler awards) and handles zero-event edge cases', () => {
    const teams = [
      makeTeam('t1', 'الأزرق', 'blue', 200),
      makeTeam('t2', 'الذهبي', 'amber', 0),
    ];

    // Single 200pt non-steal question: 0 steals, 0 600-pt, streak=1 (<2), cat=1 (<2), attempts=1 (<3), no comeback, no buzzer
    const minimalEvents: MatchEvent[] = [
      makeEvent({
        turnIndex: 1,
        points: 200,
        teamId: 't1',
        teamName: 'الأزرق',
        isSteal: false,
        scoreSnapshot: { t1: 200, t2: 0 },
      }),
    ];
    const minimalReport = computeMatchStats({ teams, matchEvents: minimalEvents, winnerTeamId: 't1' });
    expect(minimalReport.dynamicAwards).toEqual([]);
    expect(minimalReport.core.champion?.teamId).toBe('t1');

    // Zero events edge case (draw at 0-0)
    const zeroTeams = [makeTeam('t1', 'الأزرق', 'blue', 0), makeTeam('t2', 'الذهبي', 'amber', 0)];
    const zeroReport = computeMatchStats({ teams: zeroTeams, matchEvents: [], winnerTeamId: null });
    expect(zeroReport.core.isTie).toBe(true);
    expect(zeroReport.core.champion).toBeNull();
    expect(zeroReport.core.topCorrectTeam).toBeNull();
    expect(zeroReport.dynamicAwards).toEqual([]);
  });

  it('records matchEvents cleanly through gameReducer (active, steal, wrong buzz) and rolls back on UNDO_LAST_TURN', () => {
    const pack = CategoryPackSchema.parse(
      JSON.parse(readFileSync('public/data/packs/world-flags.json', 'utf8')),
    );
    const categories = Array.from({ length: 6 }, (_, i) => ({
      category: { ...pack.category, id: `cat-${i}`, titleAr: `فئة ${i}` },
      questions: [200, 400, 600].flatMap((d) =>
        pack.questions.filter((q) => q.difficulty === d).slice(0, 2),
      ),
    }));

    let state = createMatchState({
      teams: [
        { name: 'الأزرق', color: 'blue', selectedPowerUps: DEFAULT_TEAM_POWER_UPS },
        { name: 'الذهبي', color: 'amber', selectedPowerUps: DEFAULT_TEAM_POWER_UPS },
      ],
      categories,
      config: { hiddenTreasure: false },
    });
    expect(state.matchEvents).toEqual([]);

    // Open tile 0 (200pt) -> wrong buzz by p1 -> judge steal to team 2 via buzzer p2
    state = gameReducer(state, { type: 'SELECT_TILE', tileId: state.board[0].tiles[0].id });
    state = gameReducer(state, { type: 'REVEAL_QUESTION' });
    state = gameReducer(state, {
      type: 'RECORD_WRONG_BUZZ',
      teamId: state.teams[0].id,
      playerId: 'p1',
      playerName: 'عمر',
      buzzerReactionMs: 710,
    });
    expect(state.matchEvents).toHaveLength(1);
    expect(state.matchEvents[0]).toMatchObject({
      outcome: 'wrong',
      viaBuzzer: true,
      playerId: 'p1',
      buzzerReactionMs: 710,
    });

    state = gameReducer(state, {
      type: 'JUDGE_QUESTION',
      awardType: 'steal',
      winnerTeamId: state.teams[1].id,
      viaBuzzer: true,
      playerId: 'p2',
      playerName: 'ليلى',
      buzzerReactionMs: 840,
    });
    expect(state.matchEvents).toHaveLength(2);
    expect(state.matchEvents[1]).toMatchObject({
      outcome: 'correct',
      isSteal: true,
      viaBuzzer: true,
      playerId: 'p2',
      playerName: 'ليلى',
      missedTeamId: state.teams[0].id,
      scoreSnapshot: { [state.teams[0].id]: 0, [state.teams[1].id]: 200 },
    });

    // Undo restores matchEvents cleanly to snapshot before tile judgment
    state = gameReducer(state, { type: 'UNDO_LAST_TURN' });
    expect(state.matchEvents).toHaveLength(1);
    expect(state.teams[1].score).toBe(0);
  });
});
