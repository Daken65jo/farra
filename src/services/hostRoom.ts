import { z } from 'zod';
import { calculateAwardPoints, computeMatchStats, type GameState } from '../engine';
import { payloadSchema, type CharadesPayload } from '../utils/charades';

export const BUZZER_ANSWER_SECONDS = 5;

const teamColor = z.enum(['blue', 'amber', 'emerald', 'rose']);
const team = z.object({
  name: z.string(),
  color: teamColor,
  score: z.number(),
});
const index = z.number().int().min(0).max(3);
const name = z.string().trim().min(1).max(24);
const player = z.object({ id: z.string(), name, teamIndex: index, connected: z.boolean() });

const lobbyCategoryItem = z.object({
  id: z.string(),
  titleAr: z.string(),
  icon: z.string(),
  accentColor: z.string(),
});
const lobbyCatalogGroup = z.object({
  groupId: z.string(),
  groupTitleAr: z.string(),
  categories: z.array(lobbyCategoryItem),
});
const lobbySnapshot = z.object({
  requiredCount: z.number().int().min(6).max(12),
  selectedTitles: z.array(z.string()),
  totalCatalogCount: z.number().int().min(0),
  catalog: z.array(lobbyCatalogGroup),
});

const boardTileSnapshot = z.object({
  id: z.string(),
  value: z.union([z.literal(200), z.literal(400), z.literal(600)]),
  used: z.boolean(),
  winnerColor: teamColor.nullish(),
});
const boardCategorySnapshot = z.object({
  id: z.string(),
  title: z.string(),
  icon: z.string(),
  accentColor: z.string(),
  tiles: z.array(boardTileSnapshot),
});
const boardSnapshot = z.object({
  categories: z.array(boardCategorySnapshot),
  currentTurnTeamIndex: index,
  remainingCount: z.number().int().min(0),
  totalCount: z.number().int().min(0),
});

const questionVisualSnapshot = z.object({
  imageUrl: z.string(),
  fallbackUrl: z.string().nullish(),
  altAr: z.string(),
  effect: z.enum(['blur', 'zoom', 'pixelate', 'silhouette', 'none']),
  isTransparent: z.boolean(),
  focusPoint: z.object({ x: z.number(), y: z.number() }).nullish(),
  revealStage: z.number().int().min(0).max(3),
});

const questionVideoClipSnapshot = z.object({
  youtubeId: z.string(),
  startSeconds: z.number().int().min(0),
  endSeconds: z.number().int().positive(),
});

const questionAudioDialogueSnapshot = z.object({
  script: z.string(),
  audioUrl: z.string().nullish(),
  speakerHint: z.string().nullish(),
});

const liveQuestionSnapshot = z.object({
  tileId: z.string(),
  categoryTitle: z.string(),
  categoryIcon: z.string(),
  categoryColor: z.string(),
  points: z.number().int().min(0),
  mode: z.enum(['direct', 'multiple_choice', 'visual', 'hint_ladder', 'closest_wins', 'charades']),
  prompt: z.string(),
  letter: z.string().nullish(),
  visual: questionVisualSnapshot.nullable(),
  videoClip: questionVideoClipSnapshot.nullish(),
  audioDialogue: questionAudioDialogueSnapshot.nullish(),
  hintsRevealed: z.array(z.string()),
  choicesVisible: z.boolean(),
  choices: z.array(z.string()),
  timerSeconds: z.number().nullable(),
  timerRunning: z.boolean(),
  answerRevealed: z.boolean(),
  revealedAnswer: z.string().nullish(),
});

const resultsSnapshot = z.object({
  isHostPlayerMode: z.boolean(),
  isTie: z.boolean(),
  championName: z.string().nullish(),
  championColor: teamColor.nullish(),
  topCorrectTeam: z
    .object({
      teamName: z.string(),
      teamColor: teamColor,
      correctCount: z.number().int().min(0),
      accuracyPct: z.number().int().min(0).max(100),
    })
    .nullish(),
  playerMvp: z
    .object({
      playerName: z.string(),
      teamName: z.string(),
      teamColor: teamColor,
      correctCount: z.number().int().min(0),
      points: z.number().int().min(0),
    })
    .nullish(),
  fastestBuzzer: z
    .object({
      playerName: z.string(),
      teamName: z.string(),
      teamColor: teamColor,
      formattedAr: z.string(),
    })
    .nullish(),
  strongestByTeam: z.array(
    z.object({
      teamName: z.string(),
      teamColor: teamColor,
      packTitle: z.string(),
      correctCount: z.number().int().min(0),
    }),
  ),
  dynamicAwards: z.array(
    z.object({
      id: z.string(),
      titleAr: z.string(),
      holderName: z.string(),
      teamColor: teamColor.nullish(),
      detailAr: z.string(),
    }),
  ),
});

const snapshot = z.object({
  // Reject oversized remote rosters before parsing any of their elements.
  teams: z
    .custom<unknown[]>((v) => Array.isArray(v) && v.length >= 2 && v.length <= 4)
    .pipe(z.array(team)),
  phase: z.enum([
    'lobby',
    'board',
    'pre_reveal',
    'question',
    'answer_revealed',
    'tiebreaker',
    'finished',
  ]),
  activeTurn: index,
  questionStatus: z.enum(['waiting', 'open', 'charades', 'revealed']),
  seconds: z.number().nullable(),
  actor: player.nullable(),
  buzzerState: z.object({
    enabled: z.boolean(),
    open: z.boolean(),
    round: z.number(),
    winner: player.nullable(),
    countdownSec: z.number().int().min(0).max(BUZZER_ANSWER_SECONDS).nullable(),
    reactionMs: z.number().int().min(0).nullish(),
  }),
  lobby: lobbySnapshot.nullable().optional(),
  board: boardSnapshot.nullable().optional(),
  question: liveQuestionSnapshot.nullable().optional(),
  results: resultsSnapshot.nullish(),
});

export const hostMessage = z
  .discriminatedUnion('type', [
    z.object({ type: z.literal('state'), state: snapshot, me: player.nullable() }),
    z.object({ type: z.literal('secret'), word: payloadSchema }),
    z.object({ type: z.literal('removed') }),
  ])
  .refine(
    (msg) =>
      msg.type !== 'state' ||
      (msg.state.activeTurn < msg.state.teams.length &&
        (!msg.me || msg.me.teamIndex < msg.state.teams.length)),
  );

const clientMessage = z.discriminatedUnion('type', [
  z.object({ type: z.literal('join'), name, teamIndex: index, token: z.string().uuid() }).strict(),
  z.object({ type: z.literal('buzz'), round: z.number().int() }).strict(),
]);

export type RoomTeam = z.infer<typeof team>;
export type Player = z.infer<typeof player>;
export type LobbySnapshot = z.infer<typeof lobbySnapshot>;
export type BoardSnapshot = z.infer<typeof boardSnapshot>;
export type LiveQuestionSnapshot = z.infer<typeof liveQuestionSnapshot>;
export type ResultsSnapshot = z.infer<typeof resultsSnapshot>;
export type Snapshot = z.infer<typeof snapshot>;
export type HostMessage = z.infer<typeof hostMessage>;
export type ClientMessage = z.infer<typeof clientMessage>;

type Send = (msg: HostMessage) => void;
type Member = { player: Player; token: string; send?: Send };

export function normalizeRoomCode(input: string) {
  const digits = input
    .trim()
    .toUpperCase()
    .replace(/^FARRA[- ]?/, '')
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632));
  return /^\d{4}$/.test(digits) ? 'FARRA-' + digits : '';
}

function waiting(teams: RoomTeam[], lobby: LobbySnapshot | null = null): Snapshot {
  return {
    teams,
    phase: 'lobby',
    activeTurn: 0,
    questionStatus: 'waiting',
    seconds: null,
    actor: null,
    buzzerState: {
      enabled: false,
      open: false,
      round: 0,
      winner: null,
      countdownSec: null,
      reactionMs: null,
    },
    lobby,
    board: null,
    question: null,
    results: null,
  };
}

function buildBoardSnapshot(game: GameState): BoardSnapshot {
  const colorByTeamId = new Map(game.teams.map((t) => [t.id, t.color]));
  let remainingCount = 0;
  let totalCount = 0;
  const categories = game.board.map(({ category, tiles }) => ({
    id: category.id,
    title: category.titleAr,
    icon: category.icon,
    accentColor: category.accentColor,
    tiles: tiles.map((tile) => {
      totalCount += 1;
      const used = tile.status === 'answered';
      if (!used) remainingCount += 1;
      return {
        id: tile.id,
        value: tile.difficulty,
        used,
        winnerColor: tile.resolvedByTeamId ? (colorByTeamId.get(tile.resolvedByTeamId) ?? null) : null,
      };
    }),
  }));

  return {
    categories,
    currentTurnTeamIndex: game.activeTeamIndex,
    remainingCount,
    totalCount,
  };
}

function buildQuestionSnapshot(game: GameState): LiveQuestionSnapshot | null {
  const turn = game.activeTurn;
  if (!turn || (game.phase !== 'question' && game.phase !== 'answer_revealed')) {
    return null;
  }

  const q = turn.question;
  const answerRevealed = game.phase === 'answer_revealed' || turn.isAnswerRevealed;

  // CRITICAL: Charades keeps strict private actor-only delivery before Host reveals answer.
  if (q.mode === 'charades' && !answerRevealed) {
    return null;
  }

  const column = game.board.find((c) => c.category.id === turn.categoryId);
  const tile = column?.tiles.find((t) => t.id === turn.tileId);
  const points = tile
    ? calculateAwardPoints({
        tile,
        turn,
        config: game.config,
        isSteal: Boolean(turn.rapidTeamId),
      })
    : q.difficulty;

  const choicesVisible =
    q.mode !== 'charades' && Boolean(turn.choicesUnlocked || game.config.familyMode);
  const timerSeconds = turn.timer.stage === 'idle' ? null : turn.timer.remainingSec;
  const timerRunning =
    !answerRevealed &&
    turn.timer.stage !== 'idle' &&
    turn.timer.stage !== 'ended' &&
    !turn.timer.isPaused &&
    !turn.timer.waitingForMedia;

  const visual = q.media
    ? {
        imageUrl: q.media.src,
        fallbackUrl: q.media.fallbackSrc ?? null,
        altAr: answerRevealed ? q.media.altAr : 'صورة التحدي البصري',
        effect: q.media.effect,
        isTransparent: q.media.isTransparent,
        focusPoint: q.media.focusPoint ?? null,
        revealStage: answerRevealed ? 3 : Math.min(2, Math.max(0, turn.hintsRevealed)),
      }
    : null;

  const videoClip = q.videoClip
    ? {
        youtubeId: q.videoClip.youtubeId,
        startSeconds: q.videoClip.startSeconds,
        endSeconds: q.videoClip.endSeconds,
      }
    : null;

  const audioDialogue = q.audioDialogue
    ? {
        script: q.audioDialogue.script,
        audioUrl: q.audioDialogue.audioUrl ?? null,
        speakerHint: q.audioDialogue.speakerHint ?? null,
      }
    : null;

  return {
    tileId: turn.tileId,
    categoryTitle: column?.category.titleAr ?? (turn.isTiebreaker ? 'كسر التعادل' : 'سؤال'),
    categoryIcon: column?.category.icon ?? 'Trophy',
    categoryColor: column?.category.accentColor ?? '#F59E0B',
    points,
    mode: q.mode,
    prompt: q.mode === 'charades' ? 'ولا كلمة' : q.promptAr,
    letter: q.letter ?? null,
    visual,
    videoClip,
    audioDialogue,
    hintsRevealed: q.mode === 'charades' ? [] : q.hintsAr.slice(0, turn.hintsRevealed),
    choicesVisible,
    choices: choicesVisible ? [...q.choicesAr] : [],
    timerSeconds,
    timerRunning,
    answerRevealed,
    // STRICT ZERO-LEAK: never attach revealedAnswer while answerRevealed is false.
    ...(answerRevealed ? { revealedAnswer: q.answerAr } : {}),
  };
}

function buildResultsSnapshot(game: GameState): ResultsSnapshot | null {
  if (game.phase !== 'finished' && game.phase !== 'tiebreaker') {
    return null;
  }
  const report = computeMatchStats(game);
  return {
    isHostPlayerMode: report.isHostPlayerMode,
    isTie: report.core.isTie,
    championName: report.core.champion?.teamName ?? null,
    championColor: report.core.champion?.teamColor ?? null,
    topCorrectTeam: report.core.topCorrectTeam
      ? {
          teamName: report.core.topCorrectTeam.teamName,
          teamColor: report.core.topCorrectTeam.teamColor,
          correctCount: report.core.topCorrectTeam.correctCount,
          accuracyPct: report.core.topCorrectTeam.accuracyPct,
        }
      : null,
    playerMvp: report.core.playerMvp
      ? {
          playerName: report.core.playerMvp.playerName,
          teamName: report.core.playerMvp.teamName,
          teamColor: report.core.playerMvp.teamColor,
          correctCount: report.core.playerMvp.correctCount,
          points: report.core.playerMvp.points,
        }
      : null,
    fastestBuzzer: report.core.fastestBuzzer
      ? {
          playerName: report.core.fastestBuzzer.playerName,
          teamName: report.core.fastestBuzzer.teamName,
          teamColor: report.core.fastestBuzzer.teamColor,
          formattedAr: report.core.fastestBuzzer.formattedAr,
        }
      : null,
    strongestByTeam: report.core.teams
      .filter((t) => t.strongestCategory !== null)
      .map((t) => ({
        teamName: t.teamName,
        teamColor: t.teamColor,
        packTitle: t.strongestCategory!.packTitle,
        correctCount: t.strongestCategory!.correctCount,
      })),
    dynamicAwards: report.dynamicAwards.map((a) => ({
      id: a.id,
      titleAr: a.titleAr,
      holderName: a.holderName,
      teamColor: a.teamColor ?? null,
      detailAr: a.detailAr,
    })),
  };
}

// Only explicitly public fields ever cross the wire. Unrevealed answers NEVER leave the Host.
export function gameView(game: GameState) {
  const turn = game.activeTurn;
  const active = game.teams.findIndex((t) => t.id === (turn?.rapidTeamId ?? turn?.answeringTeamId));
  const status: Snapshot['questionStatus'] =
    game.phase === 'question'
      ? turn?.question.mode === 'charades' && !turn.rapidTeamId
        ? 'charades'
        : 'open'
      : game.phase === 'answer_revealed'
        ? 'revealed'
        : 'waiting';

  const includeBoard = game.phase === 'board' || game.phase === 'pre_reveal';

  return {
    teams: game.teams.map(({ name, color, score }) => ({ name, color, score })),
    phase: game.phase,
    activeTurn: active < 0 ? game.activeTeamIndex : active,
    questionStatus: status,
    seconds:
      game.phase === 'question' && turn && turn.timer.stage !== 'idle'
        ? turn.timer.remainingSec
        : null,
    lobby: null,
    board: includeBoard ? buildBoardSnapshot(game) : null,
    question: buildQuestionSnapshot(game),
    results: buildResultsSnapshot(game),
  };
}

// Host authority is synchronous: two messages cannot both win the same round.
export class RoomHub {
  private members = new Map<string, Member>();
  private guests = new Set<Send>();
  private removed = new Set<string>();
  private serial = 0;
  private key = '';
  private buzzerOpenedAtMs: number | null = null;
  private data: Snapshot;
  private changed: () => void;
  private onBuzz: () => void;

  constructor(teams: RoomTeam[], changed = () => {}, onBuzz = () => {}) {
    this.data = waiting(teams);
    this.changed = changed;
    this.onBuzz = onBuzz;
  }

  get state() {
    return this.data;
  }

  get players() {
    return [...this.members.values()].map((m) => m.player);
  }

  attach(send: Send) {
    this.guests.add(send);
    send({ type: 'state', state: waiting(this.data.teams, this.data.lobby ?? null), me: null });
  }

  detach(send: Send) {
    this.guests.delete(send);
    const member = this.find(send);
    if (!member) return;
    member.send = undefined;
    member.player = { ...member.player, connected: false };
    this.publish();
  }

  private find(send: Send) {
    return [...this.members.values()].find((m) => m.send === send);
  }

  private publish() {
    const actor = this.data.actor;
    if (
      actor &&
      (!this.members.get(actor.id)?.send ||
        this.members.get(actor.id)?.player.teamIndex !== this.data.activeTurn)
    )
      this.data = { ...this.data, actor: null };
    for (const send of this.guests)
      send({ type: 'state', state: waiting(this.data.teams, this.data.lobby ?? null), me: null });
    for (const m of this.members.values())
      m.send?.({ type: 'state', state: this.data, me: m.player });
    this.changed();
  }

  receive(send: Send, raw: unknown) {
    const result = clientMessage.safeParse(raw);
    if (!result.success) return;
    const msg = result.data;
    if (msg.type === 'join') {
      if (!this.guests.has(send)) return;
      const existing = [...this.members.values()].find((m) => m.token === msg.token);
      if (this.removed.has(msg.token) || (!existing && !this.data.teams[msg.teamIndex])) {
        this.guests.delete(send);
        send({ type: 'removed' });
        return;
      }
      this.guests.delete(send);
      const p = existing?.player ?? {
        id: String(++this.serial),
        name: msg.name,
        teamIndex: msg.teamIndex,
      };
      this.members.set(p.id, { player: { ...p, connected: true }, token: msg.token, send });
      if (this.data.actor?.id === p.id) this.data = { ...this.data, actor: null };
      this.publish();
      return;
    }
    const buzzer = this.data.buzzerState;
    const member = this.find(send);
    if (!member || !buzzer.open || buzzer.round !== msg.round) return;
    const reactionMs =
      this.buzzerOpenedAtMs !== null
        ? Math.max(1, Math.round(Date.now() - this.buzzerOpenedAtMs))
        : null;
    this.buzzerOpenedAtMs = null;
    this.data = {
      ...this.data,
      buzzerState: {
        ...buzzer,
        open: false,
        winner: member.player,
        countdownSec: BUZZER_ANSWER_SECONDS,
        reactionMs,
      },
    };
    this.publish();
    this.onBuzz();
  }

  move(id: string, teamIndex: number) {
    const m = this.members.get(id);
    if (!m || !this.data.teams[teamIndex]) return;
    m.player = { ...m.player, teamIndex };
    this.publish();
  }

  remove(id: string) {
    const m = this.members.get(id);
    if (!m) return;
    this.removed.add(m.token);
    this.members.delete(id);
    m.send?.({ type: 'removed' });
    this.publish();
  }

  syncLobby(roster: RoomTeam[], lobby: LobbySnapshot | null) {
    this.sync(null, roster, lobby);
  }

  sync(game: GameState | null, roster = this.data.teams, lobby: LobbySnapshot | null = null) {
    const next = game ? gameView(game) : waiting(roster, lobby);
    const key = game
      ? [game.matchId, game.turnNumber, game.activeTurn?.tileId, game.phase, next.activeTurn].join(
          '/',
        )
      : '';
    const reset = key !== this.key;
    this.key = key;
    const { actor, buzzerState } = this.data;
    this.data = { ...next, actor: reset ? null : actor, buzzerState };
    for (const m of this.members.values())
      if (!next.teams[m.player.teamIndex]) m.player = { ...m.player, teamIndex: 0 };
    if (reset) this.resetBuzzer(buzzerState.enabled);
    this.publish();
  }

  private resetBuzzer(enabled: boolean) {
    const open = enabled && this.data.questionStatus === 'open';
    this.buzzerOpenedAtMs = open ? Date.now() : null;
    this.data = {
      ...this.data,
      buzzerState: {
        enabled,
        open,
        round: this.data.buzzerState.round + 1,
        winner: null,
        countdownSec: null,
        reactionMs: null,
      },
    };
  }

  setBuzzer(enabled: boolean) {
    this.resetBuzzer(enabled);
    this.publish();
  }

  /** Decrements active 5-second buzzer answer countdown; returns remaining seconds or null if inactive. */
  tickBuzzerCountdown(): number | null {
    const b = this.data.buzzerState;
    if (!b.winner || b.countdownSec === null || b.countdownSec <= 0) return null;
    const nextSec = b.countdownSec - 1;
    this.data = {
      ...this.data,
      buzzerState: { ...b, countdownSec: nextSec },
    };
    this.publish();
    return nextSec;
  }

  selectActor(id: string, word: CharadesPayload) {
    const m = this.members.get(id);
    if (
      !m?.send ||
      this.data.questionStatus !== 'charades' ||
      m.player.teamIndex !== this.data.activeTurn
    )
      return false;
    this.data = { ...this.data, actor: m.player, seconds: 60 };
    this.publish();
    m.send({ type: 'secret', word });
    return true;
  }

  clearActor() {
    this.data = { ...this.data, actor: null };
    this.publish();
  }

  close() {
    for (const m of this.members.values()) m.send?.({ type: 'removed' });
    this.data = { ...this.data, actor: null };
    this.removed.clear();
    this.members.clear();
    this.guests.clear();
  }
}
