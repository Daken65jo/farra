import type { GameState, MatchEvent, TeamColorId, TeamState } from './types';

export interface StrongestCategoryStat {
  packId: string;
  packTitle: string;
  correctCount: number;
  points: number;
}

export interface TeamCoreSummary {
  teamId: string;
  teamName: string;
  teamColor: TeamColorId;
  score: number;
  correctCount: number;
  wrongCount: number;
  attempts: number;
  accuracyPct: number;
  stealCount: number;
  maxStreak: number;
  strongestCategory: StrongestCategoryStat | null;
}

export interface PlayerMvpAward {
  playerId: string;
  playerName: string;
  teamId: string;
  teamName: string;
  teamColor: TeamColorId;
  correctCount: number;
  points: number;
  avgReactionMs: number | null;
}

export interface FastestBuzzerAward {
  playerId: string;
  playerName: string;
  teamId: string;
  teamName: string;
  teamColor: TeamColorId;
  reactionMs: number;
  formattedAr: string;
}

export type DynamicAwardId =
  | 'steal_king'
  | 'sniper_600'
  | 'hot_streak'
  | 'buzzer_victim'
  | 'comeback'
  | 'category_master'
  | 'sharpshooter';

export interface DynamicAward {
  id: DynamicAwardId;
  titleAr: string;
  holderName: string;
  holderType: 'team' | 'player';
  teamId: string | null;
  teamName: string | null;
  teamColor: TeamColorId | null;
  detailAr: string;
  metricValue: number;
  impactScore: number;
}

export interface MatchStatsReport {
  isHostPlayerMode: boolean;
  totalQuestionsResolved: number;
  totalSteals: number;
  longestStreak: number;
  core: {
    champion: TeamCoreSummary | null;
    isTie: boolean;
    topCorrectTeam: TeamCoreSummary | null;
    teams: TeamCoreSummary[];
    playerMvp: PlayerMvpAward | null;
    fastestBuzzer: FastestBuzzerAward | null;
  };
  dynamicAwards: DynamicAward[];
  allEarnedDynamicAwards: DynamicAward[];
}

export interface ComputeMatchStatsInput {
  teams: readonly Pick<TeamState, 'id' | 'name' | 'color' | 'score' | 'streak' | 'stats'>[];
  matchEvents?: readonly MatchEvent[];
  winnerTeamId?: string | null;
}

export function formatReactionTimeAr(reactionMs: number): string {
  const safeMs = Math.max(1, Math.round(reactionMs));
  return `${(safeMs / 1000).toFixed(2)} ث`;
}

function pluralAr(count: number, singular: string, dual: string, plural3to10: string, plural11Plus = singular): string {
  if (count === 1) return singular;
  if (count === 2) return dual;
  if (count >= 3 && count <= 10) return `${count} ${plural3to10}`;
  return `${count} ${plural11Plus}`;
}

interface TeamAccumulator {
  teamId: string;
  teamName: string;
  teamColor: TeamColorId;
  score: number;
  correctCount: number;
  wrongCount: number;
  stealCount: number;
  stealPoints: number;
  hard600Count: number;
  currentStreak: number;
  maxStreak: number;
  categories: Map<
    string,
    {
      packId: string;
      packTitle: string;
      correctCount: number;
      wrongCount: number;
      points: number;
    }
  >;
}

interface PlayerAccumulator {
  playerId: string;
  playerName: string;
  teamId: string;
  teamName: string;
  teamColor: TeamColorId;
  correctCount: number;
  points: number;
  stealCount: number;
  stealPoints: number;
  hard600Count: number;
  wrongBuzzCount: number;
  reactionSamples: number[];
  fastestReactionMs: number | null;
}

function getOrCreateCategory(
  acc: TeamAccumulator,
  packId: string,
  packTitle: string,
) {
  let entry = acc.categories.get(packId);
  if (!entry) {
    entry = { packId, packTitle, correctCount: 0, wrongCount: 0, points: 0 };
    acc.categories.set(packId, entry);
  }
  return entry;
}

/**
 * Pure Dual-Layer Post-Match MVP & Dynamic Gameplay Awards calculator.
 * Computes Section A (Fixed Core MVP) and Section B (Earned Dynamic Awards, never random/empty)
 * strictly from real recorded `matchEvents`, teams, and final scores.
 */
export function computeMatchStats(
  input: ComputeMatchStatsInput | GameState,
): MatchStatsReport {
  const teams = input.teams;
  const events = input.matchEvents ?? [];

  const teamMap = new Map<string, TeamAccumulator>();
  for (const t of teams) {
    teamMap.set(t.id, {
      teamId: t.id,
      teamName: t.name,
      teamColor: t.color,
      score: t.score,
      correctCount: 0,
      wrongCount: 0,
      stealCount: 0,
      stealPoints: 0,
      hard600Count: 0,
      currentStreak: 0,
      maxStreak: 0,
      categories: new Map(),
    });
  }

  const playerMap = new Map<string, PlayerAccumulator>();
  const resolvedQuestionKeys = new Set<string>();
  const snapshotEvents: MatchEvent[] = [];

  for (const ev of events) {
    const isMidTurnWrongBuzz = ev.viaBuzzer && ev.outcome === 'wrong' && Boolean(ev.playerId);

    if (!isMidTurnWrongBuzz) {
      resolvedQuestionKeys.add(`${ev.turnIndex}:${ev.questionUid}`);
      if (ev.scoreSnapshot && Object.keys(ev.scoreSnapshot).length > 0) {
        snapshotEvents.push(ev);
      }
    }

    const earnedPoints = ev.awardedPoints ?? ev.points;
    const teamAcc = ev.teamId ? teamMap.get(ev.teamId) : undefined;

    if (ev.outcome === 'correct' && teamAcc) {
      teamAcc.correctCount += 1;
      teamAcc.currentStreak += 1;
      if (teamAcc.currentStreak > teamAcc.maxStreak) {
        teamAcc.maxStreak = teamAcc.currentStreak;
      }
      if (ev.isSteal) {
        teamAcc.stealCount += 1;
        teamAcc.stealPoints += earnedPoints;
      }
      if (ev.points === 600) {
        teamAcc.hard600Count += 1;
      }
      if (ev.packId && ev.packId !== 'tiebreaker') {
        const cat = getOrCreateCategory(teamAcc, ev.packId, ev.packTitle);
        cat.correctCount += 1;
        cat.points += earnedPoints;
      }
      // If another team missed their turn and allowed this steal, break their streak and count their miss
      if (ev.isSteal && ev.missedTeamId && ev.missedTeamId !== ev.teamId) {
        const missedAcc = teamMap.get(ev.missedTeamId);
        if (missedAcc) {
          missedAcc.wrongCount += 1;
          missedAcc.currentStreak = 0;
          if (ev.packId && ev.packId !== 'tiebreaker') {
            const cat = getOrCreateCategory(missedAcc, ev.packId, ev.packTitle);
            cat.wrongCount += 1;
          }
        }
      }
    } else if (ev.outcome === 'wrong' && teamAcc && !isMidTurnWrongBuzz) {
      teamAcc.wrongCount += 1;
      teamAcc.currentStreak = 0;
      if (ev.packId && ev.packId !== 'tiebreaker') {
        const cat = getOrCreateCategory(teamAcc, ev.packId, ev.packTitle);
        cat.wrongCount += 1;
      }
    }

    // Individual Host / Buzzer player telemetry
    if (ev.playerId && ev.playerName) {
      let playerAcc = playerMap.get(ev.playerId);
      if (!playerAcc) {
        const fallbackTeam = teamAcc ?? [...teamMap.values()][0];
        playerAcc = {
          playerId: ev.playerId,
          playerName: ev.playerName,
          teamId: teamAcc?.teamId ?? ev.teamId ?? fallbackTeam?.teamId ?? '',
          teamName: teamAcc?.teamName ?? ev.teamName ?? fallbackTeam?.teamName ?? '',
          teamColor: teamAcc?.teamColor ?? fallbackTeam?.teamColor ?? 'blue',
          correctCount: 0,
          points: 0,
          stealCount: 0,
          stealPoints: 0,
          hard600Count: 0,
          wrongBuzzCount: 0,
          reactionSamples: [],
          fastestReactionMs: null,
        };
        playerMap.set(ev.playerId, playerAcc);
      }

      if (
        typeof ev.buzzerReactionMs === 'number' &&
        Number.isFinite(ev.buzzerReactionMs) &&
        ev.buzzerReactionMs > 0
      ) {
        const ms = Math.round(ev.buzzerReactionMs);
        playerAcc.reactionSamples.push(ms);
        if (playerAcc.fastestReactionMs === null || ms < playerAcc.fastestReactionMs) {
          playerAcc.fastestReactionMs = ms;
        }
      }

      if (ev.outcome === 'correct') {
        playerAcc.correctCount += 1;
        playerAcc.points += earnedPoints;
        if (ev.isSteal) {
          playerAcc.stealCount += 1;
          playerAcc.stealPoints += earnedPoints;
        }
        if (ev.points === 600) {
          playerAcc.hard600Count += 1;
        }
      } else if (ev.outcome === 'wrong' && ev.viaBuzzer) {
        playerAcc.wrongBuzzCount += 1;
      }
    }
  }

  // Fallback for legacy saved sessions resumed without matchEvents
  if (events.length === 0) {
    for (const t of teams) {
      const acc = teamMap.get(t.id);
      if (!acc) continue;
      acc.correctCount = t.stats.correctCount;
      acc.wrongCount = t.stats.wrongCount;
      acc.stealCount = t.stats.stealCount;
      acc.maxStreak = t.streak;
    }
  }

  // Build Section A team summaries sorted by score desc
  const teamSummaries: TeamCoreSummary[] = [...teamMap.values()]
    .map((acc) => {
      const attempts = acc.correctCount + acc.wrongCount;
      const accuracyPct = attempts > 0 ? Math.round((acc.correctCount / attempts) * 100) : 0;

      const bestCat = [...acc.categories.values()]
        .filter((c) => c.correctCount > 0)
        .sort((a, b) => b.points - a.points || b.correctCount - a.correctCount)[0];

      return {
        teamId: acc.teamId,
        teamName: acc.teamName,
        teamColor: acc.teamColor,
        score: acc.score,
        correctCount: acc.correctCount,
        wrongCount: acc.wrongCount,
        attempts,
        accuracyPct,
        stealCount: acc.stealCount,
        maxStreak: acc.maxStreak,
        strongestCategory: bestCat
          ? {
              packId: bestCat.packId,
              packTitle: bestCat.packTitle,
              correctCount: bestCat.correctCount,
              points: bestCat.points,
            }
          : null,
      };
    })
    .sort((a, b) => b.score - a.score || b.correctCount - a.correctCount);

  const maxScore = teamSummaries.length > 0 ? teamSummaries[0].score : 0;
  const topScoreTeams = teamSummaries.filter((t) => t.score === maxScore);
  const explicitWinner = input.winnerTeamId
    ? teamSummaries.find((t) => t.teamId === input.winnerTeamId) ?? null
    : null;
  const isTie = !explicitWinner && topScoreTeams.length > 1;
  const champion = explicitWinner ?? (!isTie ? (teamSummaries[0] ?? null) : null);

  const topCorrectTeam =
    [...teamSummaries]
      .filter((t) => t.correctCount > 0)
      .sort(
        (a, b) =>
          b.correctCount - a.correctCount ||
          b.accuracyPct - a.accuracyPct ||
          b.score - a.score,
      )[0] ?? null;

  // Host / Buzzer Individual Core Awards
  const players = [...playerMap.values()];
  const isHostPlayerMode = players.length > 0;

  let playerMvp: PlayerMvpAward | null = null;
  const eligibleMvpPlayers = players.filter((p) => p.correctCount > 0);
  if (eligibleMvpPlayers.length > 0) {
    const avgMs = (p: PlayerAccumulator) =>
      p.reactionSamples.length > 0
        ? Math.round(
            p.reactionSamples.reduce((sum, v) => sum + v, 0) / p.reactionSamples.length,
          )
        : null;

    eligibleMvpPlayers.sort((a, b) => {
      if (b.correctCount !== a.correctCount) return b.correctCount - a.correctCount;
      if (b.points !== a.points) return b.points - a.points;
      const avgA = avgMs(a);
      const avgB = avgMs(b);
      if (avgA !== null && avgB !== null) return avgA - avgB;
      if (avgA !== null) return -1;
      if (avgB !== null) return 1;
      return 0;
    });

    const mvp = eligibleMvpPlayers[0];
    playerMvp = {
      playerId: mvp.playerId,
      playerName: mvp.playerName,
      teamId: mvp.teamId,
      teamName: mvp.teamName,
      teamColor: mvp.teamColor,
      correctCount: mvp.correctCount,
      points: mvp.points,
      avgReactionMs: avgMs(mvp),
    };
  }

  let fastestBuzzer: FastestBuzzerAward | null = null;
  const eligibleBuzzers = players.filter((p) => p.fastestReactionMs !== null);
  if (eligibleBuzzers.length > 0) {
    eligibleBuzzers.sort(
      (a, b) =>
        (a.fastestReactionMs ?? Infinity) - (b.fastestReactionMs ?? Infinity) ||
        b.correctCount - a.correctCount,
    );
    const fastest = eligibleBuzzers[0];
    const reactionMs = fastest.fastestReactionMs!;
    fastestBuzzer = {
      playerId: fastest.playerId,
      playerName: fastest.playerName,
      teamId: fastest.teamId,
      teamName: fastest.teamName,
      teamColor: fastest.teamColor,
      reactionMs,
      formattedAr: formatReactionTimeAr(reactionMs),
    };
  }

  // === SECTION B: Smart Gameplay-Driven Dynamic Awards ===
  const earned: DynamicAward[] = [];

  // 1. العودة المستحيلة (ريمونتادا) — Winning team trailed at midpoint and came back to win
  if (champion && snapshotEvents.length >= 2) {
    const midIdx = Math.floor((snapshotEvents.length - 1) / 2);
    const midSnap = snapshotEvents[midIdx].scoreSnapshot;
    const champMidScore = midSnap[champion.teamId] ?? 0;
    let maxOtherMidScore = -Infinity;
    for (const [tid, score] of Object.entries(midSnap)) {
      if (tid !== champion.teamId && score > maxOtherMidScore) {
        maxOtherMidScore = score;
      }
    }
    if (maxOtherMidScore > champMidScore) {
      const deficit = maxOtherMidScore - champMidScore;
      earned.push({
        id: 'comeback',
        titleAr: 'العودة المستحيلة (ريمونتادا)',
        holderName: champion.teamName,
        holderType: 'team',
        teamId: champion.teamId,
        teamName: champion.teamName,
        teamColor: champion.teamColor,
        detailAr: `تأخر بفارق ${deficit} نقطة في منتصف الجولة ثم قلب النتيجة وفاز`,
        metricValue: deficit,
        impactScore: 100 + Math.min(50, Math.round(deficit / 40)),
      });
    }
  }

  // 2. ملك السرقات — Most successful «ختم السرعة» steals (>= 1)
  const topPlayerStealer = players
    .filter((p) => p.stealCount >= 1)
    .sort((a, b) => b.stealCount - a.stealCount || b.stealPoints - a.stealPoints)[0];
  const topTeamStealer = [...teamMap.values()]
    .filter((t) => t.stealCount >= 1)
    .sort((a, b) => b.stealCount - a.stealCount || b.stealPoints - a.stealPoints || b.score - a.score)[0];

  if (topPlayerStealer) {
    earned.push({
      id: 'steal_king',
      titleAr: 'ملك السرقات',
      holderName: topPlayerStealer.playerName,
      holderType: 'player',
      teamId: topPlayerStealer.teamId,
      teamName: topPlayerStealer.teamName,
      teamColor: topPlayerStealer.teamColor,
      detailAr: `${pluralAr(topPlayerStealer.stealCount, 'سرقة ناجحة', 'سرقتان ناجحتان', 'سرقات ناجحة', 'سرقة ناجحة')} بختم السرعة`,
      metricValue: topPlayerStealer.stealCount,
      impactScore: 86 + topPlayerStealer.stealCount * 8,
    });
  } else if (topTeamStealer) {
    earned.push({
      id: 'steal_king',
      titleAr: 'ملك السرقات',
      holderName: topTeamStealer.teamName,
      holderType: 'team',
      teamId: topTeamStealer.teamId,
      teamName: topTeamStealer.teamName,
      teamColor: topTeamStealer.teamColor,
      detailAr: `${pluralAr(topTeamStealer.stealCount, 'سرقة ناجحة', 'سرقتان ناجحتان', 'سرقات ناجحة', 'سرقة ناجحة')} بختم السرعة`,
      metricValue: topTeamStealer.stealCount,
      impactScore: 86 + topTeamStealer.stealCount * 8,
    });
  }

  // 3. قنّاص الـ 600 — Most 600-point hard questions answered correctly (>= 1)
  const topPlayer600 = players
    .filter((p) => p.hard600Count >= 1)
    .sort((a, b) => b.hard600Count - a.hard600Count || b.points - a.points)[0];
  const topTeam600 = [...teamMap.values()]
    .filter((t) => t.hard600Count >= 1)
    .sort((a, b) => b.hard600Count - a.hard600Count || b.score - a.score)[0];

  if (topPlayer600) {
    earned.push({
      id: 'sniper_600',
      titleAr: 'قنّاص الـ 600',
      holderName: topPlayer600.playerName,
      holderType: 'player',
      teamId: topPlayer600.teamId,
      teamName: topPlayer600.teamName,
      teamColor: topPlayer600.teamColor,
      detailAr: `حسم ${pluralAr(topPlayer600.hard600Count, 'سؤالًا صعبًا', 'سؤالين صعبين', 'أسئلة صعبة', 'سؤالًا صعبًا')} بقيمة 600 نقطة`,
      metricValue: topPlayer600.hard600Count,
      impactScore: 84 + topPlayer600.hard600Count * 7,
    });
  } else if (topTeam600) {
    earned.push({
      id: 'sniper_600',
      titleAr: 'قنّاص الـ 600',
      holderName: topTeam600.teamName,
      holderType: 'team',
      teamId: topTeam600.teamId,
      teamName: topTeam600.teamName,
      teamColor: topTeam600.teamColor,
      detailAr: `حسم ${pluralAr(topTeam600.hard600Count, 'سؤالًا صعبًا', 'سؤالين صعبين', 'أسئلة صعبة', 'سؤالًا صعبًا')} بقيمة 600 نقطة`,
      metricValue: topTeam600.hard600Count,
      impactScore: 84 + topTeam600.hard600Count * 7,
    });
  }

  // 4. السلسلة النارية — Longest consecutive correct answers streak (>= 2)
  const topStreakTeam = [...teamSummaries]
    .filter((t) => t.maxStreak >= 2)
    .sort((a, b) => b.maxStreak - a.maxStreak || b.score - a.score)[0];
  if (topStreakTeam) {
    earned.push({
      id: 'hot_streak',
      titleAr: 'السلسلة النارية',
      holderName: topStreakTeam.teamName,
      holderType: 'team',
      teamId: topStreakTeam.teamId,
      teamName: topStreakTeam.teamName,
      teamColor: topStreakTeam.teamColor,
      detailAr: `${pluralAr(topStreakTeam.maxStreak, 'إجابة صحيحة متتالية', 'إجابتان صحيحتان متتاليتان', 'إجابات صحيحة متتالية', 'إجابة صحيحة متتالية')}`,
      metricValue: topStreakTeam.maxStreak,
      impactScore: 80 + topStreakTeam.maxStreak * 7,
    });
  }

  // 5. سيد الفئة — Team with >= 2 correct answers and highest accuracy in a specific category
  interface CategoryMasterCandidate {
    team: TeamAccumulator;
    packTitle: string;
    correctCount: number;
    accuracyPct: number;
    points: number;
  }
  const catCandidates: CategoryMasterCandidate[] = [];
  for (const acc of teamMap.values()) {
    for (const cat of acc.categories.values()) {
      if (cat.correctCount < 2) continue;
      const total = cat.correctCount + cat.wrongCount;
      const accuracyPct = total > 0 ? Math.round((cat.correctCount / total) * 100) : 100;
      catCandidates.push({
        team: acc,
        packTitle: cat.packTitle,
        correctCount: cat.correctCount,
        accuracyPct,
        points: cat.points,
      });
    }
  }
  catCandidates.sort(
    (a, b) =>
      b.accuracyPct - a.accuracyPct ||
      b.correctCount - a.correctCount ||
      b.points - a.points,
  );
  if (catCandidates.length > 0) {
    const best = catCandidates[0];
    earned.push({
      id: 'category_master',
      titleAr: 'سيد الفئة',
      holderName: best.team.teamName,
      holderType: 'team',
      teamId: best.team.teamId,
      teamName: best.team.teamName,
      teamColor: best.team.teamColor,
      detailAr: `تألّق في فئة «${best.packTitle}» (${pluralAr(best.correctCount, 'إجابة', 'إجابتان', 'إجابات', 'إجابة')} · ${best.accuracyPct}%)`,
      metricValue: best.correctCount,
      impactScore: 76 + best.correctCount * 5 + (best.accuracyPct === 100 ? 6 : 0),
    });
  }

  // 6. دقّة عالية — Team with >= 3 answered questions and >= 80% accuracy
  const topSharpTeam = [...teamSummaries]
    .filter((t) => t.attempts >= 3 && t.accuracyPct >= 80)
    .sort(
      (a, b) =>
        b.accuracyPct - a.accuracyPct ||
        b.correctCount - a.correctCount ||
        b.score - a.score,
    )[0];
  if (topSharpTeam) {
    earned.push({
      id: 'sharpshooter',
      titleAr: 'دقّة عالية',
      holderName: topSharpTeam.teamName,
      holderType: 'team',
      teamId: topSharpTeam.teamId,
      teamName: topSharpTeam.teamName,
      teamColor: topSharpTeam.teamColor,
      detailAr: `نسبة صواب ${topSharpTeam.accuracyPct}% (${topSharpTeam.correctCount} من ${topSharpTeam.attempts})`,
      metricValue: topSharpTeam.accuracyPct,
      impactScore: 72 + Math.round((topSharpTeam.accuracyPct - 80) * 0.8),
    });
  }

  // 7. ضحية الجرس — Host mode player with >= 2 wrong buzzer presses (light playful badge)
  const topVictim = players
    .filter((p) => p.wrongBuzzCount >= 2)
    .sort((a, b) => b.wrongBuzzCount - a.wrongBuzzCount)[0];
  if (topVictim) {
    earned.push({
      id: 'buzzer_victim',
      titleAr: 'ضحية الجرس',
      holderName: topVictim.playerName,
      holderType: 'player',
      teamId: topVictim.teamId,
      teamName: topVictim.teamName,
      teamColor: topVictim.teamColor,
      detailAr: `${pluralAr(topVictim.wrongBuzzCount, 'ضغطة جرس متسرّعة', 'ضغطتا جرس متسرّعتان', 'ضغطات جرس متسرّعة', 'ضغطة جرس متسرّعة')} بروح رياضية`,
      metricValue: topVictim.wrongBuzzCount,
      impactScore: 68 + topVictim.wrongBuzzCount * 5,
    });
  }

  earned.sort((a, b) => b.impactScore - a.impactScore);

  const totalSteals = teamSummaries.reduce((sum, t) => sum + t.stealCount, 0);
  const longestStreak = Math.max(0, ...teamSummaries.map((t) => t.maxStreak));
  const totalQuestionsResolved =
    resolvedQuestionKeys.size > 0
      ? resolvedQuestionKeys.size
      : teamSummaries.reduce((sum, t) => sum + t.correctCount + t.wrongCount, 0);

  return {
    isHostPlayerMode,
    totalQuestionsResolved,
    totalSteals,
    longestStreak,
    core: {
      champion,
      isTie,
      topCorrectTeam,
      teams: teamSummaries,
      playerMvp,
      fastestBuzzer,
    },
    dynamicAwards: earned.slice(0, 5),
    allEarnedDynamicAwards: earned,
  };
}
