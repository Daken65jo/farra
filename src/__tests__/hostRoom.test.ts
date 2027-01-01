import { expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import {
  BUZZER_ANSWER_SECONDS,
  RoomHub,
  hostMessage,
  normalizeRoomCode,
  type HostMessage,
  type RoomTeam,
} from '../services/hostRoom';
import { CategoryPackSchema } from '../schema/pack';
import { createMatchState, DEFAULT_TEAM_POWER_UPS, gameReducer } from '../engine';

const teams: RoomTeam[] = [
  { name: 'أ', score: 0, color: 'blue' },
  { name: 'ب', score: 0, color: 'amber' },
];
function open(pack: string) {
  const data = CategoryPackSchema.parse(
    JSON.parse(readFileSync('public/data/packs/' + pack + '.json', 'utf8')),
  );
  const categories = Array.from({ length: 6 }, (_, i) => ({
    category: { ...data.category, id: 'test-' + i },
    questions: [200, 400, 600].flatMap((d) =>
      data.questions.filter((q) => q.difficulty === d).slice(0, 2),
    ),
  }));
  const state = createMatchState({
    teams: teams.map((t) => ({ ...t, selectedPowerUps: DEFAULT_TEAM_POWER_UPS })),
    categories,
    config: { timerPreset: 'off' },
  });
  const selected = gameReducer(state, { type: 'SELECT_TILE', tileId: state.board[0].tiles[0].id });
  return gameReducer(selected, { type: 'REVEAL_QUESTION', awaitActor: true });
}
function setup() {
  const buzz = vi.fn();
  const hub = new RoomHub(teams, () => {}, buzz);
  function join(teamIndex: number, token = crypto.randomUUID()) {
    const log: HostMessage[] = [];
    const send = (msg: HostMessage) => log.push(hostMessage.parse(msg));
    hub.attach(send);
    hub.receive(send, { type: 'join', name: 'لاعب ' + teamIndex, teamIndex, token });
    return { log, send, token };
  }
  return { hub, buzz, join, a: join(0), b: join(1) };
}

it('rejects out-of-range team references and oversized remote rosters', () => {
  const { hub } = setup();
  const raw = { type: 'state', state: hub.state, me: { ...hub.players[0], teamIndex: 3 } };
  expect(hostMessage.safeParse(raw).success).toBe(false);
  expect(
    hostMessage.safeParse({ ...raw, state: { ...hub.state, teams: Array(5).fill(teams[0]) } })
      .success,
  ).toBe(false);
});

it('accepts four Arabic or Latin digits and rejects invalid room codes', () => {
  expect(normalizeRoomCode('٤٨٢٩')).toBe('FARRA-4829');
  expect(normalizeRoomCode('farra-4829')).toBe('FARRA-4829');
  expect(normalizeRoomCode('123456')).toBe('');
});
it('binds a reconnect to its original seat, honors moves and rejects evicted clients', () => {
  const { hub, a, join } = setup();
  const id = hub.players[0].id;
  hub.move(id, 1);
  hub.detach(a.send);
  expect(hub.players[0].connected).toBe(false);
  const resumed = join(0, a.token);
  expect(hub.players).toHaveLength(2);
  expect(hub.players[0]).toMatchObject({ connected: true, teamIndex: 1, id });
  hub.remove(id);
  expect(resumed.log.at(-1)).toEqual({ type: 'removed' });
  expect(join(0, a.token).log.at(-1)).toEqual({ type: 'removed' });
  expect(hub.players).toHaveLength(1);
});
it('locks on first arrival, ignores forgeries, duplicates and stale rounds', () => {
  const { hub, buzz, a, b } = setup();
  hub.setBuzzer(true);
  expect(hub.state.buzzerState.open).toBe(false);
  const game = open('quran-juz');
  hub.sync(game);
  const msg = { type: 'buzz', round: hub.state.buzzerState.round };
  hub.receive(() => {}, msg);
  hub.receive(a.send, { ...msg, teamIndex: 1 });
  expect(buzz).not.toHaveBeenCalled();
  hub.receive(a.send, msg);
  hub.receive(b.send, msg);
  hub.sync(game);
  expect(buzz).toHaveBeenCalledTimes(1);
  expect(hub.state.buzzerState.winner).toEqual(hub.players[0]);
  hub.setBuzzer(true);
  hub.receive(a.send, msg);
  expect(hub.state.buzzerState.winner).toBeNull();
  hub.receive(b.send, { ...msg, round: hub.state.buzzerState.round });
  expect(hub.state.buzzerState.winner).toEqual(hub.players[1]);
  hub.sync(gameReducer(game, { type: 'REVEAL_ANSWER' }));
  expect(hub.state.buzzerState).toMatchObject({ open: false, winner: null });
});
it('starts a synchronized minute and delivers the word only to the active actor', () => {
  const { hub, a, b } = setup();
  const game = open('charades-general');
  expect(game.activeTurn?.timer).toMatchObject({ remainingSec: 60, isPaused: true });
  const word = { w: game.activeTurn!.question.answerAr, c: 'ولا كلمة', h: 'تلميح خاص' };
  hub.sync(game);
  hub.setBuzzer(true);
  expect(hub.state.buzzerState.open).toBe(false);
  expect(hub.selectActor(hub.players[1].id, word)).toBe(false);
  expect(hub.selectActor(hub.players[0].id, word)).toBe(true);
  const running = gameReducer(game, { type: 'START_CHARADES_TIMER' });
  hub.sync(gameReducer(running, { type: 'TICK_TIMER' }));
  expect(hub.state.seconds).toBe(59);
  expect(hub.state.actor?.id).toBe(hub.players[0].id);
  expect(a.log.filter((m) => m.type === 'secret')).toEqual([{ type: 'secret', word }]);
  expect(JSON.stringify(b.log)).not.toContain(word.w);
  expect(JSON.stringify(b.log)).not.toContain(word.h);
  expect(JSON.stringify(b.log)).not.toContain(a.token);
  hub.detach(a.send);
  expect(hub.state.actor).toBeNull();
  expect(hub.selectActor(hub.players[0].id, word)).toBe(false);
});

it('syncs read-only lobby categories, live board tiles, and live visual question without leaking unrevealed answers', () => {
  const { hub, a } = setup();

  // 1. Lobby snapshot with selected titles & grouped catalog
  hub.syncLobby(teams, {
    requiredCount: 6,
    selectedTitles: ['أعلام الدول', 'ون بيس'],
    totalCatalogCount: 52,
    catalog: [
      {
        groupId: 'geography',
        groupTitleAr: 'دول وخرائط وتاريخ',
        categories: [{ id: 'world-flags', titleAr: 'أعلام الدول', icon: 'Flag', accentColor: '#D97706' }],
      },
    ],
  });
  expect(hub.state.lobby?.selectedTitles).toEqual(['أعلام الدول', 'ون بيس']);
  expect(hub.state.lobby?.totalCatalogCount).toBe(52);

  // 2. Live Board mirror (zero answers leaked)
  const data = CategoryPackSchema.parse(
    JSON.parse(readFileSync('public/data/packs/world-flags.json', 'utf8')),
  );
  const categories = Array.from({ length: 6 }, (_, i) => ({
    category: { ...data.category, id: 'flags-' + i },
    questions: [200, 400, 600].flatMap((d) =>
      data.questions.filter((q) => q.difficulty === d).slice(0, 2),
    ),
  }));
  const boardState = createMatchState({
    teams: teams.map((t) => ({ ...t, selectedPowerUps: DEFAULT_TEAM_POWER_UPS })),
    categories,
    config: { timerPreset: 60 },
  });
  hub.sync(boardState);
  expect(hub.state.board?.categories).toHaveLength(6);
  expect(hub.state.board?.remainingCount).toBe(36);
  expect(hub.state.question).toBeNull();
  const sampleAnswer = boardState.board[0].tiles[0].question.answerAr;
  // Simulate PeerJS BinaryPack converting undefined optional fields to null
  expect(
    hostMessage.safeParse(
      JSON.parse(JSON.stringify(a.log.at(-1), (_, v) => (v === undefined ? null : v))),
    ).success,
  ).toBe(true);
  expect(JSON.stringify(a.log.at(-1))).not.toContain(sampleAnswer);

  // 3. Pre-reveal gate: question still null, answer NOT leaked
  const preReveal = gameReducer(boardState, {
    type: 'SELECT_TILE',
    tileId: boardState.board[0].tiles[0].id,
  });
  hub.sync(preReveal);
  expect(hub.state.question).toBeNull();

  // 4. Question revealed: prompt + blurred visual stage 0 synced, answer strictly omitted
  let qState = gameReducer(preReveal, { type: 'REVEAL_QUESTION' });
  hub.sync(qState);
  expect(hub.state.question?.answerRevealed).toBe(false);
  expect(hub.state.question?.revealedAnswer).toBeUndefined();
  expect(hub.state.question?.visual?.revealStage).toBe(0);
  expect(hub.state.question?.hintsRevealed).toEqual([]);
  expect(hub.state.question?.choicesVisible).toBe(false);
  expect(hub.state.question?.choices).toEqual([]);
  // Simulate PeerJS BinaryPack converting undefined optional fields to null
  expect(
    hostMessage.safeParse(
      JSON.parse(JSON.stringify(a.log.at(-1), (_, v) => (v === undefined ? null : v))),
    ).success,
  ).toBe(true);
  expect(JSON.stringify(a.log.at(-1))).not.toContain(sampleAnswer);

  // 5. Reveal 1 hint + unlock choices -> synced immediately, answer still unrevealed
  qState = gameReducer(qState, { type: 'REVEAL_HINT' });
  qState = gameReducer(qState, { type: 'UNLOCK_CHOICES' });
  hub.sync(qState);
  expect(hub.state.question?.visual?.revealStage).toBe(1);
  expect(hub.state.question?.hintsRevealed).toHaveLength(1);
  expect(hub.state.question?.choicesVisible).toBe(true);
  expect(hub.state.question?.choices).toHaveLength(4);
  expect(hub.state.question?.revealedAnswer).toBeUndefined();

  // 6. Reveal final answer -> revealedAnswer & revealStage 3 broadcast cleanly
  const revealed = gameReducer(qState, { type: 'REVEAL_ANSWER' });
  hub.sync(revealed);
  expect(hub.state.question?.answerRevealed).toBe(true);
  expect(hub.state.question?.revealedAnswer).toBe(sampleAnswer);
  expect(hub.state.question?.visual?.revealStage).toBe(3);
});

it('starts a 5-second buzzer countdown on buzz, ticks down to 0, and clears on reopen', () => {
  const { hub, a } = setup();
  hub.setBuzzer(true);
  const game = open('quran-juz');
  hub.sync(game);

  expect(hub.state.buzzerState.countdownSec).toBeNull();
  hub.receive(a.send, { type: 'buzz', round: hub.state.buzzerState.round });
  expect(hub.state.buzzerState.winner?.id).toBe(hub.players[0].id);
  expect(hub.state.buzzerState.countdownSec).toBe(BUZZER_ANSWER_SECONDS);

  expect(hub.tickBuzzerCountdown()).toBe(4);
  expect(hub.tickBuzzerCountdown()).toBe(3);
  expect(hub.tickBuzzerCountdown()).toBe(2);
  expect(hub.tickBuzzerCountdown()).toBe(1);
  expect(hub.tickBuzzerCountdown()).toBe(0);
  expect(hub.tickBuzzerCountdown()).toBeNull();

  // Reopen buzzer clears winner & countdown and unlocks buzzing
  hub.setBuzzer(true);
  expect(hub.state.buzzerState.open).toBe(true);
  expect(hub.state.buzzerState.winner).toBeNull();
  expect(hub.state.buzzerState.countdownSec).toBeNull();
});

it('syncs visual effect "none", videoClip, and audioDialogue snapshots with PeerJS BinaryPack null-safety', () => {
  const { hub, a } = setup();
  const baseCategory = {
    id: 'media-test',
    groupId: 'gaming' as const,
    groupTitleAr: 'ألعاب فيديو',
    titleAr: 'وسائط تجريبية',
    descriptionAr: 'فئة اختبار',
    icon: 'Gamepad2',
    accentColor: '#3B82F6',
  };
  const makeQuestion = (
    uid: number,
    difficulty: 200 | 400 | 600,
    extra: Record<string, unknown>,
  ) => ({
    uid,
    slug: `media-q-${uid}`,
    difficulty,
    mode: extra.media ? ('visual' as const) : ('direct' as const),
    promptAr: 'ما الاسم الكامل لهذه اللعبة؟',
    answerAr: 'بورتال 2',
    acceptedAnswers: ['بورتال 2'],
    choicesAr: ['بورتال 2', 'تيراريا', 'إلدن رينغ', 'هاديس'] as [
      string,
      string,
      string,
      string,
    ],
    hintsAr: ['تلميح 1', 'تلميح 2'] as [string, string],
    source: 'Test',
    ...extra,
  });

  const mediaQuestions = [
    makeQuestion(9001, 200, {
      media: {
        type: 'image',
        src: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/620/library_hero.jpg',
        altAr: 'بورتال 2',
        effect: 'none',
        isTransparent: false,
      },
    }),
    makeQuestion(9002, 200, {
      videoClip: { youtubeId: 'MmB9b5njVbA', startSeconds: 16, endSeconds: 32 },
    }),
    makeQuestion(9003, 400, {
      audioDialogue: {
        script: 'الحقيقة دائماً واحدة مهما اختفت الآثار!',
        speakerHint: 'محقق صغير ذكي',
      },
    }),
    makeQuestion(9004, 400, {}),
    makeQuestion(9005, 600, {}),
    makeQuestion(9006, 600, {}),
  ];

  const categories = Array.from({ length: 6 }, (_, i) => ({
    category: { ...baseCategory, id: `media-test-${i}` },
    questions: mediaQuestions.map((q, j) => ({
      ...q,
      uid: 9000 + i * 10 + j + 1,
      slug: `media-q-${i}-${j}`,
    })),
  }));

  const match = createMatchState({
    teams: teams.map((t) => ({ ...t, selectedPowerUps: DEFAULT_TEAM_POWER_UPS })),
    categories,
    config: { timerPreset: 60 },
  });

  // 1. Visual effect 'none' tile (index 0)
  const coverSelected = gameReducer(match, {
    type: 'SELECT_TILE',
    tileId: match.board[0].tiles[0].id,
  });
  const coverRevealed = gameReducer(coverSelected, { type: 'REVEAL_QUESTION' });
  hub.sync(coverRevealed);
  expect(hub.state.question?.visual?.effect).toBe('none');
  expect(hub.state.question?.visual?.altAr).toBe('صورة التحدي البصري');
  expect(hub.state.question?.videoClip).toBeNull();
  expect(hub.state.question?.audioDialogue).toBeNull();
  expect(
    hostMessage.safeParse(
      JSON.parse(JSON.stringify(a.log.at(-1), (_, v) => (v === undefined ? null : v))),
    ).success,
  ).toBe(true);

  // 2. VideoClip tile (index 1)
  const clipSelected = gameReducer(match, {
    type: 'SELECT_TILE',
    tileId: match.board[0].tiles[1].id,
  });
  const clipRevealed = gameReducer(clipSelected, { type: 'REVEAL_QUESTION' });
  hub.sync(clipRevealed);
  expect(hub.state.question?.videoClip).toEqual({
    youtubeId: 'MmB9b5njVbA',
    startSeconds: 16,
    endSeconds: 32,
  });
  expect(hub.state.question?.revealedAnswer).toBeUndefined();
  expect(
    hostMessage.safeParse(
      JSON.parse(JSON.stringify(a.log.at(-1), (_, v) => (v === undefined ? null : v))),
    ).success,
  ).toBe(true);

  // 3. AudioDialogue tile (index 2)
  const audioSelected = gameReducer(match, {
    type: 'SELECT_TILE',
    tileId: match.board[0].tiles[2].id,
  });
  const audioRevealed = gameReducer(audioSelected, { type: 'REVEAL_QUESTION' });
  hub.sync(audioRevealed);
  expect(hub.state.question?.audioDialogue).toEqual({
    script: 'الحقيقة دائماً واحدة مهما اختفت الآثار!',
    audioUrl: null,
    speakerHint: 'محقق صغير ذكي',
  });
  expect(hub.state.question?.revealedAnswer).toBeUndefined();
  expect(
    hostMessage.safeParse(
      JSON.parse(JSON.stringify(a.log.at(-1), (_, v) => (v === undefined ? null : v))),
    ).success,
  ).toBe(true);
});

it('tracks buzzer reactionMs and syncs post-match MVP & dynamic awards snapshot to players', () => {
  const { hub, a } = setup();
  hub.setBuzzer(true);
  const game = open('quran-juz');
  hub.sync(game);

  hub.receive(a.send, { type: 'buzz', round: hub.state.buzzerState.round });
  expect(hub.state.buzzerState.reactionMs).toBeGreaterThanOrEqual(1);

  const finished = {
    ...game,
    phase: 'finished' as const,
    activeTurn: null,
    winnerTeamId: game.teams[0].id,
    teams: [
      { ...game.teams[0], score: 1200 },
      { ...game.teams[1], score: 400 },
    ],
    matchEvents: [
      {
        questionUid: 1,
        packId: 'quran-juz',
        packTitle: 'القرآن الكريم وجزء عم وتبارك',
        points: 600 as const,
        awardedPoints: 600,
        turnIndex: 1,
        outcome: 'correct' as const,
        teamId: game.teams[0].id,
        teamName: game.teams[0].name,
        isSteal: true,
        viaBuzzer: true,
        playerId: '1',
        playerName: 'لاعب 0',
        buzzerReactionMs: 740,
        scoreSnapshot: { [game.teams[0].id]: 600, [game.teams[1].id]: 0 },
      },
      {
        questionUid: 2,
        packId: 'quran-juz',
        packTitle: 'القرآن الكريم وجزء عم وتبارك',
        points: 600 as const,
        awardedPoints: 600,
        turnIndex: 2,
        outcome: 'correct' as const,
        teamId: game.teams[0].id,
        teamName: game.teams[0].name,
        isSteal: false,
        viaBuzzer: true,
        playerId: '1',
        playerName: 'لاعب 0',
        buzzerReactionMs: 900,
        scoreSnapshot: { [game.teams[0].id]: 1200, [game.teams[1].id]: 400 },
      },
    ],
  };

  hub.sync(finished);
  expect(hub.state.results).toBeTruthy();
  expect(hub.state.results?.championName).toBe(game.teams[0].name);
  expect(hub.state.results?.playerMvp?.playerName).toBe('لاعب 0');
  expect(hub.state.results?.fastestBuzzer?.formattedAr).toBe('0.74 ث');
  expect(hub.state.results?.dynamicAwards.length).toBeGreaterThanOrEqual(2);
  // PeerJS BinaryPack null-safety check
  expect(
    hostMessage.safeParse(
      JSON.parse(JSON.stringify(a.log.at(-1), (_, v) => (v === undefined ? null : v))),
    ).success,
  ).toBe(true);
});
